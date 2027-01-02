"use client";

import type {
  ClinicalEvent,
  DiseaseEvent,
  TreatmentEvent,
} from "@/types/oncology";
import type { PatientChart } from "@/types/oncology";
import {
  assignCollisionRows,
  computeTimelineWindow,
  dateToPercent,
  filterChartByOrigin,
  formatShortDate,
  generateAxisTicks,
  getBarGeometry,
  type EvidenceSelection,
  type OriginFilter,
  type ZoomPreset,
} from "@/lib/timeline";

type VisualTimelineProps = {
  chart: PatientChart;
  zoom: ZoomPreset;
  originFilter: OriginFilter;
  selectedLabId: string;
  selectedEvidenceKey?: string;
  highlightedEventIds?: Set<string>;
  onClearHighlights?: () => void;
  onSelectEvidence: (selection: EvidenceSelection) => void;
};

function treatmentBarStyle(
  tx: TreatmentEvent,
  selected: boolean,
  highlighted: boolean,
) {
  const ring = selected
    ? "ring-2 ring-sky-500 ring-offset-1 z-20"
    : highlighted
      ? "ring-2 ring-amber-400 ring-offset-1 shadow-md z-20"
      : "hover:brightness-95";
  if (tx.category === "radiation") {
    return `${ring} bg-violet-600 text-white border border-violet-700`;
  }
  if (tx.status === "active") {
    return `${ring} bg-sky-600 text-white border border-sky-700`;
  }
  if (tx.status === "discontinued") {
    return `${ring} bg-rose-50 text-rose-950 border border-rose-300`;
  }
  return `${ring} bg-slate-600 text-white border border-slate-700`;
}

function diseaseShortTag(response: DiseaseEvent["response"]) {
  switch (response) {
    case "response":
      return "PR";
    case "stable":
      return "SD";
    case "progression":
      return "Prog";
    case "mixed":
      return "Mix";
    case "baseline":
      return "Base";
  }
}

function diseasePillStyle(
  ev: DiseaseEvent,
  selected: boolean,
  highlighted: boolean,
) {
  const ring = selected
    ? "ring-2 ring-sky-500 ring-offset-1 z-20"
    : highlighted
      ? "ring-2 ring-amber-400 ring-offset-1 shadow-md z-20"
      : "hover:brightness-95";
  const base =
    ev.response === "response"
      ? "bg-emerald-50 text-emerald-900 border-emerald-300"
      : ev.response === "progression"
        ? "bg-rose-50 text-rose-900 border-rose-300"
        : ev.response === "stable"
          ? "bg-sky-50 text-sky-900 border-sky-300"
          : ev.response === "mixed"
            ? "bg-amber-50 text-amber-900 border-amber-300"
            : "bg-slate-100 text-slate-800 border-slate-300";
  return `${base} ${ring}`;
}

function clinicalPillStyle(
  ev: ClinicalEvent,
  selected: boolean,
  highlighted: boolean,
) {
  const ring = selected
    ? "ring-2 ring-sky-500 ring-offset-1 z-20"
    : highlighted
      ? "ring-2 ring-amber-400 ring-offset-1 shadow-md z-20"
      : "hover:brightness-95";
  const severe =
    (ev.ctcaeGrade !== undefined && ev.ctcaeGrade >= 3) ||
    ev.type === "hospitalization" ||
    ev.type === "er_visit";
  if (severe) {
    return `bg-rose-600 text-white border-rose-700 ${ring}`;
  }
  if (ev.ctcaeGrade === 2) {
    return `bg-amber-100 text-amber-950 border-amber-300 ${ring}`;
  }
  return `bg-slate-100 text-slate-800 border-slate-300 ${ring}`;
}

function horizontalAnchorClass(pct: number): string {
  if (pct < 12) return "translate-x-0";
  if (pct > 88) return "-translate-x-full";
  return "-translate-x-1/2";
}

