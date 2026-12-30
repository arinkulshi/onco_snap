"use client";

import { AlertTriangle, Dna, Info, ShieldAlert } from "lucide-react";
import type { Biomarker, PatientSnapshot, SafetyFlag } from "@/types/oncology";
import { formatShortDate, type EvidenceSelection } from "@/lib/timeline";

type SnapshotHeaderProps = {
  snapshot: PatientSnapshot;
  selectedEvidenceKey?: string;
  highlightedEventIds?: Set<string>;
  onSelectEvidence: (selection: EvidenceSelection) => void;
};

function biomarkerClasses(
  status: Biomarker["status"],
  selected: boolean,
  highlighted: boolean,
) {
  const base =
    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition cursor-pointer";
  const ring = selected
    ? "ring-2 ring-sky-500 ring-offset-1"
    : highlighted
      ? "ring-2 ring-amber-400 ring-offset-1 shadow-sm"
      : "hover:brightness-95";
  if (status === "actionable") {
    return `${base} ${ring} border-emerald-200 bg-emerald-50 text-emerald-900`;
  }
  if (status === "positive") {
    return `${base} ${ring} border-sky-200 bg-sky-50 text-sky-900`;
  }
  return `${base} ${ring} border-slate-200 bg-slate-50 text-slate-700`;
}

function flagClasses(
  severity: SafetyFlag["severity"],
  selected: boolean,
  highlighted: boolean,
) {
  const base =
    "inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition cursor-pointer";
  const ring = selected
    ? "ring-2 ring-sky-500 ring-offset-1"
    : highlighted
      ? "ring-2 ring-amber-400 ring-offset-1 shadow-sm"
      : "hover:brightness-95";
  if (severity === "critical") {
    return `${base} ${ring} border-rose-300 bg-rose-50 text-rose-900`;
  }
  if (severity === "warning") {
    return `${base} ${ring} border-amber-300 bg-amber-50 text-amber-900`;
  }
  return `${base} ${ring} border-violet-200 bg-violet-50 text-violet-900`;
}

export function SnapshotHeader({
  snapshot,
  selectedEvidenceKey,
  highlightedEventIds,
  onSelectEvidence,
}: SnapshotHeaderProps) {
  return (
    <section
      aria-label="10-Second Oncology Snapshot"
      className="rounded-xl border border-slate-200 bg-white px-5 py-4 shadow-xs"
    >
      {/* Row 1: Core identity, diagnosis, stage, ECOG, current line */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-100 pb-3">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-lg font-semibold tracking-tight text-slate-900">
              {snapshot.name}
            </h2>
            <span className="text-sm font-medium text-slate-500">
              {snapshot.age}
              {snapshot.sex}
            </span>
            <span className="rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
              {snapshot.mrnLast4}
            </span>
            <span className="text-xs text-slate-400">·</span>
            <span className="text-xs text-slate-500">{snapshot.vaSite}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-semibold text-slate-800">
              {snapshot.cancerType}
            </span>
            <span className="rounded-full bg-slate-900 px-2 py-0.5 font-semibold text-white">
              {snapshot.stage}
            </span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-slate-700">
              ECOG {snapshot.ecog}
            </span>
            <span className="rounded-full border border-slate-200 bg-slate-50 px-2 py-0.5 font-medium text-slate-600">
              {snapshot.treatmentIntent}
            </span>
            <span className="hidden text-slate-400 sm:inline">·</span>
            <span className="text-slate-500">
              {snapshot.histology} · Dx {formatShortDate(snapshot.dxDate)}
            </span>
          </div>
        </div>

        <div className="rounded-lg border border-sky-200 bg-sky-50 px-3.5 py-2">
          <div className="text-[11px] font-semibold uppercase tracking-wide text-sky-700">
            Current Line of Therapy
          </div>
          <div className="mt-0.5 text-sm font-semibold text-sky-950">
            {snapshot.currentLine}
          </div>
        </div>
      </div>

      {/* Row 2: Biomarkers & Safety Flags */}
      <div className="mt-3 flex flex-col gap-2.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            <Dna className="h-3.5 w-3.5 text-emerald-600" />
            Biomarkers
          </span>
          {snapshot.biomarkers.map((bm) => {
            const key = `bm:${bm.id}`;
            return (
              <button
                key={bm.id}
                type="button"
                onClick={() =>
                  onSelectEvidence({
                    key,
                    title: `${bm.name}: ${bm.result}`,
                    subtitle: `${bm.assay} · ${formatShortDate(bm.date)}`,
                    evidence: bm.evidence,
                  })
                }
                title={`${bm.assay} (${formatShortDate(bm.date)}) — click for source citation`}
                className={biomarkerClasses(
                  bm.status,
                  selectedEvidenceKey === key,
                  Boolean(highlightedEventIds?.has(bm.id)),
                )}
              >
                <span className="font-semibold">{bm.name}:</span>
                <span>{bm.result}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
            <ShieldAlert className="h-3.5 w-3.5 text-rose-600" />
            Flags
          </span>
          {snapshot.safetyFlags.map((flag) => {
            const key = `flag:${flag.id}`;
            const FlagIcon =
              flag.severity === "critical" || flag.severity === "warning"
                ? AlertTriangle
                : Info;
            return (
              <button
                key={flag.id}
                type="button"
                onClick={() =>
                  onSelectEvidence({
                    key,
                    title: flag.label,
                    subtitle: `${flag.detail} (${formatShortDate(flag.date)})`,
                    evidence: flag.evidence,
                  })
                }
                title={`${flag.detail} — click for source citation`}
                className={flagClasses(
                  flag.severity,
                  selectedEvidenceKey === key,
                  Boolean(highlightedEventIds?.has(flag.id)),
                )}
              >
                <FlagIcon className="h-3.5 w-3.5 shrink-0" />
                <span>{flag.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
