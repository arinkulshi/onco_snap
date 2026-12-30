"use client";

import type { RefObject } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  Building2,
  FileText,
  Hospital,
  Loader2,
  Search,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import type { EvidenceRef, PatientChart, SourceDocument } from "@/types/oncology";
import type { GeminiAskResult } from "@/lib/llm";
import type { LlmRuntimeStatus } from "@/lib/llm-config";
import { answerChartOffline, splitTextForHighlight } from "@/lib/search";
import { formatShortDate, type EvidenceSelection } from "@/lib/timeline";

type ContextDrawerProps = {
  chart: PatientChart;
  extraDocuments: SourceDocument[];
  activeTab: "ask" | "proof";
  onTabChange: (tab: "ask" | "proof") => void;
  selectedEvidence: EvidenceSelection | null;
  onSelectEvidence: (selection: EvidenceSelection | null) => void;
  highlightedEventIds: Set<string>;
  onHighlightEvents: (ids: string[]) => void;
  llmStatus: LlmRuntimeStatus;
  searchInputRef?: RefObject<HTMLInputElement | null>;
};

export function ContextDrawer({
  chart,
  extraDocuments,
  activeTab,
  onTabChange,
  selectedEvidence,
  onSelectEvidence,
  highlightedEventIds,
  onHighlightEvents,
  llmStatus,
  searchInputRef,
}: ContextDrawerProps) {
  const [queryInput, setQueryInput] = useState("");
  const [activeAnswer, setActiveAnswer] = useState<GeminiAskResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [manualDocId, setManualDocId] = useState<string>(
    chart.documents[0]?.id ?? "",
  );
  const [cameFromAsk, setCameFromAsk] = useState(false);

  const markRef = useRef<HTMLElement | null>(null);

  // Reset local search state cleanly when switching patients
  useEffect(() => {
    setQueryInput("");
    setActiveAnswer(null);
    setIsLoading(false);
    setManualDocId(chart.documents[0]?.id ?? "");
    setCameFromAsk(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chart.snapshot.id]);

  const docMap = useMemo(
    () => new Map(chart.documents.map((d) => [d.id, d])),
    [chart.documents],
  );

  const activeDocId =
    selectedEvidence && docMap.has(selectedEvidence.evidence.docId)
      ? selectedEvidence.evidence.docId
      : docMap.has(manualDocId)
        ? manualDocId
        : chart.documents[0]?.id ?? "";

  const activeDoc = docMap.get(activeDocId) ?? chart.documents[0] ?? null;

  const activeQuote =
    selectedEvidence && activeDoc && selectedEvidence.evidence.docId === activeDoc.id
      ? selectedEvidence.evidence.quote
      : "";

  const slicedText = useMemo(() => {
    if (!activeDoc) {
      return { before: "", match: "", after: "", found: false };
    }
    return splitTextForHighlight(activeDoc.rawText, activeQuote);
  }, [activeDoc, activeQuote]);

  useEffect(() => {
    if (activeTab === "proof" && slicedText.found && markRef.current) {
      markRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, [activeTab, activeDoc?.id, activeQuote, slicedText.found]);

  const runQuery = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    setQueryInput(trimmed);
    onTabChange("ask");

    if (llmStatus.mode !== "live") {
      const result = answerChartOffline(chart, trimmed);
      setActiveAnswer(result);
      onHighlightEvents(result.highlightedEventIds);
      return;
    }

    setIsLoading(true);
    try {
      const resp = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: chart.snapshot.id,
          question: trimmed,
          extraDocuments,
        }),
      });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const data = (await resp.json()) as GeminiAskResult;
      setActiveAnswer(data);
      onHighlightEvents(data.highlightedEventIds ?? []);
    } catch {
      const fallback: GeminiAskResult = {
        ...answerChartOffline(chart, trimmed),
        fallbackReason: "Network/API error — answered via offline fallback",
      };
      setActiveAnswer(fallback);
      onHighlightEvents(fallback.highlightedEventIds);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenCitation = (
    citation: EvidenceRef,
    index: number,
    fromAsk: boolean,
  ) => {
    const doc = docMap.get(citation.docId);
    setManualDocId(citation.docId);
    setCameFromAsk(fromAsk);
    onSelectEvidence({
      key: `cit:${citation.docId}:${index}:${citation.quote.slice(0, 20)}`,
      title: citation.label ?? doc?.title ?? `Citation [${index + 1}]`,
      subtitle: doc
        ? `${formatShortDate(doc.date)} · ${doc.facility}`
        : undefined,
      evidence: citation,
    });
    onTabChange("proof");
  };

  const handleDocumentDropdownChange = (docId: string) => {
    setManualDocId(docId);
    setCameFromAsk(false);
    if (selectedEvidence && selectedEvidence.evidence.docId !== docId) {
      onSelectEvidence(null);
    }
  };

  const renderAnswerWithInlineCitations = (
    text: string,
    citations: EvidenceRef[],
  ) => {
    const parts = text.split(/(\[\d+\])/g);
    return parts.map((part, i) => {
      const m = part.match(/^\[(\d+)\]$/);
      if (!m) return <span key={i}>{part}</span>;
      const num = Number(m[1]);
      const citation = citations[num - 1];
      if (!citation) return <span key={i}>{part}</span>;
      return (
        <button
          key={i}
          type="button"
          onClick={() => handleOpenCitation(citation, num - 1, true)}
          title={`Jump to proof in ${docMap.get(citation.docId)?.title ?? citation.docId}`}
          className="mx-0.5 inline-flex items-center rounded bg-sky-100 px-1.5 py-px font-mono text-[11px] font-semibold text-sky-800 transition hover:bg-sky-200 cursor-pointer"
        >
          [{num}]
        </button>
      );
    });
  };

  return (
    <aside
      aria-label="Ask the Chart and Source Proof"
      className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs lg:sticky lg:top-[68px] lg:h-[calc(100vh-88px)]"
    >
      {/* Tab bar */}
      <div className="flex border-b border-slate-200 bg-slate-50/80 p-1.5">
        <button
          type="button"
          onClick={() => onTabChange("ask")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            activeTab === "ask"
              ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <Search className="h-3.5 w-3.5" />
          Ask the Chart
        </button>
        <button
          type="button"
          onClick={() => onTabChange("proof")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
            activeTab === "proof"
              ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
              : "text-slate-600 hover:text-slate-900"
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          Source Proof
          {selectedEvidence && (
            <span className="h-2 w-2 rounded-full bg-amber-500" />
          )}
        </button>
      </div>

      {/* TAB 1: ASK THE CHART */}
      {activeTab === "ask" && (
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="space-y-3 border-b border-slate-100 p-4">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                runQuery(queryInput);
              }}
              className="flex gap-2"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={queryInput}
                  onChange={(e) => setQueryInput(e.target.value)}
                  placeholder="Ask chart (e.g., Why was pembro stopped?)"
                  aria-label="Ask the Chart query"
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pl-8 pr-8 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                />
                {!queryInput && (
                  <kbd
                    aria-hidden="true"
                    className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-slate-200 bg-slate-100 px-1.5 py-px font-mono text-[10px] font-medium text-slate-500"
                  >
                    /
                  </kbd>
                )}
              </div>
              <button
                type="submit"
                disabled={isLoading}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-sky-700 px-3 py-2 text-xs font-semibold text-white transition hover:bg-sky-800 cursor-pointer disabled:opacity-60"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    …
                  </>
                ) : (
                  "Ask"
                )}
              </button>
            </form>

            <div>
              <div className="mb-1.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                Quick clinical questions
              </div>
              <div className="flex flex-wrap gap-1.5">
                {chart.quickPrompts.map((qa) => (
                  <button
                    key={qa.id}
                    type="button"
                    onClick={() => runQuery(qa.promptLabel)}
                    className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 transition hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900 cursor-pointer"
                  >
                    {qa.promptLabel}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {isLoading ? (
              <div className="space-y-3 py-4">
                <div className="flex items-center gap-2 text-xs font-medium text-emerald-800">
                  <Loader2 className="h-4 w-4 animate-spin text-emerald-600" />
                  Querying {llmStatus.model} across {chart.documents.length} notes &amp; verifying quotes…
                </div>
                <div className="h-16 animate-pulse rounded-lg bg-slate-100" />
                <div className="h-12 animate-pulse rounded-lg bg-slate-100" />
              </div>
            ) : activeAnswer ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="text-[11px] font-medium text-slate-500">
                    Query:{" "}
                    <span className="font-semibold text-slate-800">
                      “{activeAnswer.query}”
                    </span>
                  </div>
                  {activeAnswer.source === "gemini" ? (
                    <span
                      className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800"
                      title={`${activeAnswer.verifiedCitationCount ?? activeAnswer.citations.length} quote(s) verified verbatim server-side`}
                    >
                      <Sparkles className="h-3 w-3 text-emerald-600" />
                      Gemini Live
                      {activeAnswer.latencyMs !== undefined &&
                        ` · ${(activeAnswer.latencyMs / 1000).toFixed(1)}s`}
                    </span>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-600"
                      title={activeAnswer.fallbackReason ?? "Running zero-network local hybrid search"}
                    >
                      {activeAnswer.source === "quick_prompt" ? (
                        <>
                          <Sparkles className="h-3 w-3 text-sky-600" />
                          Offline Instant Match
                        </>
                      ) : (
                        <>
                          <WifiOff className="h-3 w-3 text-slate-500" />
                          Offline Hybrid Search
                        </>
                      )}
                    </span>
                  )}
                </div>

                {activeAnswer.fallbackReason && activeAnswer.source !== "gemini" && llmStatus.mode === "live" && (
                  <div className="rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1 text-[10.5px] text-amber-800">
                    {activeAnswer.fallbackReason}
                  </div>
                )}

                {highlightedEventIds.size > 0 && (
                  <div className="flex items-center justify-between rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-[11px] text-amber-900">
                    <span>
                      Spotlighting{" "}
                      <span className="font-semibold">
                        {highlightedEventIds.size}
                      </span>{" "}
                      matching {highlightedEventIds.size === 1 ? "event" : "events"}{" "}
                      on timeline
                    </span>
                    <button
                      type="button"
                      onClick={() => onHighlightEvents([])}
                      className="font-semibold underline decoration-amber-400 hover:text-amber-950 cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                )}

                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs leading-relaxed text-slate-800">
                  {renderAnswerWithInlineCitations(
                    activeAnswer.answer,
                    activeAnswer.citations,
                  )}
                </div>

                {activeAnswer.citations.length > 0 && (
                  <div className="space-y-2">
                    <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      Citations — click to view highlighted note
                    </div>
                    {activeAnswer.citations.map((cit, idx) => {
                      const doc = docMap.get(cit.docId);
                      return (
                        <button
                          key={`${cit.docId}-${idx}`}
                          type="button"
                          onClick={() => handleOpenCitation(cit, idx, true)}
                          className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-left transition hover:border-sky-300 hover:bg-sky-50/40 cursor-pointer"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-900">
                              <span className="rounded bg-sky-100 px-1.5 py-px font-mono text-[10px] text-sky-800">
                                [{idx + 1}]
                              </span>
                              <span className="truncate">
                                {cit.label ?? doc?.title ?? cit.docId}
                              </span>
                            </span>
                            {doc?.origin === "COMMUNITY_CARE" ? (
                              <span className="rounded-full bg-violet-100 px-1.5 py-0.5 text-[10px] font-semibold text-violet-800">
                                CommCare
                              </span>
                            ) : (
                              <span className="rounded-full bg-sky-100 px-1.5 py-0.5 text-[10px] font-semibold text-sky-800">
                                VA CPRS
                              </span>
                            )}
                          </div>
                          {doc && (
                            <div className="mt-0.5 text-[10px] text-slate-500">
                              {formatShortDate(doc.date)} · {doc.author}
                            </div>
                          )}
                          <p className="mt-1.5 line-clamp-2 border-l-2 border-amber-400 pl-2 font-mono text-[11px] leading-snug text-slate-700">
                            {cit.quote}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            ) : (
              <div className="flex h-full flex-col items-center justify-center py-8 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <Search className="h-5 w-5" />
                </div>
                <p className="mt-3 text-xs font-semibold text-slate-700">
                  Instant search across {chart.documents.length} notes
                </p>
                <p className="mt-1 max-w-[260px] text-[11px] leading-relaxed text-slate-500">
                  Click a quick question above or type any drug, toxicity, lab,
                  organ (&ldquo;kidney&rdquo;, &ldquo;echo&rdquo;), or outside
                  detail (&ldquo;Agent Orange&rdquo;, &ldquo;sotorasib&rdquo;).
                  Every answer links straight to highlighted source text.
                </p>
                <p className="mt-3 text-[10px] text-slate-400">
                  {llmStatus.mode === "live"
                    ? `Powered by Gemini Live (${llmStatus.model}) with server-side verbatim quote verification.`
                    : "Zero-network Offline Demo mode active (set GEMINI_API_KEY in .env.local for live Q&A)."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: SOURCE PROOF */}
      {activeTab === "proof" && activeDoc && (
        <div className="flex min-h-0 flex-1 flex-col">
          {/* Document picker + back button */}
          <div className="space-y-2 border-b border-slate-200 bg-slate-50/50 p-3">
            <div className="flex items-center gap-2">
              {cameFromAsk && activeAnswer && (
                <button
                  type="button"
                  onClick={() => onTabChange("ask")}
                  className="inline-flex shrink-0 items-center gap-1 rounded-md border border-slate-200 bg-white px-2 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  <ArrowLeft className="h-3 w-3" />
                  Ask
                </button>
              )}
              <select
                aria-label="Browse patient documents"
                value={activeDoc.id}
                onChange={(e) => handleDocumentDropdownChange(e.target.value)}
                className="min-w-0 flex-1 rounded-md border border-slate-300 bg-white px-2 py-1 text-[11px] font-medium text-slate-800 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              >
                {chart.documents.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.date} · {doc.origin === "COMMUNITY_CARE" ? "[CC]" : "[VA]"}{" "}
                    {doc.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white p-2.5 text-xs">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0 font-semibold leading-snug text-slate-900">
                  {activeDoc.title}
                </div>
                {activeDoc.origin === "COMMUNITY_CARE" ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-800">
                    <Building2 className="h-3 w-3" />
                    Community Care
                  </span>
                ) : (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-800">
                    <Hospital className="h-3 w-3" />
                    VA CPRS
                  </span>
                )}
              </div>
              <div className="mt-1 text-[11px] text-slate-500">
                {formatShortDate(activeDoc.date)} · {activeDoc.author}
              </div>
              <div className="text-[11px] text-slate-500">
                {activeDoc.facility}
              </div>
            </div>

            {selectedEvidence &&
              selectedEvidence.evidence.docId === activeDoc.id && (
                <div className="flex items-center justify-between gap-2 rounded-md border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] text-amber-950">
                  <span className="truncate">
                    Proof for:{" "}
                    <span className="font-semibold">
                      {selectedEvidence.title}
                    </span>
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectEvidence(null)}
                    aria-label="Clear proof highlight"
                    className="shrink-0 rounded p-0.5 text-amber-700 hover:bg-amber-200/70 cursor-pointer"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              )}
          </div>

          {/* Scrollable raw text with highlighted <mark> */}
          <div className="flex-1 overflow-y-auto p-4">
            <pre className="whitespace-pre-wrap break-words font-mono text-[11.5px] leading-relaxed text-slate-800">
              {slicedText.found ? (
                <>
                  {slicedText.before}
                  <mark
                    ref={markRef}
                    className="rounded bg-amber-200 px-0.5 py-0.5 font-semibold text-slate-950 ring-1 ring-amber-400"
                  >
                    {slicedText.match}
                  </mark>
                  {slicedText.after}
                </>
              ) : (
                activeDoc.rawText
              )}
            </pre>
          </div>
        </div>
      )}
    </aside>
  );
}
