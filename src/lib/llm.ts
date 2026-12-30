import { collectAllEventIds } from "@/data/patients";
import { getLlmRuntimeStatus } from "@/lib/llm-config";
import { answerChartOffline, type ChartAnswer } from "@/lib/search";
import type {
  ClinicalEvent,
  DataOrigin,
  DiseaseEvent,
  EvidenceRef,
  LabPoint,
  PatientChart,
  SafetyFlag,
  SourceDocument,
  SourceDocType,
  TreatmentEvent,
} from "@/types/oncology";

export type GeminiAskResult = ChartAnswer & {
  model?: string;
  latencyMs?: number;
  fallbackReason?: string;
  verifiedCitationCount?: number;
};

export type IngestNoteInput = {
  title?: string;
  date?: string;
  origin?: DataOrigin;
  docType?: SourceDocType;
  facility?: string;
  author?: string;
  rawText: string;
};

export type IngestedExtraction = {
  document: SourceDocument;
  summary: string;
  addedTreatments: TreatmentEvent[];
  addedDiseaseEvents: DiseaseEvent[];
  addedClinicalEvents: ClinicalEvent[];
  addedLabPoints: Array<{ labId: string; metric: string; point: LabPoint }>;
  addedSafetyFlags: SafetyFlag[];
  source: "gemini" | "local_fallback";
  model?: string;
  latencyMs?: number;
  fallbackReason?: string;
};

const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function validIsoOrDefault(raw: unknown, fallback: string): string {
  if (typeof raw === "string" && ISO_DATE_RE.test(raw.trim())) {
    return raw.trim();
  }
  return fallback;
}

export function extractJsonObject(rawText: string): unknown {
  let cleaned = rawText.trim();
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  }

  try {
    return JSON.parse(cleaned);
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error("Could not parse JSON object from LLM response");
  }
}

