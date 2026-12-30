"use client";

import { useMemo, useState } from "react";
import { Activity, ShieldCheck, Sparkles, WifiOff } from "lucide-react";
import type { PatientChart } from "@/types/oncology";
import type { LlmRuntimeStatus } from "@/lib/llm-config";
import type {
  EvidenceSelection,
  OriginFilter,
  ZoomPreset,
} from "@/lib/timeline";
import { ContextDrawer } from "@/components/ContextDrawer";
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
  const [drawerTab, setDrawerTab] = useState<"ask" | "proof">("ask");
  const [highlightedEventIds, setHighlightedEventIds] = useState<Set<string>>(
    () => new Set(),
  );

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

  const handleSelectPatient = (patient: PatientChart) => {
    setSelectedPatientId(patient.snapshot.id);
    setSelectedLabId(getPrimaryLabId(patient));
    setSelectedEvidence(null);
    setHighlightedEventIds(new Set());
    setDrawerTab("ask");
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

  const isLive = llmStatus.mode === "live";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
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
            activeTab={drawerTab}
            onTabChange={setDrawerTab}
            selectedEvidence={selectedEvidence}
            onSelectEvidence={setSelectedEvidence}
            highlightedEventIds={highlightedEventIds}
            onHighlightEvents={handleHighlightEvents}
            llmStatus={llmStatus}
          />
        </div>
      </main>
    </div>
  );
}
