"use client";

import { Building2, CalendarRange, FlaskConical, Hospital } from "lucide-react";
import type { LabSeries } from "@/types/oncology";
import type { OriginFilter, ZoomPreset } from "@/lib/timeline";

type TimelineControlsProps = {
  zoom: ZoomPreset;
  onZoomChange: (zoom: ZoomPreset) => void;
  originFilter: OriginFilter;
  onOriginFilterChange: (next: OriginFilter) => void;
  labSeries: LabSeries[];
  selectedLabId: string;
  onSelectLab: (labId: string) => void;
  counts: { va: number; commCare: number };
};

const ZOOM_OPTIONS: Array<{ value: ZoomPreset; label: string }> = [
  { value: "6M", label: "6M" },
  { value: "1Y", label: "1Y" },
  { value: "3Y", label: "3Y" },
  { value: "ALL", label: "All" },
];

export function TimelineControls({
  zoom,
  onZoomChange,
  originFilter,
  onOriginFilterChange,
  labSeries,
  selectedLabId,
  onSelectLab,
  counts,
}: TimelineControlsProps) {
  return (
    <section
      aria-label="Timeline Controls"
      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 shadow-xs"
    >
      {/* Zoom presets */}
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          <CalendarRange className="h-3.5 w-3.5" />
          Zoom
        </span>
        <div
          role="group"
          aria-label="Timeline zoom presets"
          className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5"
        >
          {ZOOM_OPTIONS.map((opt) => {
            const active = zoom === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => onZoomChange(opt.value)}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? "bg-slate-900 text-white shadow-xs"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Origin toggles */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Source
        </span>
        <button
          type="button"
          onClick={() =>
            onOriginFilterChange({
              ...originFilter,
              vaCprs: !originFilter.vaCprs,
            })
          }
          aria-pressed={originFilter.vaCprs}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            originFilter.vaCprs
              ? "border-sky-300 bg-sky-50 text-sky-900"
              : "border-slate-200 bg-white text-slate-400 line-through"
          }`}
        >
          <Hospital className="h-3.5 w-3.5" />
          VA CPRS
          <span className="rounded-full bg-white/80 px-1.5 text-[10px] font-semibold tabular-nums text-slate-700">
            {counts.va}
          </span>
        </button>

        <button
          type="button"
          onClick={() =>
            onOriginFilterChange({
              ...originFilter,
              communityCare: !originFilter.communityCare,
            })
          }
          aria-pressed={originFilter.communityCare}
          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium transition cursor-pointer ${
            originFilter.communityCare
              ? "border-violet-300 bg-violet-50 text-violet-900"
              : "border-slate-200 bg-white text-slate-400 line-through"
          }`}
        >
          <Building2 className="h-3.5 w-3.5" />
          Community Care
          <span className="rounded-full bg-white/80 px-1.5 text-[10px] font-semibold tabular-nums text-violet-800">
            {counts.commCare}
          </span>
        </button>
      </div>

      {/* Lab metric selector */}
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          <FlaskConical className="h-3.5 w-3.5" />
          Lab
        </span>
        {labSeries.map((series) => {
          const active = series.id === selectedLabId;
          return (
            <button
              key={series.id}
              type="button"
              onClick={() => onSelectLab(series.id)}
              className={`rounded-full border px-2.5 py-1 text-xs font-medium transition cursor-pointer ${
                active
                  ? "border-sky-600 bg-sky-600 text-white shadow-xs"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {series.metric}
              {series.isPrimaryMarker && (
                <span
                  className={`ml-1 text-[10px] ${
                    active ? "text-sky-100" : "text-slate-400"
                  }`}
                >
                  ★
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
}