function GridLines({
  ticks,
}: {
  ticks: Array<{ ms: number; label: string; pct: number }>;
}) {
  return (
    <div className="pointer-events-none absolute inset-0">
      {ticks.map((tick) => (
        <div
          key={tick.ms}
          style={{ left: `${tick.pct}%` }}
          className="absolute inset-y-0 w-px bg-slate-100"
        />
      ))}
    </div>
  );
}

export function VisualTimeline({
  chart,
  zoom,
  originFilter,
  selectedLabId,
  selectedEvidenceKey,
  highlightedEventIds,
  onClearHighlights,
  onSelectEvidence,
}: VisualTimelineProps) {
  const window = computeTimelineWindow(chart.timelineRange, zoom);
  const filtered = filterChartByOrigin(chart, originFilter);
  const ticks = generateAxisTicks(window);

  // Swimlane 1: visible treatment bars
  const visibleTreatments = filtered.treatments
    .map((tx) => ({ tx, geom: getBarGeometry(tx.startDate, tx.endDate, window) }))
    .filter((entry) => entry.geom.visible);

  // Swimlane 2: active lab series scaled strictly inside the current window
  const activeLab =
    filtered.labSeries.find((s) => s.id === selectedLabId) ??
    filtered.labSeries[0];

  const labPointsInWindow = (activeLab?.points ?? [])
    .map((pt) => ({ pt, pct: dateToPercent(pt.date, window) }))
    .filter((entry) => entry.pct >= 0 && entry.pct <= 100);

  const refValue = activeLab?.referenceHigh ?? activeLab?.referenceLow;
  const allValues = labPointsInWindow.map((entry) => entry.pt.value);
  if (refValue !== undefined) allValues.push(refValue);

  const rawMin = allValues.length > 0 ? Math.min(...allValues) : 0;
  const rawMax = allValues.length > 0 ? Math.max(...allValues) : 10;
  const valuePadding = Math.max((rawMax - rawMin) * 0.18, 0.5);
  const yMin = Math.max(0, rawMin - valuePadding * 0.6);
  const yMax = rawMax + valuePadding;
  const ySpan = yMax - yMin || 1;
  const valueToYPct = (val: number) =>
    10 + (1 - (val - yMin) / ySpan) * 78; // stays comfortably inside 10%..88%

  const polylinePoints = labPointsInWindow
    .map(
      (entry) =>
        `${(entry.pct * 10).toFixed(1)},${(valueToYPct(entry.pt.value) * 1.2).toFixed(1)}`,
    )
    .join(" ");

  const refYPct = refValue !== undefined ? valueToYPct(refValue) : null;

  // Swimlane 3 & 4: wider collision spacing so pills never overlap
  const diseaseRows = assignCollisionRows(filtered.diseaseEvents, window, 23);
  const diseaseRowCount =
    diseaseRows.length > 0 ? Math.max(...diseaseRows.map((r) => r.row)) + 1 : 1;

  const clinicalRows = assignCollisionRows(filtered.clinicalEvents, window, 20);
  const clinicalRowCount =
    clinicalRows.length > 0
      ? Math.max(...clinicalRows.map((r) => r.row)) + 1
      : 1;

  // Smart alternating above/below placement for close lab values
  const labLabelPlacement = (() => {
    const belowFlags: boolean[] = [];
    for (let i = 0; i < labPointsInWindow.length; i++) {
      const curr = labPointsInWindow[i];
      const yPct = valueToYPct(curr.pt.value);
      let below = yPct < 26;
      if (i > 0) {
        const prev = labPointsInWindow[i - 1];
        if (Math.abs(curr.pct - prev.pct) < 8 && belowFlags[i - 1] === below) {
          below = !below;
        }
      }
      belowFlags.push(below);
    }
    return belowFlags;
  })();

  return (
    <section
      aria-label="Synchronized Oncology Timeline"
      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50/70 px-4 py-2.5">
        <div className="text-xs font-semibold text-slate-800">
          Synchronized Clinical Timeline
          <span className="ml-2 font-normal text-slate-500">
            {formatShortDate(window.startIso)} – {formatShortDate(window.endIso)}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {highlightedEventIds && highlightedEventIds.size > 0 && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-900">
              Highlighting {highlightedEventIds.size} linked{" "}
              {highlightedEventIds.size === 1 ? "item" : "items"}
              {onClearHighlights && (
                <button
                  type="button"
                  onClick={onClearHighlights}
                  className="ml-0.5 font-semibold underline decoration-amber-400 hover:text-amber-950 cursor-pointer"
                >
                  Clear
                </button>
              )}
            </span>
          )}
          <div className="text-[11px] text-slate-500">
            Click any bar, dot, diamond, scan, or toxicity to inspect proof →
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[680px]">
          {/* SWIMLANE 1: TREATMENTS */}
          <div className="flex border-b border-slate-200">
            <div className="flex w-36 shrink-0 flex-col justify-center border-r border-slate-200 bg-slate-50/60 px-3 py-3">
              <span className="text-xs font-semibold text-slate-800">
                1. Treatments
              </span>
              <span className="text-[11px] text-slate-500">
                Systemic &amp; RT
              </span>
            </div>
            <div className="relative flex-1 px-0 py-3">
              <GridLines ticks={ticks} />
              {visibleTreatments.length === 0 ? (
                <div className="relative flex h-12 items-center justify-center text-xs text-slate-400">
                  No treatments match the current zoom/source filter.
                </div>
              ) : (
                <div className="relative space-y-3 pb-1.5">
                  {visibleTreatments.map(({ tx, geom }) => {
                    const key = `tx:${tx.id}`;
                    const selected = selectedEvidenceKey === key;
                    const highlighted = Boolean(highlightedEventIds?.has(tx.id));
                    const isShortBar = geom.widthPct < 14;
                    const markerWidth = Math.max(geom.widthPct, 1.6);
                    const placeLabelLeft = geom.leftPct > 72;

                    return (
                      <div key={tx.id} className="relative h-8 w-full">
                        <button
                          type="button"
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
                          style={{
                            left: `${geom.leftPct}%`,
                            width: `${isShortBar ? markerWidth : geom.widthPct}%`,
                          }}
                          title={`${tx.regimenName}${
                            tx.cyclesOrFractions ? ` (${tx.cyclesOrFractions})` : ""
                          }${tx.stopReason ? ` — Stopped: ${tx.stopReason}` : ""} · Click for proof`}
                          className={`absolute inset-y-0 flex items-center gap-1.5 overflow-hidden rounded-md px-2 text-left text-[11px] font-semibold transition cursor-pointer ${treatmentBarStyle(
                            tx,
                            selected,
                            highlighted,
                          )} ${geom.clippedLeft ? "rounded-l-none border-l-0" : ""} ${
                            geom.clippedRight ? "rounded-r-none" : ""
                          }`}
                        >
                          {!isShortBar && (
                            <>
                              <span className="truncate">{tx.shortLabel}</span>
                              {tx.origin === "COMMUNITY_CARE" && (
                                <span className="shrink-0 rounded bg-white/90 px-1 py-px text-[9px] font-bold uppercase tracking-tight text-violet-800">
                                  CC
                                </span>
                              )}
                              {tx.cyclesOrFractions && geom.widthPct >= 20 && (
                                <span className="shrink-0 text-[10px] font-normal opacity-85">
                                  ({tx.cyclesOrFractions})
                                </span>
                              )}
                              {tx.endDate === null && (
                                <span className="ml-auto shrink-0 text-[11px]">
                                  →
                                </span>
                              )}
                            </>
                          )}
                        </button>

                        {/* External readable label for single-day surgeries / short radiation bars */}
                        {isShortBar && (
                          <button
                            type="button"
                            onClick={() =>
                              onSelectEvidence({
                                key,
                                title: tx.regimenName,
                                subtitle: `${formatShortDate(tx.startDate)} – ${
                                  tx.endDate ? formatShortDate(tx.endDate) : "Ongoing"
                                }`,
                                evidence: tx.evidence,
                              })
                            }
                            style={
                              placeLabelLeft
                                ? { right: `${100 - geom.leftPct + 0.8}%` }
                                : { left: `${geom.leftPct + markerWidth + 0.8}%` }
                            }
                            title={`${tx.regimenName} · Click for proof`}
                            className={`absolute top-1/2 inline-flex -translate-y-1/2 items-center gap-1 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[11px] font-semibold transition cursor-pointer hover:brightness-95 ${
                              tx.origin === "COMMUNITY_CARE"
                                ? "border-violet-200 bg-violet-50 text-violet-900"
                                : "border-slate-200 bg-slate-50 text-slate-800"
                            } ${selected ? "ring-2 ring-sky-500" : highlighted ? "ring-2 ring-amber-400" : ""}`}
                          >
                            <span>{tx.shortLabel}</span>
                            {tx.origin === "COMMUNITY_CARE" && (
                              <span className="rounded bg-violet-600 px-1 py-px text-[9px] font-bold uppercase text-white">
                                CC
                              </span>
                            )}
                          </button>
                        )}

                        {/* Dose-modification diamond anchored cleanly on the bottom edge */}
                        {tx.doseModifications.map((mod) => {
                          const modPct = dateToPercent(mod.date, window);
                          if (modPct < 0 || modPct > 100) return null;
                          const modKey = `mod:${mod.id}`;
                          const modSelected = selectedEvidenceKey === modKey;
                          return (
                            <button
                              key={mod.id}
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                onSelectEvidence({
                                  key: modKey,
                                  title: `Dose Mod: ${mod.change}`,
                                  subtitle: `${formatShortDate(mod.date)} · ${mod.reason}`,
                                  evidence: mod.evidence,
                                });
                              }}
                              style={{ left: `${modPct}%` }}
                              title={`Dose Mod (${formatShortDate(mod.date)}): ${mod.change} — ${mod.reason}`}
                              aria-label={`Dose modification: ${mod.change}`}
                              className={`absolute -bottom-1.5 z-10 h-3 w-3 -translate-x-1/2 rotate-45 border-2 border-white bg-amber-500 shadow-sm transition cursor-pointer hover:scale-125 ${
                                modSelected ? "ring-2 ring-sky-500 scale-125" : ""
                              }`}
                            />
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* SWIMLANE 2: TUMOR MARKER / KEY LAB */}
          <div className="flex border-b border-slate-200">
            <div className="flex w-36 shrink-0 flex-col justify-center border-r border-slate-200 bg-slate-50/60 px-3 py-3">
              <span className="text-xs font-semibold text-slate-800">
                2. {activeLab?.metric ?? "Labs"}
              </span>
              <span className="text-[11px] text-slate-500">
                {activeLab?.unit ?? ""}
                {activeLab?.referenceHigh !== undefined
                  ? ` · Ref ≤ ${activeLab.referenceHigh}`
                  : activeLab?.referenceLow !== undefined
                    ? ` · Ref ≥ ${activeLab.referenceLow}`
                    : ""}
              </span>
            </div>
            <div className="relative h-36 flex-1">
              <GridLines ticks={ticks} />
              {labPointsInWindow.length === 0 ? (
                <div className="relative flex h-full items-center justify-center text-xs text-slate-400">
                  No {activeLab?.metric ?? "lab"} values in the current zoom/source window.
                </div>
              ) : (
                <div className="relative h-full w-full">
                  {/* Reference line */}
                  {refYPct !== null && (
                    <div
                      style={{ top: `${refYPct}%` }}
                      className="pointer-events-none absolute inset-x-0 border-t border-dashed border-slate-300"
                    >
                      <span className="absolute right-2 -top-4 rounded bg-white/90 px-1 text-[10px] font-medium text-slate-500">
                        {activeLab?.referenceHigh !== undefined
                          ? `ULN ${activeLab.referenceHigh}`
                          : `LLN ${activeLab?.referenceLow}`}
                      </span>
                    </div>
                  )}

                  {/* Connecting polyline (identical 0..1000 horizontal scaling) */}
                  {labPointsInWindow.length > 1 && (
                    <svg
                      viewBox="0 0 1000 120"
                      preserveAspectRatio="none"
                      className="pointer-events-none absolute inset-0 h-full w-full"
                    >
                      <polyline
                        fill="none"
                        stroke="#0284c7"
                        strokeWidth="2.5"
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                        points={polylinePoints}
                      />
                    </svg>
                  )}

                  {/* Interactive points */}
                  {labPointsInWindow.map(({ pt, pct }, idx) => {
                    const yPct = valueToYPct(pt.value);
                    const key = `lab:${pt.id}`;
                    const selected = selectedEvidenceKey === key;
                    const dotColor =
                      pt.flag === "CRITICAL"
                        ? "bg-rose-600 border-white"
                        : pt.flag === "H" || pt.flag === "L"
                          ? "bg-amber-500 border-white"
                          : "bg-emerald-500 border-white";
                    const labelBelow = labLabelPlacement[idx] ?? yPct < 26;

                    return (
                      <div
                        key={pt.id}
                        style={{ left: `${pct}%`, top: `${yPct}%` }}
                        className="absolute z-10"
                      >
                        <button
                          type="button"
                          onClick={() =>
                            onSelectEvidence({
                              key,
                              title: `${activeLab.metric}: ${pt.value} ${activeLab.unit}`,
                              subtitle: `${formatShortDate(pt.date)}${
                                pt.note ? ` · ${pt.note}` : ""
                              }`,
                              evidence: pt.evidence,
                            })
                          }
                          title={`${activeLab.metric}: ${pt.value} ${activeLab.unit} (${formatShortDate(
                            pt.date,
                          )})${pt.note ? ` — ${pt.note}` : ""}`}
                          aria-label={`${activeLab.metric} ${pt.value} ${activeLab.unit} on ${pt.date}`}
                          className={`block h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-sm transition cursor-pointer hover:scale-125 ${dotColor} ${
                            selected ? "ring-2 ring-sky-500 scale-125" : ""
                          }`}
                        />
                        <span
                          className={`pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-white/85 px-1 text-[10px] font-semibold tabular-nums text-slate-700 ${
                            labelBelow ? "top-2.5" : "-top-5"
                          }`}
                        >
                          {pt.value}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* SWIMLANE 3: SCANS & PATHOLOGY */}
          <div className="flex border-b border-slate-200">
            <div className="flex w-36 shrink-0 flex-col justify-center border-r border-slate-200 bg-slate-50/60 px-3 py-3">
              <span className="text-xs font-semibold text-slate-800">
                3. Scans &amp; Path
              </span>
              <span className="text-[11px] text-slate-500">
                Response &amp; NGS
              </span>
            </div>
            <div
              className="relative flex-1 py-2.5"
              style={{ minHeight: `${Math.max(54, diseaseRowCount * 32 + 16)}px` }}
            >
              <GridLines ticks={ticks} />
              {diseaseRows.length === 0 ? (
                <div className="relative flex h-10 items-center justify-center text-xs text-slate-400">
                  No scans or pathology events match the current filter.
                </div>
              ) : (
                diseaseRows.map(({ item: ev, pct, row }) => {
                  const key = `dis:${ev.id}`;
                  const selected = selectedEvidenceKey === key;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() =>
                        onSelectEvidence({
                          key,
                          title: `${ev.modality} (${diseaseShortTag(ev.response)})`,
                          subtitle: `${formatShortDate(ev.date)} · ${ev.oneLineImpression}`,
                          evidence: ev.evidence,
                        })
                      }
                      style={{
                        left: `${pct}%`,
                        top: `${row * 32 + 10}px`,
                      }}
                      title={`${formatShortDate(ev.date)} — ${ev.modality}: ${ev.oneLineImpression}${
                        ev.origin === "COMMUNITY_CARE" ? " [Community Care]" : ""
                      }`}
                      className={`absolute z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-full border px-2 py-0.5 text-[11px] font-medium shadow-xs transition cursor-pointer ${horizontalAnchorClass(
                        pct,
                      )} ${diseasePillStyle(
                        ev,
                        selected,
                        Boolean(highlightedEventIds?.has(ev.id)),
                      )}`}
                    >
                      {ev.origin === "COMMUNITY_CARE" && (
                        <span
                          className="h-2 w-2 rounded-full bg-violet-600"
                          title="Outside Community Care"
                        />
                      )}
                      <span className="font-semibold">{ev.modality}</span>
                      <span className="opacity-80">
                        {diseaseShortTag(ev.response)}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* SWIMLANE 4: TOXICITIES & ADMISSIONS */}
          <div className="flex border-b border-slate-200">
            <div className="flex w-36 shrink-0 flex-col justify-center border-r border-slate-200 bg-slate-50/60 px-3 py-3">
              <span className="text-xs font-semibold text-slate-800">
                4. Toxicities
              </span>
              <span className="text-[11px] text-slate-500">
                AEs, ED &amp; Admits
              </span>
            </div>
            <div
              className="relative flex-1 py-2.5"
              style={{ minHeight: `${Math.max(54, clinicalRowCount * 32 + 16)}px` }}
            >
              <GridLines ticks={ticks} />
              {clinicalRows.length === 0 ? (
                <div className="relative flex h-10 items-center justify-center text-xs text-slate-400">
                  No toxicities or admissions match the current filter.
                </div>
              ) : (
                clinicalRows.map(({ item: ev, pct, row }) => {
                  const key = `clin:${ev.id}`;
                  const selected = selectedEvidenceKey === key;
                  return (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() =>
                        onSelectEvidence({
                          key,
                          title: ev.label,
                          subtitle: `${formatShortDate(ev.date)} · ${ev.intervention}`,
                          evidence: ev.evidence,
                        })
                      }
                      style={{
                        left: `${pct}%`,
                        top: `${row * 32 + 10}px`,
                      }}
                      title={`${formatShortDate(ev.date)} — ${ev.label}: ${ev.intervention}`}
                      className={`absolute z-10 inline-flex items-center gap-1 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] font-semibold shadow-xs transition cursor-pointer ${horizontalAnchorClass(
                        pct,
                      )} ${clinicalPillStyle(
                        ev,
                        selected,
                        Boolean(highlightedEventIds?.has(ev.id)),
                      )}`}
                    >
                      {ev.origin === "COMMUNITY_CARE" && (
                        <span className="h-2 w-2 rounded-full bg-violet-600" />
                      )}
                      <span>{ev.label}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* SHARED TIME AXIS FOOTER */}
          <div className="flex bg-slate-50/80">
            <div className="w-36 shrink-0 border-r border-slate-200 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
              Time Axis
            </div>
            <div className="relative h-8 flex-1">
              {ticks.map((tick) => (
                <div
                  key={tick.ms}
                  style={{ left: `${tick.pct}%` }}
                  className="absolute top-0 flex flex-col items-center"
                >
                  <div className="h-1.5 w-px bg-slate-300" />
                  <span
                    className={`mt-0.5 whitespace-nowrap text-[10px] font-medium text-slate-500 ${
                      tick.pct < 6
                        ? "translate-x-1"
                        : tick.pct > 94
                          ? "-translate-x-1"
                          : "-translate-x-1/2"
                    }`}
                  >
                    {tick.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Compact legend */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-slate-200 bg-white px-4 py-2 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Response (PR)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-500" />
          Stable (SD)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500" />
          Progression / Gr3+
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="inline-block h-2.5 w-2.5 rotate-45 bg-amber-500" />
          Dose Mod
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="rounded bg-violet-600 px-1 text-[9px] font-bold text-white">
            CC
          </span>
          Outside Community Care
        </span>
      </div>
    </section>
  );
}
