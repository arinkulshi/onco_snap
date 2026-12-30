"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Activity,
  FilePlus2,
  Lock,
  LogOut,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import type { PatientChart } from "@/types/oncology";
import type { IngestedExtraction } from "@/lib/llm";
import type { LlmRuntimeStatus } from "@/lib/llm-config";
import type {
  EvidenceSelection,
  OriginFilter,
  ZoomPreset,
} from "@/lib/timeline";
import { ContextDrawer } from "@/components/ContextDrawer";
import { IngestNoteModal } from "@/components/IngestNoteModal";
import { SnapshotHeader } from "@/components/SnapshotHeader";
import { TimelineControls } from "@/components/TimelineControls";
import { VaArchitectureModal } from "@/components/VaArchitectureModal";
import { VisualTimeline } from "@/components/VisualTimeline";

type OncoSnapWorkspaceProps = {
  patients: PatientChart[];
  llmStatus: LlmRuntimeStatus;
  passwordProtected?: boolean;
};

function getPrimaryLabId(chart: PatientChart): string {
  return (
    chart.labSeries.find((s) => s.isPrimaryMarker)?.id ??
    chart.labSeries[0]?.id ??
    ""
  );
}

function mergeIngestedIntoChart(
  baseChart: PatientChart,
  extractions: IngestedExtraction[],
): PatientChart {
  if (extractions.length === 0) return baseChart;

  const extraDocs = extractions.map((e) => e.document);
  const extraTx = extractions.flatMap((e) => e.addedTreatments);
  const extraDis = extractions.flatMap((e) => e.addedDiseaseEvents);
  const extraClin = extractions.flatMap((e) => e.addedClinicalEvents);
  const extraFlags = extractions.flatMap((e) => e.addedSafetyFlags);

  const labAdditions = new Map<string, typeof baseChart.labSeries[number]["points"]>();
  for (const ext of extractions) {
    for (const item of ext.addedLabPoints) {
      const list = labAdditions.get(item.labId) ?? [];
      list.push(item.point);
      labAdditions.set(item.labId, list);
    }
  }

  let maxEnd = baseChart.timelineRange.end;
  const bumpEnd = (d: string | null | undefined) => {
    if (d && d > maxEnd) maxEnd = d;
  };
  for (const d of extraDocs) bumpEnd(d.date);
  for (const t of extraTx) {
    bumpEnd(t.startDate);
    bumpEnd(t.endDate);
  }
  for (const e of extraDis) bumpEnd(e.date);
  for (const e of extraClin) bumpEnd(e.date);

  return {
    ...baseChart,
    snapshot: {
      ...baseChart.snapshot,
      safetyFlags: [...baseChart.snapshot.safetyFlags, ...extraFlags],
    },
    timelineRange: {
      ...baseChart.timelineRange,
      end: maxEnd,
    },
    documents: [...baseChart.documents, ...extraDocs],
    treatments: [...baseChart.treatments, ...extraTx],
    diseaseEvents: [...baseChart.diseaseEvents, ...extraDis],
    clinicalEvents: [...baseChart.clinicalEvents, ...extraClin],
    labSeries: baseChart.labSeries.map((series) => {
      const added = labAdditions.get(series.id);
      if (!added || added.length === 0) return series;
      return {
        ...series,
        points: [...series.points, ...added].sort((a, b) =>
          a.date.localeCompare(b.date),
        ),
      };
    }),
  };
}