export function verifyCitationsAgainstDocs(
  rawCitations: Array<{ docId?: unknown; quote?: unknown; label?: unknown }>,
  documents: SourceDocument[],
): EvidenceRef[] {
  const docMap = new Map(documents.map((d) => [d.id, d]));
  const verified: EvidenceRef[] = [];
  const seen = new Set<string>();

  for (const item of rawCitations) {
    if (verified.length >= 5) break;
    if (typeof item.docId !== "string" || typeof item.quote !== "string") {
      continue;
    }
    const doc = docMap.get(item.docId.trim());
    if (!doc) continue;

    const trimmedQuote = item.quote.trim();
    if (trimmedQuote.length < 4) continue;

    let matchIdx = doc.rawText.indexOf(trimmedQuote);
    if (matchIdx === -1) {
      matchIdx = doc.rawText.toLowerCase().indexOf(trimmedQuote.toLowerCase());
    }
    if (matchIdx === -1) {
      // Drop any quote that cannot be verified verbatim in the source document
      continue;
    }

    const exactQuote = doc.rawText.slice(matchIdx, matchIdx + trimmedQuote.length);
    const dedupeKey = `${doc.id}::${exactQuote}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);

    const label =
      typeof item.label === "string" && item.label.trim().length > 0
        ? item.label.trim().slice(0, 48)
        : undefined;

    verified.push({
      docId: doc.id,
      quote: exactQuote,
      ...(label ? { label } : {}),
    });
  }

  return verified;
}

export function filterValidEventIds(
  rawIds: unknown,
  chart: PatientChart,
): string[] {
  if (!Array.isArray(rawIds)) return [];
  const valid = collectAllEventIds(chart);
  const out: string[] = [];
  const seen = new Set<string>();

  for (const id of rawIds) {
    if (out.length >= 8) break;
    if (typeof id !== "string") continue;
    if (!valid.has(id) || seen.has(id)) continue;
    seen.add(id);
    out.push(id);
  }
  return out;
}

export function findBestVerbatimQuote(
  rawText: string,
  candidateQuote: string | undefined,
  fallbackKeywords: string[],
): string {
  if (typeof candidateQuote === "string" && candidateQuote.trim().length >= 4) {
    const trimmed = candidateQuote.trim();
    let idx = rawText.indexOf(trimmed);
    if (idx === -1) {
      idx = rawText.toLowerCase().indexOf(trimmed.toLowerCase());
    }
    if (idx !== -1) {
      return rawText.slice(idx, idx + trimmed.length);
    }
  }

  const lines = rawText
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length >= 8);

  const lowerKeywords = fallbackKeywords
    .map((k) => k.trim().toLowerCase())
    .filter((k) => k.length >= 2);

  let bestLine = "";
  let bestHits = 0;
  for (const line of lines) {
    const lower = line.toLowerCase();
    const hits = lowerKeywords.filter((kw) => lower.includes(kw)).length;
    if (hits > bestHits && rawText.includes(line)) {
      bestHits = hits;
      bestLine = line;
    }
  }

  if (bestLine) return bestLine;

  const firstUseful = lines.find(
    (line) =>
      !/^(TITLE:|DATE:|PATIENT:|FACILITY:|\/es\/|\*\*\*)/i.test(line) &&
      rawText.includes(line),
  );
  return firstUseful ?? rawText.trim().slice(0, 120);
}

async function callGeminiJson(params: {
  apiKey: string;
  model: string;
  systemPrompt: string;
  userPrompt: string;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
}): Promise<{ parsed: unknown; latencyMs: number }> {
  const fetchFn = params.fetchImpl ?? fetch;
  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    params.timeoutMs ?? 18000,
  );
  const start = Date.now();

  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
      params.model,
    )}:generateContent`;

    const response = await fetchFn(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": params.apiKey,
      },
      body: JSON.stringify({
        systemInstruction: {
          parts: [{ text: params.systemPrompt }],
        },
        contents: [
          {
            role: "user",
            parts: [{ text: params.userPrompt }],
          },
        ],
        generationConfig: {
          temperature: 0.1,
          responseMimeType: "application/json",
        },
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`Gemini API HTTP ${response.status}`);
    }

    const payload = (await response.json()) as {
      candidates?: Array<{
        content?: {
          parts?: Array<{ text?: string }>;
        };
      }>;
    };

    const text =
      payload.candidates?.[0]?.content?.parts
        ?.map((part) => part.text ?? "")
        .join("") ?? "";

    if (!text.trim()) {
      throw new Error("Gemini API returned empty content");
    }

    return {
      parsed: extractJsonObject(text),
      latencyMs: Date.now() - start,
    };
  } finally {
    clearTimeout(timeout);
  }
}

function buildEventCatalogForPrompt(chart: PatientChart): string {
  const lines: string[] = [];
  for (const tx of chart.treatments) {
    lines.push(`- ${tx.id}: [Treatment] ${tx.shortLabel} (${tx.startDate})`);
  }
  for (const ev of chart.diseaseEvents) {
    lines.push(
      `- ${ev.id}: [Scan/Path] ${ev.modality} ${ev.response} (${ev.date})`,
    );
  }
  for (const ev of chart.clinicalEvents) {
    lines.push(`- ${ev.id}: [Toxicity/Admit] ${ev.label} (${ev.date})`);
  }
  for (const bm of chart.snapshot.biomarkers) {
    lines.push(`- ${bm.id}: [Biomarker] ${bm.name}: ${bm.result}`);
  }
  for (const flag of chart.snapshot.safetyFlags) {
    lines.push(`- ${flag.id}: [SafetyFlag] ${flag.label}`);
  }
  return lines.join("\n");
}

