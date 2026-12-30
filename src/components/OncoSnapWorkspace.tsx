"use client";

import { useMemo, useState } from "react";
import {
  Activity,
  Building2,
  FileSearch,
  Hospital,
  ShieldCheck,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import type { PatientChart } from "@/types/oncology";
import type { LlmRuntimeStatus } from "@/lib/llm-config";
import {
  formatShortDate,
  type EvidenceSelection,
  type OriginFilter,
  type ZoomPreset,
} from "@/lib/timeline";
import { SnapshotHeader } from "@/components/SnapshotHeader";
import { TimelineControls } from "@/components/TimelineControls";
import { VisualTimeline } from "@/components/VisualTimeline";

type OncoSnapWorkspaceProps = {
  patients: PatientChart[];
  llmStatus: LlmRuntimeStatus;
};

function getPrimaryLabId(chart: PatientChart): string {
  return (
    chart.labSeries.find((s) => s.isPrimaryMarker)?.id ??
    chart.labSeries[0]?.id ??
    ""
  );
}

export function OncoSnapWorkspace({
  patients,
  llmStatus,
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

  const activePatient =
    patients.find((p) => p.snapshot.id === selectedPatientId) ?? patients[0];

  const counts = useMemo(() => {
    const vaDocs = activePatient.documents.filter(
      (d) => d.origin === "VA_CPRS",
    ).length;
    const ccDocs = activePatient.documents.filter(
      (d) => d.origin === "COMMUNITY_CARE",
    ).length;
    return { va: vaDocs, commCare: ccDocs };
  }, [activePatient]);

  const selectedDoc = useMemo(() => {
    if (!selectedEvidence) return null;
    return (
      activePatient.documents.find(
        (d) => d.id === selectedEvidence.evidence.docId,
      ) ?? null
    );
  }, [activePatient, selectedEvidence]);

  const handleSelectPatient = (patient: PatientChart) => {
    setSelectedPatientId(patient.snapshot.id);
    setSelectedLabId(getPrimaryLabId(patient));
    setSelectedEvidence(null);
  };

  const isLive = llmStatus.mode === "live";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top navigation & patient switcher */}
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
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
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700">
              <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
              Synthetic Demo · No PHI
            </span>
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
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-[1440px] space-y-3 px-4 py-4 sm:px-6">
        {/* Zone A: 10-Second Oncology Snapshot */}
        <SnapshotHeader
          snapshot={activePatient.snapshot}
          selectedEvidenceKey={selectedEvidence?.key}
          onSelectEvidence={setSelectedEvidence}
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

        {/* Zone C + Zone D Preview */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-[minmax(0,1fr)_340px] xl:grid-cols-[minmax(0,1fr)_370px]">
          <VisualTimeline
            chart={activePatient}
            zoom={zoom}
            originFilter={originFilter}
            selectedLabId={selectedLabId}
            selectedEvidenceKey={selectedEvidence?.key}
            onSelectEvidence={setSelectedEvidence}
          />

          {/* Zone D: Chunk 3 Citation Preview (Full CPRS Proof + Ask the Chart in Chunk 4) */}
          <aside
            aria-label="Citation Preview"
            className="flex flex-col rounded-xl border border-slate-200 bg-white shadow-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-200 bg-slate-50/70 px-4 py-2.5">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                <FileSearch className="h-4 w-4 text-sky-700" />
                Source Citation Preview
              </div>
              {selectedEvidence && (
                <button
                  type="button"
                  onClick={() => setSelectedEvidence(null)}
                  aria-label="Clear selected citation"
                  className="rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {selectedEvidence && selectedDoc ? (
              <div className="flex-1 space-y-3 p-4">
                <div>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {selectedEvidence.title}
                  </h3>
                  {selectedEvidence.subtitle && (
                    <p className="mt-0.5 text-xs text-slate-600">
                      {selectedEvidence.subtitle}
                    </p>
                  )}
                </div>

                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-semibold text-slate-800">
                      {selectedDoc.title}
                    </span>
                    {selectedDoc.origin === "COMMUNITY_CARE" ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2 py-0.5 text-[10px] font-semibold text-violet-800">
                        <Building2 className="h-3 w-3" />
                        Community Care
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-semibold text-sky-800">
                        <Hospital className="h-3 w-3" />
                        VA CPRS
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-[11px] text-slate-500">
                    {formatShortDate(selectedDoc.date)} · {selectedDoc.author}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {selectedDoc.facility}
                  </div>
                </div>

                <div>
                  <div className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                    Verbatim Evidence Quote
                  </div>
                  <blockquote className="rounded-lg border border-amber-200 bg-amber-50 p-3 font-mono text-xs leading-relaxed text-slate-900">
                    “{selectedEvidence.evidence.quote}”
                  </blockquote>
                </div>

                <p className="text-[11px] text-slate-500">
                  Full scrollable raw CPRS note highlighting and{" "}
                  <span className="font-semibold text-slate-700">
                    Ask the Chart
                  </span>{" "}
                  Q&amp;A arrive in Chunk 4.
                </p>
              </div>
            ) : (
              <div className="flex flex-1 flex-col items-center justify-center p-6 text-center">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-400">
                  <FileSearch className="h-5 w-5" />
                </div>
                <p className="mt-3 text-sm font-medium text-slate-700">
                  Click any clinical element
                </p>
                <p className="mt-1 max-w-[260px] text-xs leading-relaxed text-slate-500">
                  Select a biomarker, safety flag, treatment bar, dose-mod
                  diamond, lab dot, scan, or toxicity on the timeline to inspect
                  its exact verbatim source quote.
                </p>
                <div className="mt-4 rounded-lg border border-dashed border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-500">
                  Coming next (Chunk 4): full raw note viewer with yellow
                  auto-scroll highlight &amp; offline{" "}
                  <span className="font-semibold text-slate-700">
                    Ask the Chart
                  </span>{" "}
                  search.
                </div>
              </div>
            )}
          </aside>
        </div>
      </main>
    </div>
  );
}
