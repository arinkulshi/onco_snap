import type { EvidenceRef, PatientChart, SourceDocument } from "@/types/oncology";
import { formatShortDate } from "@/lib/timeline";

export type ChartAnswer = {
  query: string;
  answer: string;
  citations: EvidenceRef[];
  highlightedEventIds: string[];
  source: "quick_prompt" | "local_search" | "gemini";
  matchedPromptLabel?: string;
};

export type HighlightSlice = {
  before: string;
  match: string;
  after: string;
  found: boolean;
};

const STOP_WORDS = new Set([
  "the",
  "is",
  "was",
  "for",
  "what",
  "did",
  "has",
  "have",
  "with",
  "this",
  "his",
  "her",
  "any",
  "ever",
  "are",
  "were",
  "about",
  "from",
  "and",
  "or",
  "to",
  "in",
  "of",
  "a",
  "an",
  "he",
  "she",
  "patient",
  "chart",
  "record",
  "records",
  "note",
  "notes",
  "on",
  "at",
  "by",
  "we",
  "there",
  "does",
  "do",
  "all",
  "tell",
  "me",
  "show",
  "find",
  "get",
  "summarize",
  "no",
  "not",
  "had",
]);

const CLINICAL_SYNONYMS: Record<string, string[]> = {
  pembro: ["pembrolizumab"],
  abi: ["abiraterone"],
  carbo: ["carboplatin"],
  pem: ["pemetrexed"],
  doce: ["docetaxel"],
  echo: ["lvef", "echocardiogram", "tte"],
  heart: ["cardiac", "lvef", "echocardiogram"],
  cardiac: ["lvef", "echocardiogram", "atrial", "fibrillation"],
  kidney: ["renal", "creatinine", "ckd", "egfr"],
  renal: ["creatinine", "ckd", "egfr"],
  afib: ["atrial", "fibrillation", "paf"],
  outside: ["community", "care", "external"],
  radiation: ["sbrt", "ebrt", "radiation"],
  chemo: ["systemic", "therapy", "docetaxel", "carboplatin", "pemetrexed"],
  blood: ["hemoglobin", "anemia", "transfusion", "prbc"],
  neuro: ["neuropathy"],
  steroids: ["methylprednisolone", "prednisone"],
  steroid: ["methylprednisolone", "prednisone"],
  stopped: ["discontinued", "stop", "held"],
  stop: ["discontinued", "stopped", "held"],
  reduced: ["reduction", "dose"],
  brca: ["brca2", "parp", "olaparib"],
};

const BOILERPLATE_PREFIXES = [
  "TITLE:",
  "DATE:",
  "DATE OF SUMMARY:",
  "PATIENT:",
  "FACILITY:",
  "REFERRING:",
  "/es/",
  "*** VA COMMUNITY CARE",
];

function extractBaseTokens(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[^a-z0-9_\-\s/]/g, " ")
    .split(/[\s/]+/)
    .map((tok) => tok.trim())
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));
  return Array.from(new Set(cleaned));
}

export function tokenizeClinicalQuery(text: string): string[] {
  const base = extractBaseTokens(text);
  const expanded = new Set<string>(base);
  for (const tok of base) {
    const syns = CLINICAL_SYNONYMS[tok];
    if (syns) {
      for (const syn of syns) {
        expanded.add(syn);
      }
    }
  }
  return Array.from(expanded);
}

export function splitTextForHighlight(
  rawText: string,
  quote: string,
): HighlightSlice {
  const trimmed = quote.trim();
  if (!trimmed) {
    return { before: rawText, match: "", after: "", found: false };
  }

  let idx = rawText.indexOf(trimmed);
  if (idx === -1) {
    idx = rawText.toLowerCase().indexOf(trimmed.toLowerCase());
  }

  if (idx === -1) {
    return { before: rawText, match: "", after: "", found: false };
  }

  return {
    before: rawText.slice(0, idx),
    match: rawText.slice(idx, idx + trimmed.length),
    after: rawText.slice(idx + trimmed.length),
    found: true,
  };
}

function isBoilerplateLine(line: string): boolean {
  const upper = line.toUpperCase();
  if (line.length < 6) return true;
  if (BOILERPLATE_PREFIXES.some((prefix) => upper.startsWith(prefix.toUpperCase()))) {
    return true;
  }
  if (/^[A-Z0-9\s/()&—\-]+:$/.test(line)) {
    return true;
  }
  return false;
}