export async function askChartWithGemini(
  chart: PatientChart,
  question: string,
  opts?: {
    env?: Record<string, string | undefined>;
    fetchImpl?: typeof fetch;
  },
): Promise<GeminiAskResult> {
  const trimmedQuestion = question.trim();
  const env = opts?.env ?? process.env;
  const status = getLlmRuntimeStatus(env);

  if (!trimmedQuestion) {
    return answerChartOffline(chart, trimmedQuestion);
  }

  if (status.mode !== "live") {
    return {
      ...answerChartOffline(chart, trimmedQuestion),
      fallbackReason: status.reason,
    };
  }

  const apiKey = env.GEMINI_API_KEY?.trim() ?? "";
  const docsBlock = chart.documents
    .map(
      (doc) =>
        `<document id="${doc.id}" date="${doc.date}" origin="${doc.origin}" title="${doc.title}">\n${doc.rawText}\n</document>`,
    )
    .join("\n\n");

  const systemPrompt = `You are OncoSnap, a strict click-to-proof VA oncology chart assistant.
Answer the oncologist's question concisely (1-3 clinical sentences) using ONLY facts explicitly written in the provided patient documents.
Never hallucinate, extrapolate, or cite outside guidelines as patient facts.
Return STRICT JSON matching this schema:
{
  "answer": "Concise 1-3 sentence answer with inline [1], [2] markers matching citations array.",
  "citations": [
    { "docId": "exact document id", "quote": "EXACT character-for-character verbatim substring copied from that document", "label": "Short 2-4 word label" }
  ],
  "highlightedEventIds": ["exact event IDs from the catalog that relate to the answer"]
}
Rules:
- Every quote MUST be copied verbatim character-for-character from its document.
- If the chart does not contain the answer, say so honestly and return empty citations [].
- Use only event IDs listed in the Event Catalog.`;

  const userPrompt = `PATIENT: ${chart.snapshot.name} (${chart.snapshot.age}${chart.snapshot.sex}), ${chart.snapshot.cancerType}, ${chart.snapshot.stage}
CURRENT LINE: ${chart.snapshot.currentLine}

EVENT CATALOG (valid IDs for highlightedEventIds):
${buildEventCatalogForPrompt(chart)}

DOCUMENTS:
${docsBlock}

QUESTION: ${trimmedQuestion}`;

  try {
    const { parsed, latencyMs } = await callGeminiJson({
      apiKey,
      model: status.model,
      systemPrompt,
      userPrompt,
      fetchImpl: opts?.fetchImpl,
    });

    const obj = parsed as {
      answer?: unknown;
      citations?: unknown;
      highlightedEventIds?: unknown;
    };

    if (typeof obj.answer !== "string" || !obj.answer.trim()) {
      throw new Error("Missing answer string in Gemini response");
    }

    const rawCitations = Array.isArray(obj.citations)
      ? (obj.citations as Array<{ docId?: unknown; quote?: unknown; label?: unknown }>)
      : [];

    const verifiedCitations = verifyCitationsAgainstDocs(
      rawCitations,
      chart.documents,
    );
    const validEventIds = filterValidEventIds(obj.highlightedEventIds, chart);

    return {
      query: trimmedQuestion,
      answer: obj.answer.trim(),
      citations: verifiedCitations,
      highlightedEventIds: validEventIds,
      source: "gemini",
      model: status.model,
      latencyMs,
      verifiedCitationCount: verifiedCitations.length,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown error";
    console.warn(`[OncoSnap /api/ask fallback] ${msg}`);
    return {
      ...answerChartOffline(chart, trimmedQuestion),
      fallbackReason: "Gemini unavailable — answered via offline fallback",
    };
  }
}

export function extractNoteOffline(
  chart: PatientChart,
  doc: SourceDocument,
  fallbackReason?: string,
): IngestedExtraction {
  const text = doc.rawText;
  const uid = doc.id.replace(/[^a-zA-Z0-9_-]/g, "");
  const addedTreatments: TreatmentEvent[] = [];
  const addedDiseaseEvents: DiseaseEvent[] = [];
  const addedClinicalEvents: ClinicalEvent[] = [];
  const addedLabPoints: Array<{ labId: string; metric: string; point: LabPoint }> = [];
  const addedSafetyFlags: SafetyFlag[] = [];

  // 1. Lab values matching existing patient lab series
  for (const series of chart.labSeries) {
    const metricAliases =
      series.metric.toLowerCase() === "hemoglobin"
        ? ["hemoglobin", "hgb"]
        : [series.metric.toLowerCase()];

    for (const alias of metricAliases) {
      const re = new RegExp(
        `${alias}\\s*[:=]?\\s*(\\d+(?:\\.\\d+)?)`,
        "i",
      );
      const match = text.match(re);
      if (match) {
        const value = Number(match[1]);
        if (Number.isFinite(value)) {
          const lineQuote = findBestVerbatimQuote(text, match[0], [alias, match[1]]);
          let flag: LabPoint["flag"] = "NORMAL";
          if (/critical/i.test(lineQuote)) flag = "CRITICAL";
          else if (series.referenceHigh !== undefined && value > series.referenceHigh) flag = "H";
          else if (series.referenceLow !== undefined && value < series.referenceLow) flag = "L";

          addedLabPoints.push({
            labId: series.id,
            metric: series.metric,
            point: {
              id: `${uid}-lab-${series.id}`,
              date: doc.date,
              value,
              flag,
              note: "Extracted from ingested note",
              evidence: {
                docId: doc.id,
                quote: lineQuote,
                label: `${series.metric} (ingested)`,
              },
            },
          });
          break;
        }
      }
    }
  }

  // 2. Imaging / pathology mention
  const imgMatch = text.match(/\b(Brain MRI|PSMA PET-CT|PET-CT|MRI|CT|Bone Scan|Biopsy)\b/i);
  if (imgMatch) {
    const modality = imgMatch[1];
    const response: DiseaseEvent["response"] =
      /\b(new\s+.*met|progression|enlarged|worsening|recurrence)\b/i.test(text)
        ? "progression"
        : /\b(partial response|decreased|shrinking|improving)\b/i.test(text)
          ? "response"
          : "stable";
    const quote = findBestVerbatimQuote(text, undefined, [
      modality,
      "impression",
      "metastasis",
      "progression",
      "stable",
      "response",
    ]);
    addedDiseaseEvents.push({
      id: `${uid}-dis-1`,
      type: /biopsy/i.test(modality) ? "pathology" : "imaging",
      modality,
      date: doc.date,
      origin: doc.origin,
      response,
      oneLineImpression: quote.slice(0, 96),
      evidence: { docId: doc.id, quote, label: `${modality} (ingested)` },
    });
  }

  // 3. Radiation / toxicity mention
  const gradeMatch = text.match(/\bGrade\s*([1-4])\s+([a-zA-Z\-]+(?:\s+[a-zA-Z\-]+)?)/i);
  if (gradeMatch) {
    const grade = Number(gradeMatch[1]) as 1 | 2 | 3 | 4;
    const rawLabel = `Gr${grade} ${gradeMatch[2]}`.slice(0, 26);
    const quote = findBestVerbatimQuote(text, gradeMatch[0], ["grade", gradeMatch[2]]);
    addedClinicalEvents.push({
      id: `${uid}-clin-1`,
      type: "toxicity",
      date: doc.date,
      origin: doc.origin,
      label: rawLabel,
      ctcaeGrade: grade,
      intervention: "See ingested note for details",
      evidence: { docId: doc.id, quote, label: rawLabel },
    });
    if (grade >= 3) {
      addedSafetyFlags.push({
        id: `${uid}-flag-1`,
        label: rawLabel,
        detail: quote.slice(0, 90),
        severity: "critical",
        date: doc.date,
        evidence: { docId: doc.id, quote, label: rawLabel },
      });
    }
  }

  const rtMatch = text.match(/\b(SBRT|EBRT|SRS)\b/i);
  if (rtMatch && !/recommend|pending|consider/i.test(text.slice(Math.max(0, (rtMatch.index ?? 0) - 25), (rtMatch.index ?? 0) + 10))) {
    const quote = findBestVerbatimQuote(text, undefined, [rtMatch[1], "Gy", "fraction"]);
    addedTreatments.push({
      id: `${uid}-tx-rt`,
      category: "radiation",
      regimenName: `${rtMatch[1].toUpperCase()} (Ingested)`,
      shortLabel: rtMatch[1].toUpperCase(),
      origin: doc.origin,
      startDate: doc.date,
      endDate: doc.date,
      status: "completed",
      doseModifications: [],
      evidence: { docId: doc.id, quote, label: `${rtMatch[1].toUpperCase()} (ingested)` },
    });
  }

  const totalCount =
    addedTreatments.length +
    addedDiseaseEvents.length +
    addedClinicalEvents.length +
    addedLabPoints.length +
    addedSafetyFlags.length;

  return {
    document: doc,
    summary:
      totalCount > 0
        ? `Offline extractor found ${totalCount} timeline item${totalCount === 1 ? "" : "s"} from "${doc.title}".`
        : `Note saved to chart ("${doc.title}"). No structured lab/scan/toxicity patterns matched offline.`,
    addedTreatments,
    addedDiseaseEvents,
    addedClinicalEvents,
    addedLabPoints,
    addedSafetyFlags,
    source: "local_fallback",
    ...(fallbackReason ? { fallbackReason } : {}),
  };
}

export async function ingestNoteWithGemini(
  chart: PatientChart,
  input: IngestNoteInput,
  opts?: {
    env?: Record<string, string | undefined>;
    fetchImpl?: typeof fetch;
  },
): Promise<IngestedExtraction> {
  const rawText = input.rawText.trim();
  const origin: DataOrigin =
    input.origin === "COMMUNITY_CARE" ? "COMMUNITY_CARE" : "VA_CPRS";
  const date = validIsoOrDefault(input.date, todayIso());
  const docId = `ingested-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  const doc: SourceDocument = {
    id: docId,
    docType:
      input.docType ??
      (origin === "COMMUNITY_CARE" ? "outside_pdf" : "progress_note"),
    origin,
    date,
    title:
      input.title?.trim() ||
      (origin === "COMMUNITY_CARE"
        ? "OUTSIDE RECORD: INGESTED COMMUNITY CARE NOTE"
        : "INGESTED VA CPRS NOTE"),
    author: input.author?.trim() || "Ingested Clinical Note (Synthetic)",
    facility:
      input.facility?.trim() ||
      (origin === "COMMUNITY_CARE"
        ? "External Community Care Facility"
        : chart.snapshot.vaSite),
    rawText,
  };

  const env = opts?.env ?? process.env;
  const status = getLlmRuntimeStatus(env);
  if (status.mode !== "live") {
    return extractNoteOffline(chart, doc, status.reason);
  }

  const labCatalog = chart.labSeries
    .map((s) => `- labId="${s.id}", metric="${s.metric}", unit="${s.unit}"`)
    .join("\n");

  const systemPrompt = `You extract structured oncology timeline events from a single raw clinical note.
Use ONLY facts written in the note. Never invent values, dates, or quotes.
Every "quote" MUST be copied verbatim character-for-character from the raw note text.
Return STRICT JSON with this schema:
{
  "summary": "1-sentence summary of what was extracted",
  "treatments": [{ "category": "systemic|radiation|surgery", "regimenName": "", "shortLabel": "max 20 chars", "status": "active|completed|held|discontinued", "startDate": "YYYY-MM-DD", "endDate": "YYYY-MM-DD or null", "cyclesOrFractions": "optional", "stopReason": "optional", "quote": "verbatim quote" }],
  "diseaseEvents": [{ "type": "imaging|pathology", "modality": "e.g. Brain MRI", "date": "YYYY-MM-DD", "response": "baseline|response|stable|mixed|progression", "oneLineImpression": "concise summary", "quote": "verbatim quote" }],
  "clinicalEvents": [{ "type": "toxicity|er_visit|hospitalization|procedure", "date": "YYYY-MM-DD", "label": "max 22 chars e.g. Gr3 Neutropenia", "ctcaeGrade": 1, "intervention": "brief action", "quote": "verbatim quote" }],
  "labPoints": [{ "labId": "must match provided lab catalog", "date": "YYYY-MM-DD", "value": 12.3, "flag": "H|L|CRITICAL|NORMAL", "note": "brief note", "quote": "verbatim quote" }],
  "safetyFlags": [{ "label": "max 28 chars", "detail": "brief detail", "severity": "critical|warning|info", "date": "YYYY-MM-DD", "quote": "verbatim quote" }]
}
Use empty arrays [] for categories with no events in the note. Do NOT list recommended future radiation as a completed treatment.`;

  const userPrompt = `PATIENT: ${chart.snapshot.name} (${chart.snapshot.cancerType})
DEFAULT NOTE DATE: ${doc.date}
NOTE ORIGIN: ${doc.origin}

EXISTING LAB SERIES (use exact labId):
${labCatalog}

RAW NOTE:
${doc.rawText}`;

  try {
    const { parsed, latencyMs } = await callGeminiJson({
      apiKey: env.GEMINI_API_KEY?.trim() ?? "",
      model: status.model,
      systemPrompt,
      userPrompt,
      fetchImpl: opts?.fetchImpl,
    });

    const obj = parsed as {
      summary?: unknown;
      treatments?: Array<Record<string, unknown>>;
      diseaseEvents?: Array<Record<string, unknown>>;
      clinicalEvents?: Array<Record<string, unknown>>;
      labPoints?: Array<Record<string, unknown>>;
      safetyFlags?: Array<Record<string, unknown>>;
    };

    const labMap = new Map(chart.labSeries.map((s) => [s.id, s]));

    const addedTreatments: TreatmentEvent[] = (
      Array.isArray(obj.treatments) ? obj.treatments : []
    )
      .slice(0, 3)
      .map((item, idx) => {
        const category =
          item.category === "radiation" || item.category === "surgery"
            ? item.category
            : "systemic";
        const statusVal =
          item.status === "completed" ||
          item.status === "held" ||
          item.status === "discontinued"
            ? item.status
            : "active";
        const shortLabel =
          typeof item.shortLabel === "string" && item.shortLabel.trim()
            ? item.shortLabel.trim().slice(0, 24)
            : "Ingested Tx";
        const regimenName =
          typeof item.regimenName === "string" && item.regimenName.trim()
            ? item.regimenName.trim()
            : shortLabel;
        const quote = findBestVerbatimQuote(
          rawText,
          typeof item.quote === "string" ? item.quote : undefined,
          [shortLabel, regimenName],
        );

        return {
          id: `${docId}-tx-${idx}`,
          category,
          regimenName,
          shortLabel,
          origin,
          startDate: validIsoOrDefault(item.startDate, doc.date),
          endDate:
            item.endDate === null
              ? null
              : typeof item.endDate === "string" && ISO_DATE_RE.test(item.endDate)
                ? item.endDate
                : doc.date,
          status: statusVal,
          ...(typeof item.cyclesOrFractions === "string" && item.cyclesOrFractions.trim()
            ? { cyclesOrFractions: item.cyclesOrFractions.trim() }
            : {}),
          ...(typeof item.stopReason === "string" && item.stopReason.trim()
            ? { stopReason: item.stopReason.trim() }
            : {}),
          doseModifications: [],
          evidence: { docId, quote, label: shortLabel },
        };
      });

    const addedDiseaseEvents: DiseaseEvent[] = (
      Array.isArray(obj.diseaseEvents) ? obj.diseaseEvents : []
    )
      .slice(0, 3)
      .map((item, idx) => {
        const responseVal =
          item.response === "baseline" ||
          item.response === "response" ||
          item.response === "stable" ||
          item.response === "mixed" ||
          item.response === "progression"
            ? item.response
            : "stable";
        const modality =
          typeof item.modality === "string" && item.modality.trim()
            ? item.modality.trim().slice(0, 20)
            : "Imaging";
        const impression =
          typeof item.oneLineImpression === "string" && item.oneLineImpression.trim()
            ? item.oneLineImpression.trim()
            : modality;
        const quote = findBestVerbatimQuote(
          rawText,
          typeof item.quote === "string" ? item.quote : undefined,
          [modality, responseVal],
        );

        return {
          id: `${docId}-dis-${idx}`,
          type: item.type === "pathology" ? "pathology" : "imaging",
          modality,
          date: validIsoOrDefault(item.date, doc.date),
          origin,
          response: responseVal,
          oneLineImpression: impression,
          evidence: { docId, quote, label: `${modality} (ingested)` },
        };
      });

    const addedClinicalEvents: ClinicalEvent[] = (
      Array.isArray(obj.clinicalEvents) ? obj.clinicalEvents : []
    )
      .slice(0, 4)
      .map((item, idx) => {
        const typeVal =
          item.type === "er_visit" ||
          item.type === "hospitalization" ||
          item.type === "procedure"
            ? item.type
            : "toxicity";
        const label =
          typeof item.label === "string" && item.label.trim()
            ? item.label.trim().slice(0, 26)
            : "Clinical Event";
        const gradeNum = Number(item.ctcaeGrade);
        const ctcaeGrade =
          gradeNum >= 1 && gradeNum <= 4
            ? (Math.round(gradeNum) as 1 | 2 | 3 | 4)
            : undefined;
        const quote = findBestVerbatimQuote(
          rawText,
          typeof item.quote === "string" ? item.quote : undefined,
          [label],
        );

        return {
          id: `${docId}-clin-${idx}`,
          type: typeVal,
          date: validIsoOrDefault(item.date, doc.date),
          origin,
          label,
          ...(ctcaeGrade ? { ctcaeGrade } : {}),
          intervention:
            typeof item.intervention === "string" && item.intervention.trim()
              ? item.intervention.trim()
              : "See ingested note",
          evidence: { docId, quote, label },
        };
      });

    const addedLabPoints: Array<{ labId: string; metric: string; point: LabPoint }> = [];
    for (const [idx, item] of (
      Array.isArray(obj.labPoints) ? obj.labPoints : []
    ).entries()) {
      if (addedLabPoints.length >= 6) break;
      const labId = typeof item.labId === "string" ? item.labId.trim() : "";
      const series = labMap.get(labId);
      const val = Number(item.value);
      if (!series || !Number.isFinite(val)) continue;
      const flagVal =
        item.flag === "H" ||
        item.flag === "L" ||
        item.flag === "CRITICAL" ||
        item.flag === "NORMAL"
          ? item.flag
          : undefined;
      const quote = findBestVerbatimQuote(
        rawText,
        typeof item.quote === "string" ? item.quote : undefined,
        [series.metric, String(val)],
      );

      addedLabPoints.push({
        labId: series.id,
        metric: series.metric,
        point: {
          id: `${docId}-lab-${idx}`,
          date: validIsoOrDefault(item.date, doc.date),
          value: val,
          ...(flagVal ? { flag: flagVal } : {}),
          ...(typeof item.note === "string" && item.note.trim()
            ? { note: item.note.trim() }
            : {}),
          evidence: { docId, quote, label: `${series.metric}: ${val}` },
        },
      });
    }

    const addedSafetyFlags: SafetyFlag[] = (
      Array.isArray(obj.safetyFlags) ? obj.safetyFlags : []
    )
      .slice(0, 3)
      .map((item, idx) => {
        const severityVal =
          item.severity === "critical" || item.severity === "warning"
            ? item.severity
            : "info";
        const label =
          typeof item.label === "string" && item.label.trim()
            ? item.label.trim().slice(0, 32)
            : "New Clinical Flag";
        const detail =
          typeof item.detail === "string" && item.detail.trim()
            ? item.detail.trim()
            : label;
        const quote = findBestVerbatimQuote(
          rawText,
          typeof item.quote === "string" ? item.quote : undefined,
          [label, detail],
        );

        return {
          id: `${docId}-flag-${idx}`,
          label,
          detail,
          severity: severityVal,
          date: validIsoOrDefault(item.date, doc.date),
          evidence: { docId, quote, label },
        };
      });

    const summary =
      typeof obj.summary === "string" && obj.summary.trim()
        ? obj.summary.trim()
        : `Extracted ${
            addedTreatments.length +
            addedDiseaseEvents.length +
            addedClinicalEvents.length +
            addedLabPoints.length +
            addedSafetyFlags.length
          } item(s) from "${doc.title}".`;

    return {
      document: doc,
      summary,
      addedTreatments,
      addedDiseaseEvents,
      addedClinicalEvents,
      addedLabPoints,
      addedSafetyFlags,
      source: "gemini",
      model: status.model,
      latencyMs,
    };
  } catch (err) {
    const msg = err instanceof Error ? err.message : "unknown error";
    console.warn(`[OncoSnap /api/ingest fallback] ${msg}`);
    return extractNoteOffline(
      chart,
      doc,
      "Gemini unavailable — extracted via offline fallback",
    );
  }
}
