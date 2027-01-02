"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  Check,
  ClipboardCopy,
  FileText,
  FlaskConical,
  Hospital,
  Pill,
} from "lucide-react";
import type { PatientChart, SourceDocument } from "@/types/oncology";
import {
  computeLabSummaryStats,
  formatCprsSummary,
} from "@/lib/cprs-summary";
import { formatShortDate, type EvidenceSelection } from "@/lib/timeline";

type ClinicalSummaryPanelProps = {
  chart: PatientChart;
  selectedEvidenceKey?: string;
  onSelectEvidence: (selection: EvidenceSelection) => void;
  onSelectLab: (labId: string) => void;
  onOpenDocument: (doc: SourceDocument) => void;
};

type SummaryTab = "treatments" | "labs" | "notes";
type DocOriginFilter = "all" | "COMMUNITY_CARE" | "VA_CPRS";

function statusPillClass(status: string) {
  switch (status) {
    case "active":
      return "bg-sky-50 text-sky-800 border-sky-200";
    case "discontinued":
      return "bg-rose-50 text-rose-800 border-rose-200";
    case "held":
      return "bg-amber-50 text-amber-800 border-amber-200";
    default:
      return "bg-slate-100 text-slate-700 border-slate-200";
  }
}

function labFlagClass(flag?: string) {
  if (flag === "CRITICAL") {
    return "border-rose-200 bg-rose-50 text-rose-900";
  }
  if (flag === "H" || flag === "L") {
    return "border-amber-200 bg-amber-50 text-amber-900";
  }
  return "border-emerald-200 bg-emerald-50 text-emerald-900";
}

