"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Search,
} from "lucide-react";
import type { PatientChart } from "@/types/oncology";

type PatientSwitcherProps = {
  patients: PatientChart[];
  activePatient: PatientChart;
  onSelectPatient: (patient: PatientChart) => void;
};

export function PatientSwitcher({
  patients,
  activePatient,
  onSelectPatient,
}: PatientSwitcherProps) {
  const [open, setOpen] = useState(false);
  const [filterText, setFilterText] = useState("");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const searchRef = useRef<HTMLInputElement | null>(null);

  const activeIndex = Math.max(
    0,
    patients.findIndex((p) => p.snapshot.id === activePatient.snapshot.id),
  );

  const filteredPatients = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter((p) => {
      const s = p.snapshot;
      const haystack = [
        s.name,
        s.mrnLast4,
        s.cancerType,
        s.shortCancerLabel,
        s.currentLine,
        s.vaSite,
        ...s.biomarkers.map((b) => `${b.name} ${b.result}`),
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [patients, filterText]);

  useEffect(() => {
    if (!open) return;
    requestAnimationFrame(() => searchRef.current?.focus());

    const onMouseDown = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onMouseDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const handleStep = (delta: number) => {
    if (patients.length === 0) return;
    const nextIdx = (activeIndex + delta + patients.length) % patients.length;
    onSelectPatient(patients[nextIdx]);
  };

  const handleChoose = (patient: PatientChart) => {
    onSelectPatient(patient);
    setOpen(false);
    setFilterText("");
  };

  return (
    <div ref={containerRef} className="relative flex items-center gap-1">
      <div className="flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label="Previous patient"
          title="Previous patient"
          className="rounded-md p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900 cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={() => {
            setOpen((prev) => !prev);
            if (!open) setFilterText("");
          }}
          aria-haspopup="listbox"
          aria-expanded={open}
          className="flex items-center gap-2 rounded-md bg-white px-2.5 py-1 text-left text-xs shadow-xs ring-1 ring-slate-200 transition hover:bg-slate-50 cursor-pointer"
        >
          <span className="font-semibold text-slate-900">
            {activePatient.snapshot.name}
          </span>
          <span className="hidden text-[11px] text-slate-500 sm:inline">
            {activePatient.snapshot.shortCancerLabel}
          </span>
          <span className="rounded bg-slate-100 px-1.5 py-px font-mono text-[10px] font-semibold text-slate-600">
            {activeIndex + 1} / {patients.length}
          </span>
          <ChevronDown
            className={`h-3.5 w-3.5 text-slate-400 transition ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label="Next patient"
          title="Next patient"
          className="rounded-md p-1.5 text-slate-600 transition hover:bg-white hover:text-slate-900 cursor-pointer"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {open && (
        <div
          role="listbox"
          aria-label="Clinic patient panel"
          className="absolute left-0 top-full z-40 mt-2 w-[340px] overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl sm:w-[410px]"
        >
          <div className="border-b border-slate-100 bg-slate-50 p-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                ref={searchRef}
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder={`Filter ${patients.length} patients by name, cancer, or biomarker…`}
                className="w-full rounded-lg border border-slate-300 bg-white py-1.5 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </div>

          <div className="max-h-[60vh] divide-y divide-slate-100 overflow-y-auto">
            {filteredPatients.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                No patients match “{filterText}”.
              </div>
            ) : (
              filteredPatients.map((patient) => {
                const s = patient.snapshot;
                const isActive = s.id === activePatient.snapshot.id;
                const criticalCount = s.safetyFlags.filter(
                  (f) => f.severity === "critical",
                ).length;

                return (
                  <button
                    key={s.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    onClick={() => handleChoose(patient)}
                    className={`flex w-full items-start justify-between gap-2 px-3.5 py-2.5 text-left transition cursor-pointer ${
                      isActive ? "bg-sky-50/70" : "hover:bg-slate-50"
                    }`}
                  >
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-semibold text-slate-900">
                          {s.name}
                        </span>
                        <span className="text-[11px] text-slate-500">
                          {s.age}
                          {s.sex}
                        </span>
                        <span className="rounded bg-slate-100 px-1.5 py-px text-[10px] font-medium text-slate-700">
                          {s.shortCancerLabel}
                        </span>
                        {criticalCount > 0 && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-rose-50 px-1.5 py-px text-[10px] font-semibold text-rose-700 ring-1 ring-inset ring-rose-200">
                            <AlertTriangle className="h-2.5 w-2.5" />
                            {criticalCount}
                          </span>
                        )}
                      </div>
                      <div className="truncate text-[11px] text-slate-500">
                        {s.currentLine}
                      </div>
                    </div>
                    {isActive && (
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                    )}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