export function OncoSnapWorkspace({
  patients,
  llmStatus,
  passwordProtected = false,
}: OncoSnapWorkspaceProps) {
  const [selectedPatientId, setSelectedPatientId] = useState(
    patients[0]?.snapshot.id ?? "",
  );
  const [zoom, setZoom] = useState<ZoomPreset>("ALL");
  const [originFilter, setOriginFilter] = useState<OriginFilter>({
    vaCprs: true,
    communityCare: true,
  });
  const [selectedLabId, setSelectedLabId] = useState(() =>
    patients[0] ? getPrimaryLabId(patients[0]) : "",
  );
  const [selectedEvidence, setSelectedEvidence] =
    useState<EvidenceSelection | null>(null);
  const [drawerTab, setDrawerTab] = useState<"ask" | "proof">("ask");
  const [highlightedEventIds, setHighlightedEventIds] = useState<Set<string>>(
    () => new Set(),
  );
  const [ingestedByPatient, setIngestedByPatient] = useState<
    Record<string, IngestedExtraction[]>
  >({});
  const [ingestOpen, setIngestOpen] = useState(false);
  const [archOpen, setArchOpen] = useState(false);
  const [toast, setToast] = useState<{
    summary: string;
    source: "gemini" | "local_fallback";
    latencyMs?: number;
  } | null>(null);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  // Global `/` keyboard shortcut focuses "Ask the Chart" from anywhere outside inputs/modals
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey) return;
      if (ingestOpen || archOpen) return;
      const target = e.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }
      e.preventDefault();
      setDrawerTab("ask");
      requestAnimationFrame(() => {
        searchInputRef.current?.focus();
      });
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [ingestOpen, archOpen]);

  const basePatient =
    patients.find((p) => p.snapshot.id === selectedPatientId) ?? patients[0];

  const activeExtractions = useMemo(
    () => ingestedByPatient[basePatient.snapshot.id] ?? [],
    [ingestedByPatient, basePatient.snapshot.id],
  );

  const activePatient = useMemo(
    () => mergeIngestedIntoChart(basePatient, activeExtractions),
    [basePatient, activeExtractions],
  );

  const extraDocuments = useMemo(
    () => activeExtractions.map((e) => e.document),
    [activeExtractions],
  );

  const counts = useMemo(() => {
    const vaDocs = activePatient.documents.filter(
      (d) => d.origin === "VA_CPRS",
    ).length;
    const ccDocs = activePatient.documents.filter(
      (d) => d.origin === "COMMUNITY_CARE",
    ).length;
    return { va: vaDocs, commCare: ccDocs };
  }, [activePatient]);

  const handleSelectPatient = (patient: PatientChart) => {
    setSelectedPatientId(patient.snapshot.id);
    setSelectedLabId(getPrimaryLabId(patient));
    setSelectedEvidence(null);
    setHighlightedEventIds(new Set());
    setDrawerTab("ask");
    setToast(null);
  };

  const handleSelectEvidence = (selection: EvidenceSelection) => {
    setSelectedEvidence(selection);
    setDrawerTab("proof");
  };

  const handleHighlightEvents = (ids: string[]) => {
    setHighlightedEventIds(new Set(ids));
  };

  const handleClearHighlights = () => {
    setHighlightedEventIds(new Set());
  };

  const handleIngested = (extraction: IngestedExtraction) => {
    const pid = basePatient.snapshot.id;
    setIngestedByPatient((prev) => ({
      ...prev,
      [pid]: [...(prev[pid] ?? []), extraction],
    }));

    const newIds: string[] = [
      ...extraction.addedTreatments.map((t) => t.id),
      ...extraction.addedDiseaseEvents.map((e) => e.id),
      ...extraction.addedClinicalEvents.map((e) => e.id),
      ...extraction.addedSafetyFlags.map((f) => f.id),
    ];
    setHighlightedEventIds(new Set(newIds));

    // Jump straight to the newly ingested document with its first extracted evidence highlighted
    const firstEvidence =
      extraction.addedDiseaseEvents[0]?.evidence ??
      extraction.addedClinicalEvents[0]?.evidence ??
      extraction.addedTreatments[0]?.evidence ??
      extraction.addedLabPoints[0]?.point.evidence ??
      extraction.addedSafetyFlags[0]?.evidence ?? {
        docId: extraction.document.id,
        quote: extraction.document.rawText.trim().split("\n")[0] ?? "",
        label: extraction.document.title,
      };

    setSelectedEvidence({
      key: `ingested:${extraction.document.id}`,
      title: `Ingested: ${extraction.document.title}`,
      subtitle: extraction.summary,
      evidence: firstEvidence,
    });
    setDrawerTab("proof");
    setIngestOpen(false);
    setToast({
      summary: extraction.summary,
      source: extraction.source,
      latencyMs: extraction.latencyMs,
    });
  };

  const handleResetIngested = () => {
    const pid = basePatient.snapshot.id;
    setIngestedByPatient((prev) => {
      const next = { ...prev };
      delete next[pid];
      return next;
    });
    setSelectedEvidence(null);
    setHighlightedEventIds(new Set());
    setToast(null);
  };

  const isLive = llmStatus.mode === "live";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Persistent synthetic-data notice & VA architecture trigger */}
      <div className="border-b border-slate-200 bg-slate-900 text-slate-100">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-[11px] sm:px-6">
          <div className="inline-flex items-center gap-1.5 font-medium">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            <span>100% Synthetic Demo Data — No Veteran PHI</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-slate-400 sm:inline">
              Press{" "}
              <kbd className="rounded border border-slate-600 bg-slate-800 px-1 py-px font-mono text-[10px] text-slate-200">
                /
              </kbd>{" "}
              to Ask the Chart
            </span>
            <button
              type="button"
              onClick={() => setArchOpen(true)}
              className="inline-flex items-center gap-1 font-semibold text-sky-300 transition hover:text-sky-200 cursor-pointer"
            >
              <Lock className="h-3 w-3" />
              VA On-Prem Architecture →
            </button>
          </div>
        </div>
      </div>

      {/* Top navigation & patient switcher */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-700 text-white shadow-xs">
                <Activity className="h-4.5 w-4.5" />
              </div>
              <div className="leading-tight">
                <h1 className="text-base font-semibold tracking-tight text-slate-900">
                  OncoSnap
                </h1>
                <p className="text-[11px] text-slate-500">
                  VA Oncology Timeline
                </p>
              </div>
            </div>

            <nav
              aria-label="Patient switcher"
              className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 p-1"
            >
              {patients.map((patient) => {
                const active =
                  patient.snapshot.id === activePatient.snapshot.id;
                return (
                  <button
                    key={patient.snapshot.id}
                    type="button"
                    onClick={() => handleSelectPatient(patient)}
                    className={`rounded-md px-3 py-1 text-left text-xs font-medium transition cursor-pointer ${
                      active
                        ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
                        : "text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    <span className="font-semibold">
                      {patient.snapshot.name}
                    </span>
                    <span className="ml-1.5 text-[11px] text-slate-500">
                      {patient.snapshot.shortCancerLabel}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {activeExtractions.length > 0 && (
              <button
                type="button"
                onClick={handleResetIngested}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                Reset ({activeExtractions.length})
              </button>
            )}

            <button
              type="button"
              onClick={() => setIngestOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-sky-800 cursor-pointer"
            >
              <FilePlus2 className="h-3.5 w-3.5" />
              + Ingest Note
            </button>

            {isLive ? (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-800"
                title={llmStatus.reason}
              >
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                Gemini Live · {llmStatus.model}
              </span>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-medium text-amber-800"
                title={llmStatus.reason}
              >
                <WifiOff className="h-3.5 w-3.5 text-amber-600" />
                Offline Demo
              </span>
            )}

            {passwordProtected && (
              <button
                type="button"
                onClick={async () => {
                  await fetch("/api/auth/logout", { method: "POST" });
                  window.location.href = "/login";
                }}
                title="Lock demo session"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 cursor-pointer"
              >
                <LogOut className="h-3 w-3" />
                Lock
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] space-y-3 px-4 py-4 sm:px-6">
        {toast && (
          <div className="flex items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-950 shadow-xs">
            <div className="flex flex-wrap items-center gap-2">
              <Sparkles className="h-4 w-4 text-emerald-600" />
              <span className="font-semibold">
                {toast.source === "gemini"
                  ? `Extracted with Gemini Live${
                      toast.latencyMs !== undefined
                        ? ` (${(toast.latencyMs / 1000).toFixed(1)}s)`
                        : ""
                    }:`
                  : "Extracted offline:"}
              </span>
              <span>{toast.summary}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="rounded p-0.5 text-emerald-700 hover:bg-emerald-100 cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Zone A: 10-Second Oncology Snapshot */}
        <SnapshotHeader
          snapshot={activePatient.snapshot}
          selectedEvidenceKey={selectedEvidence?.key}
          highlightedEventIds={highlightedEventIds}
          onSelectEvidence={handleSelectEvidence}
        />

        {/* Zone B: Controls */}
        <TimelineControls
          zoom={zoom}
          onZoomChange={setZoom}
          originFilter={originFilter}
          onOriginFilterChange={setOriginFilter}
          labSeries={activePatient.labSeries}
          selectedLabId={selectedLabId}
          onSelectLab={setSelectedLabId}
          counts={counts}
        />

        {/* Zone C + Zone D */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_380px] xl:grid-cols-[minmax(0,1fr)_420px]">
          <VisualTimeline
            chart={activePatient}
            zoom={zoom}
            originFilter={originFilter}
            selectedLabId={selectedLabId}
            selectedEvidenceKey={selectedEvidence?.key}
            highlightedEventIds={highlightedEventIds}
            onClearHighlights={handleClearHighlights}
            onSelectEvidence={handleSelectEvidence}
          />

          <ContextDrawer
            chart={activePatient}
            extraDocuments={extraDocuments}
            activeTab={drawerTab}
            onTabChange={setDrawerTab}
            selectedEvidence={selectedEvidence}
            onSelectEvidence={setSelectedEvidence}
            highlightedEventIds={highlightedEventIds}
            onHighlightEvents={handleHighlightEvents}
            llmStatus={llmStatus}
            searchInputRef={searchInputRef}
          />
        </div>
      </main>

      <IngestNoteModal
        open={ingestOpen}
        chart={activePatient}
        llmStatus={llmStatus}
        onClose={() => setIngestOpen(false)}
        onIngested={handleIngested}
      />

      <VaArchitectureModal
        open={archOpen}
        llmStatus={llmStatus}
        onClose={() => setArchOpen(false)}
      />
    </div>
  );
}