type ScoredCandidate = {
  doc: SourceDocument;
  quote: string;
  score: number;
};

function shortDocLabel(doc: SourceDocument): string {
  const prefix = doc.origin === "COMMUNITY_CARE" ? "CommCare" : "VA";
  const compactTitle =
    doc.title
      .replace(/^OUTSIDE RECORD:\s*/i, "")
      .replace(/\s*\(.*?\)\s*$/, "")
      .slice(0, 26)
      .trim();
  return `${prefix} · ${compactTitle} (${formatShortDate(doc.date)})`;
}

function scoreLine(
  line: string,
  doc: SourceDocument,
  phraseLower: string,
  baseTokens: string[],
  expandedTokens: string[],
): number {
  const lineLower = line.toLowerCase();
  const metaLower = `${doc.title} ${doc.facility} ${doc.origin === "COMMUNITY_CARE" ? "community care outside external" : "va cprs"}`.toLowerCase();

  let score = 0;

  if (phraseLower.length >= 4 && lineLower.includes(phraseLower)) {
    score += 10;
  }

  const baseSet = new Set(baseTokens);
  for (const tok of baseTokens) {
    if (lineLower.includes(tok)) {
      score += 4;
    } else if (metaLower.includes(tok)) {
      score += 1.2;
    }
  }

  for (const tok of expandedTokens) {
    if (baseSet.has(tok)) continue;
    if (lineLower.includes(tok)) {
      score += 2.2;
    } else if (metaLower.includes(tok)) {
      score += 0.6;
    }
  }

  // Require at least one actual line match so metadata-only boilerplate doesn't win
  const lineHit = expandedTokens.some((t) => lineLower.includes(t)) ||
    (phraseLower.length >= 4 && lineLower.includes(phraseLower));
  if (!lineHit) return 0;

  return score;
}

function findMatchingEventIds(
  chart: PatientChart,
  expandedTokens: string[],
  matchedDocIds: Set<string>,
): string[] {
  const scored: Array<{ id: string; score: number }> = [];

  const evalItem = (id: string, text: string, docId: string) => {
    const lower = text.toLowerCase();
    let score = 0;
    for (const tok of expandedTokens) {
      if (lower.includes(tok)) score += 2;
    }
    if (matchedDocIds.has(docId)) {
      score += 1;
    }
    if (score >= 2) {
      scored.push({ id, score });
    }
  };

  for (const tx of chart.treatments) {
    evalItem(
      tx.id,
      `${tx.regimenName} ${tx.shortLabel} ${tx.stopReason ?? ""} ${tx.origin === "COMMUNITY_CARE" ? "community care outside" : ""}`,
      tx.evidence.docId,
    );
  }
  for (const ev of chart.diseaseEvents) {
    evalItem(
      ev.id,
      `${ev.modality} ${ev.oneLineImpression} ${ev.response} ${ev.origin === "COMMUNITY_CARE" ? "community care outside" : ""}`,
      ev.evidence.docId,
    );
  }
  for (const ev of chart.clinicalEvents) {
    evalItem(
      ev.id,
      `${ev.label} ${ev.intervention} ${ev.type} ${ev.origin === "COMMUNITY_CARE" ? "community care outside" : ""}`,
      ev.evidence.docId,
    );
  }
  for (const bm of chart.snapshot.biomarkers) {
    evalItem(bm.id, `${bm.name} ${bm.result} ${bm.assay}`, bm.evidence.docId);
  }
  for (const flag of chart.snapshot.safetyFlags) {
    evalItem(flag.id, `${flag.label} ${flag.detail}`, flag.evidence.docId);
  }

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((entry) => entry.id);
}