export function ClinicalSummaryPanel({
  chart,
  selectedEvidenceKey,
  onSelectEvidence,
  onSelectLab,
  onOpenDocument,
}: ClinicalSummaryPanelProps) {
  const [activeTab, setActiveTab] = useState<SummaryTab>("treatments");
  const [docFilter, setDocFilter] = useState<DocOriginFilter>("all");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
    setDocFilter("all");
  }, [chart.snapshot.id]);

  const docCounts = useMemo(() => {
    const commCare = chart.documents.filter(
      (d) => d.origin === "COMMUNITY_CARE",
    ).length;
    const va = chart.documents.length - commCare;
    return { all: chart.documents.length, commCare, va };
  }, [chart.documents]);

  const sortedDocs = useMemo(() => {
    const filtered =
      docFilter === "all"
        ? chart.documents
        : chart.documents.filter((d) => d.origin === docFilter);
    return [...filtered].sort((a, b) => b.date.localeCompare(a.date));
  }, [chart.documents, docFilter]);

  const handleCopyCprs = async () => {
    const summary = formatCprsSummary(chart);
    try {
      await navigator.clipboard.writeText(summary);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = summary;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      aria-label="Clinical Summary Panel"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
    >
      {/* Header: 3 tabs + Copy CPRS button */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-3 py-2">
        <div
          role="tablist"
          aria-label="Clinical summary tabs"
          className="flex flex-wrap items-center gap-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "treatments"}
            onClick={() => setActiveTab("treatments")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeTab === "treatments"
                ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
                : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
            }`}
          >
            <Pill className="h-3.5 w-3.5 text-sky-600" />
            Treatment History
            <span className="rounded-full bg-slate-100 px-1.5 py-px text-[10px] font-semibold text-slate-600">
              {chart.treatments.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "labs"}
            onClick={() => setActiveTab("labs")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeTab === "labs"
                ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
                : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
            }`}
          >
            <FlaskConical className="h-3.5 w-3.5 text-emerald-600" />
            Key Labs
            <span className="rounded-full bg-slate-100 px-1.5 py-px text-[10px] font-semibold text-slate-600">
              {chart.labSeries.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === "notes"}
            onClick={() => setActiveTab("notes")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition cursor-pointer ${
              activeTab === "notes"
                ? "bg-white text-slate-900 shadow-xs ring-1 ring-slate-200"
                : "text-slate-600 hover:bg-white/60 hover:text-slate-900"
            }`}
          >
            <FileText className="h-3.5 w-3.5 text-violet-600" />
            Chart Notes
            <span className="rounded-full bg-slate-100 px-1.5 py-px text-[10px] font-semibold text-slate-600">
              {chart.documents.length}
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={handleCopyCprs}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
            copied
              ? "border-emerald-300 bg-emerald-50 text-emerald-800"
              : "border-slate-200 bg-white text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-900"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-emerald-600" />
              Copied for CPRS
            </>
          ) : (
            <>
              <ClipboardCopy className="h-3.5 w-3.5" />
              Copy CPRS Summary
            </>
          )}
        </button>
      </div>

      {/* TAB 1: TREATMENT HISTORY TABLE */}
      {activeTab === "treatments" && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/40 text-[10.5px] font-semibold uppercase tracking-wide text-slate-500">
                <th className="px-4 py-2">Regimen &amp; Origin</th>
                <th className="px-3 py-2">Dates</th>
                <th className="px-3 py-2">Status / Cycles</th>
                <th className="px-4 py-2">Dose Mods &amp; Stop Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {chart.treatments.map((tx) => {
                const key = `tx:${tx.id}`;
                const selected = selectedEvidenceKey === key;
                return (
                  <tr
                    key={tx.id}
                    onClick={() =>
                      onSelectEvidence({
                        key,
                        title: tx.regimenName,
                        subtitle: `${formatShortDate(tx.startDate)} – ${
                          tx.endDate ? formatShortDate(tx.endDate) : "Ongoing"
                        }${tx.stopReason ? ` · Stop: ${tx.stopReason}` : ""}`,
                        evidence: tx.evidence,
                      })
                    }
                    className={`transition cursor-pointer ${
                      selected ? "bg-sky-50/70" : "hover:bg-slate-50"
                    }`}
                  >
                    <td className="px-4 py-2.5 align-top">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-semibold text-slate-900">
                          {tx.regimenName}
                        </span>
                        {tx.origin === "COMMUNITY_CARE" ? (
                          <span className="inline-flex items-center gap-0.5 rounded bg-violet-100 px-1.5 py-px text-[9.5px] font-semibold text-violet-800">
                            <Building2 className="h-2.5 w-2.5" />
                            CommCare
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-0.5 rounded bg-sky-50 px-1.5 py-px text-[9.5px] font-medium text-sky-800">
                            <Hospital className="h-2.5 w-2.5" />
                            VA
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-3 py-2.5 align-top text-[11px] tabular-nums text-slate-600">
                      {formatShortDate(tx.startDate)}
                      <div className="text-slate-400">
                        → {tx.endDate ? formatShortDate(tx.endDate) : "Ongoing"}
                      </div>
                    </td>
                    <td className="px-3 py-2.5 align-top">
                      <span
                        className={`inline-flex rounded-full border px-2 py-0.5 text-[10.5px] font-semibold capitalize ${statusPillClass(
                          tx.status,
                        )}`}
                      >
                        {tx.status}
                      </span>
                      {tx.cyclesOrFractions && (
                        <div className="mt-0.5 text-[11px] text-slate-500">
                          {tx.cyclesOrFractions}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-2.5 align-top">
                      <div className="space-y-1">
                        {tx.stopReason && (
                          <div className="text-[11px] font-medium text-rose-800">
                            Stop: {tx.stopReason}
                          </div>
                        )}
                        {tx.doseModifications.map((mod) => (
                          <button
                            key={mod.id}
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectEvidence({
                                key: `mod:${mod.id}`,
                                title: `Dose Mod: ${mod.change}`,
                                subtitle: `${formatShortDate(mod.date)} · ${mod.reason}`,
                                evidence: mod.evidence,
                              });
                            }}
                            className="inline-flex items-center gap-1 rounded border border-amber-300 bg-amber-50 px-2 py-0.5 text-left text-[10.5px] font-medium text-amber-950 transition hover:bg-amber-100 cursor-pointer"
                          >
                            <span className="h-1.5 w-1.5 rotate-45 bg-amber-500" />
                            {mod.change}
                          </button>
                        ))}
                        {!tx.stopReason && tx.doseModifications.length === 0 && (
                          <span className="text-[11px] text-slate-400">—</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* TAB 2: KEY LABS & ORGAN FUNCTION */}
      {activeTab === "labs" && (
        <div className="grid grid-cols-1 gap-3 p-4 sm:grid-cols-3">
          {chart.labSeries.map((series) => {
            const stats = computeLabSummaryStats(series);
            const extremeLabel =
              series.referenceLow !== undefined ? "Nadir" : "Peak";
            const extremePoint =
              series.referenceLow !== undefined
                ? stats.minPoint
                : stats.maxPoint;

            const statItems = [
              { label: "Baseline", point: stats.baseline },
              { label: extremeLabel, point: extremePoint },
              { label: "Latest", point: stats.latest },
            ];

            return (
              <div
                key={series.id}
                className="rounded-lg border border-slate-200 bg-slate-50/50 p-3"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onSelectLab(series.id)}
                    className="text-xs font-semibold text-slate-900 hover:text-sky-700 cursor-pointer"
                    title="Plot this lab in Swimlane 2"
                  >
                    {series.metric}
                    {series.isPrimaryMarker && (
                      <span className="ml-1 text-[10px] text-amber-500">★</span>
                    )}
                  </button>
                  <span className="text-[10.5px] text-slate-500">
                    {series.unit}
                    {series.referenceHigh !== undefined
                      ? ` · ≤${series.referenceHigh}`
                      : series.referenceLow !== undefined
                        ? ` · ≥${series.referenceLow}`
                        : ""}
                  </span>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  {statItems.map(({ label, point }) => {
                    if (!point) return null;
                    const key = `lab:${point.id}`;
                    const selected = selectedEvidenceKey === key;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => {
                          onSelectLab(series.id);
                          onSelectEvidence({
                            key,
                            title: `${series.metric}: ${point.value} ${series.unit}`,
                            subtitle: `${formatShortDate(point.date)}${
                              point.note ? ` · ${point.note}` : ""
                            }`,
                            evidence: point.evidence,
                          });
                        }}
                        title={`${label} on ${formatShortDate(point.date)} — click to view proof & plot`}
                        className={`rounded-md border px-2 py-1.5 text-left transition cursor-pointer hover:brightness-95 ${labFlagClass(
                          point.flag,
                        )} ${selected ? "ring-2 ring-sky-500" : ""}`}
                      >
                        <div className="text-[9.5px] font-semibold uppercase tracking-wide opacity-75">
                          {label}
                        </div>
                        <div className="text-xs font-bold tabular-nums">
                          {point.value}
                        </div>
                        <div className="text-[9.5px] opacity-70">
                          {point.date.slice(2, 7)}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: CHART NOTES FEED */}
      {activeTab === "notes" && (
        <div>
          <div className="flex flex-wrap items-center gap-1.5 border-b border-slate-100 bg-slate-50/40 px-4 py-2">
            {(
              [
                { id: "all", label: `All (${docCounts.all})` },
                {
                  id: "COMMUNITY_CARE",
                  label: `Community Care (${docCounts.commCare})`,
                },
                { id: "VA_CPRS", label: `VA CPRS (${docCounts.va})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setDocFilter(f.id)}
                className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition cursor-pointer ${
                  docFilter === f.id
                    ? f.id === "COMMUNITY_CARE"
                      ? "border-violet-300 bg-violet-100 text-violet-900"
                      : "border-slate-900 bg-slate-900 text-white"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-100"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="max-h-[260px] divide-y divide-slate-100 overflow-y-auto">
            {sortedDocs.map((doc) => (
              <button
                key={doc.id}
                type="button"
                onClick={() => onOpenDocument(doc)}
                className="flex w-full items-start justify-between gap-3 px-4 py-2.5 text-left transition hover:bg-slate-50 cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="truncate text-xs font-semibold text-slate-900">
                      {doc.title}
                    </span>
                    {doc.origin === "COMMUNITY_CARE" ? (
                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-violet-100 px-1.5 py-px text-[9.5px] font-semibold text-violet-800">
                        <Building2 className="h-2.5 w-2.5" />
                        CommCare
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-sky-50 px-1.5 py-px text-[9.5px] font-medium text-sky-800">
                        <Hospital className="h-2.5 w-2.5" />
                        VA
                      </span>
                    )}
                  </div>
                  <div className="mt-0.5 text-[11px] text-slate-500">
                    {doc.author} · {doc.facility}
                  </div>
                </div>
                <span className="shrink-0 whitespace-nowrap text-[11px] font-medium tabular-nums text-slate-500">
                  {formatShortDate(doc.date)}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