export function answerChartOffline(
  chart: PatientChart,
  rawQuery: string,
): ChartAnswer {
  const query = rawQuery.trim();
  if (!query) {
    return {
      query: "",
      answer:
        "Type a clinical question or click a quick-prompt above to search this patient's VA CPRS and Community Care records.",
      citations: [],
      highlightedEventIds: [],
      source: "local_search",
    };
  }

  const queryLower = query.toLowerCase();
  const baseTokens = extractBaseTokens(query);
  const expandedTokens = tokenizeClinicalQuery(query);

  // Step A: Check exact or high-confidence quick-prompt match
  const exactQa = chart.quickPrompts.find(
    (qa) =>
      qa.promptLabel.toLowerCase() === queryLower ||
      qa.question.toLowerCase() === queryLower,
  );
  if (exactQa) {
    return {
      query,
      answer: exactQa.answer,
      citations: exactQa.citations,
      highlightedEventIds: exactQa.highlightedEventIds,
      source: "quick_prompt",
      matchedPromptLabel: exactQa.promptLabel,
    };
  }

  if (baseTokens.length > 0) {
    let bestQa: { qa: (typeof chart.quickPrompts)[number]; score: number; hits: number } | null = null;
    for (const qa of chart.quickPrompts) {
      const qaVocab = new Set([
        ...qa.keywords.map((k) => k.toLowerCase()),
        ...extractBaseTokens(qa.question),
        ...extractBaseTokens(qa.promptLabel),
      ]);
      const hits = baseTokens.filter((tok) => qaVocab.has(tok)).length;
      const coverage = hits / baseTokens.length;
      if (hits >= 2 && coverage >= 0.5) {
        const score = hits * 10 + coverage * 5;
        if (!bestQa || score > bestQa.score) {
          bestQa = { qa, score, hits };
        }
      }
    }

    if (bestQa) {
      return {
        query,
        answer: bestQa.qa.answer,
        citations: bestQa.qa.citations,
        highlightedEventIds: bestQa.qa.highlightedEventIds,
        source: "quick_prompt",
        matchedPromptLabel: bestQa.qa.promptLabel,
      };
    }
  }

  // Step B: Local hybrid search over raw source document lines
  const searchBaseTokens = baseTokens.length > 0 ? baseTokens : [queryLower];
  const searchExpandedTokens =
    expandedTokens.length > 0 ? expandedTokens : [queryLower];

  const candidates: ScoredCandidate[] = [];
  for (const doc of chart.documents) {
    const rawLines = doc.rawText.split("\n");
    for (const rawLine of rawLines) {
      const trimmed = rawLine.trim();
      if (isBoilerplateLine(trimmed)) continue;
      if (!doc.rawText.includes(trimmed)) continue;

      const score = scoreLine(
        trimmed,
        doc,
        queryLower,
        searchBaseTokens,
        searchExpandedTokens,
      );
      if (score > 0) {
        candidates.push({ doc, quote: trimmed, score });
      }
    }
  }

  candidates.sort((a, b) => b.score - a.score);

  const selected: ScoredCandidate[] = [];
  const seenDocs = new Set<string>();
  const seenQuotes = new Set<string>();

  // Prefer up to 3 distinct documents
  for (const cand of candidates) {
    if (selected.length >= 3) break;
    if (seenDocs.has(cand.doc.id)) continue;
    seenDocs.add(cand.doc.id);
    seenQuotes.add(cand.quote);
    selected.push(cand);
  }

  // If only 1 document matched, allow a 2nd relevant line from the same document
  if (selected.length === 1) {
    for (const cand of candidates) {
      if (selected.length >= 2) break;
      if (seenQuotes.has(cand.quote)) continue;
      seenQuotes.add(cand.quote);
      selected.push(cand);
    }
  }

  if (selected.length === 0) {
    return {
      query,
      answer: `No matching records found in this chart for "${query}". Try a drug name, lab marker, scan modality, toxicity, or outside facility name.`,
      citations: [],
      highlightedEventIds: [],
      source: "local_search",
    };
  }

  const citations: EvidenceRef[] = selected.map((entry) => ({
    docId: entry.doc.id,
    quote: entry.quote,
    label: shortDocLabel(entry.doc),
  }));

  const summaryParts = selected.map((entry, idx) => {
    const cleanSnippet =
      entry.quote.length > 140
        ? `${entry.quote.slice(0, 137).trimEnd()}…`
        : entry.quote;
    return `${formatShortDate(entry.doc.date)} (${entry.doc.origin === "COMMUNITY_CARE" ? "CommCare" : "VA"}): "${cleanSnippet}" [${idx + 1}]`;
  });

  const answer = `Found ${selected.length} relevant ${selected.length === 1 ? "excerpt" : "excerpts"} in this chart — ${summaryParts.join(" · ")}.`;

  const highlightedEventIds = findMatchingEventIds(
    chart,
    searchExpandedTokens,
    new Set(selected.map((s) => s.doc.id)),
  );

  return {
    query,
    answer,
    citations,
    highlightedEventIds,
    source: "local_search",
  };
}
