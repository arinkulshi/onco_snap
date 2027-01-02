"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  FilePlus2,
  Hospital,
  Loader2,
  Sparkles,
  WifiOff,
  X,
} from "lucide-react";
import type { DataOrigin, PatientChart } from "@/types/oncology";
import type { IngestedExtraction } from "@/lib/llm";
import type { LlmRuntimeStatus } from "@/lib/llm-config";

type SampleNote = {
  id: string;
  chipLabel: string;
  origin: DataOrigin;
  date: string;
  title: string;
  facility: string;
  rawText: string;
};

const SAMPLE_NOTES_BY_PATIENT: Record<string, SampleNote[]> = {
  "robert-vance": [
    {
      id: "rv-sample-brain-mri",
      chipLabel: "Sample: Outside Brain MRI",
      origin: "COMMUNITY_CARE",
      date: "2026-11-28",
      title: "OUTSIDE RECORD: BRAIN MRI WITH CONTRAST",
      facility: "Olympic Diagnostic Imaging (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL RADIOLOGY PDF ***
FACILITY: Olympic Diagnostic Imaging, Bellevue, WA
DATE: 11/28/2026
INDICATION: Intermittent morning headaches over 2 weeks in Stage IV NSCLC veteran.

FINDINGS:
New 1.1 cm right frontal lobe enhancing metastasis with minimal surrounding vasogenic edema. No midline shift or hemorrhage. No leptomeningeal enhancement.

IMPRESSION: Solitary new right frontal brain metastasis (progression). Recommend neurosurgery / radiation oncology referral for stereotactic radiosurgery (SRS).

CONCURRENT LABS (11/28/2026):
- CEA: 19.4 ng/mL (H)
- Creatinine: 1.1 mg/dL`,
    },
    {
      id: "rv-sample-c8-hold",
      chipLabel: "Sample: C8 Neutropenia Hold",
      origin: "VA_CPRS",
      date: "2026-12-08",
      title: "VA ONCOLOGY NOTE — DOCETAXEL C8 HELD",
      facility: "VA Puget Sound HCS — Seattle",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CLINIC NOTE
DATE: 12/08/2026
INTERVAL HISTORY: Veteran returned for Cycle 8 Docetaxel. Afebrile, mild fatigue, ongoing Grade 2 finger/toe neuropathy stable.

LABS (12/08/2026):
- ANC: 0.8 K/uL (CRITICAL) — Grade 3 neutropenia without fever.
- CEA: 18.2 ng/mL (H)
- Creatinine: 1.2 mg/dL

ASSESSMENT & PLAN:
Cycle 8 Docetaxel held today due to Grade 3 neutropenia (ANC 0.8 K/uL). Start filgrastim support x3 days and recheck CBC next week. Planning 3L Sotorasib 960 mg daily (KRAS G12C+) once CNS SRS completed.`,
    },
  ],
  "james-miller": [
    {
      id: "jm-sample-l5-ebrt",
      chipLabel: "Sample: Outside L5 Palliative RT",
      origin: "COMMUNITY_CARE",
      date: "2026-11-24",
      title: "OUTSIDE RECORD: PALLIATIVE L5 RADIATION SUMMARY",
      facility: "Great Lakes Radiation Oncology (Community Care)",
      rawText: `*** VA COMMUNITY CARE — SCANNED EXTERNAL RECORD ***
FACILITY: Great Lakes Radiation Oncology, Ann Arbor, MI
DATE: 11/24/2026

TREATMENT SUMMARY:
Completed single-fraction palliative external beam radiation therapy (EBRT) to the symptomatic L5 vertebral metastasis: 8 Gy in 1 fraction delivered 11/24/2026 without acute toxicity.

CLINICAL OUTCOME:
Low back pain improved from 7/10 to 2/10 within 1 week. Continue systemic olaparib 250 mg BID per VA Oncology.`,
    },
    {
      id: "jm-sample-fu-labs",
      chipLabel: "Sample: Olaparib Follow-Up Labs",
      origin: "VA_CPRS",
      date: "2026-12-06",
      title: "VA ONCOLOGY FOLLOW-UP — OLAPARIB RESPONSE",
      facility: "VA Ann Arbor HCS",
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY FOLLOW-UP
DATE: 12/06/2026
INTERVAL HISTORY: Tolerating Olaparib 250 mg BID + Leuprolide with good energy and no dizziness or bleeding.

LABS (12/06/2026):
- PSA: 1.2 ng/mL (NORMAL) — deepening biochemical response.
- Hemoglobin: 10.8 g/dL (L) — stable recovery post-dose reduction.
- Creatinine: 1.47 mg/dL (H) — stable CKD 3a.

PLAN: Continue Olaparib 250 mg BID + Leuprolide q3mo; routine CBC/CMP in 4 weeks.`,
    },
  ],
};

function buildFallbackSamples(chart: PatientChart): SampleNote[] {
  const primary =
    chart.labSeries.find((s) => s.isPrimaryMarker) ?? chart.labSeries[0];
  const lastVal = primary?.points[primary.points.length - 1]?.value ?? 10;
  const raisedVal = Number((lastVal * 1.35 + 1).toFixed(1));
  const improvedVal = Number(Math.max(0.1, lastVal * 0.72).toFixed(1));

  return [
    {
      id: `${chart.snapshot.id}-sample-cc`,
      chipLabel: "Sample: Outside Restaging Scan",
      origin: "COMMUNITY_CARE",
      date: "2026-11-28",
      title: `OUTSIDE RECORD: RESTAGING CT (${chart.snapshot.shortCancerLabel})`,
      facility: "Regional Diagnostic Imaging (Community Care)",
      rawText: `*** VA COMMUNITY CARE — EXTERNAL RADIOLOGY PDF ***
FACILITY: Regional Diagnostic Imaging
DATE: 11/28/2026
PATIENT: ${chart.snapshot.name.toUpperCase()} | SYNTHETIC

IMPRESSION:
Restaging CT demonstrates mixed response with one mildly enlarging target lesion (new progression concern). Recommend VA Oncology review of ${chart.snapshot.currentLine}.

CONCURRENT LABS (11/28/2026):
- ${primary?.metric ?? "Marker"}: ${raisedVal} ${primary?.unit ?? ""} (H)`,
    },
    {
      id: `${chart.snapshot.id}-sample-va`,
      chipLabel: "Sample: VA Clinic Follow-Up",
      origin: "VA_CPRS",
      date: "2026-12-08",
      title: `VA ONCOLOGY FOLLOW-UP — ${chart.snapshot.shortCancerLabel}`,
      facility: chart.snapshot.vaSite,
      rawText: `TITLE: HEMATOLOGY/ONCOLOGY CLINIC NOTE
DATE: 12/08/2026
PATIENT: ${chart.snapshot.name.toUpperCase()} | SYNTHETIC

INTERVAL HISTORY:
Veteran tolerating ${chart.snapshot.currentLine} with mild Grade 1 fatigue; no hospitalizations or acute dyspnea.

LABS (12/08/2026):
- ${primary?.metric ?? "Marker"}: ${improvedVal} ${primary?.unit ?? ""} (trending down)

PLAN: Continue current systemic regimen; routine restaging in 12 weeks.`,
    },
  ];
}

type IngestNoteModalProps = {
  open: boolean;
  chart: PatientChart;
  llmStatus: LlmRuntimeStatus;
  onClose: () => void;
  onIngested: (extraction: IngestedExtraction) => void;
};

export function IngestNoteModal({
  open,
  chart,
  llmStatus,
  onClose,
  onIngested,
}: IngestNoteModalProps) {
  const [origin, setOrigin] = useState<DataOrigin>("COMMUNITY_CARE");
  const [date, setDate] = useState("2026-11-28");
  const [title, setTitle] = useState("");
  const [facility, setFacility] = useState("");
  const [rawText, setRawText] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const samples =
    SAMPLE_NOTES_BY_PATIENT[chart.snapshot.id] ?? buildFallbackSamples(chart);

  useEffect(() => {
    if (!open) return;
    setError(null);
    setSubmitting(false);
    setTitle("");
    setFacility("");
    setRawText("");
    const first = samples[0];
    setOrigin(first?.origin ?? "COMMUNITY_CARE");
    setDate(first?.date ?? "2026-11-28");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, chart.snapshot.id]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !submitting) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, submitting, onClose]);

  if (!open) return null;

  const loadSample = (sample: SampleNote) => {
    setOrigin(sample.origin);
    setDate(sample.date);
    setTitle(sample.title);
    setFacility(sample.facility);
    setRawText(sample.rawText);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rawText.trim().length < 20) {
      setError("Please paste at least 20 characters of note text (or click a sample note above).");
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const resp = await fetch("/api/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          patientId: chart.snapshot.id,
          origin,
          date,
          title,
          facility,
          rawText,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        throw new Error(data?.error ?? `HTTP ${resp.status}`);
      }
      onIngested(data as IngestedExtraction);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to analyze note. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Ingest New Clinical Note"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-3.5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <FilePlus2 className="h-4.5 w-4.5 text-sky-700" />
              <h2 className="text-sm font-semibold text-slate-900">
                Ingest New Note — {chart.snapshot.name}
              </h2>
              {llmStatus.mode === "live" ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                  <Sparkles className="h-3 w-3" />
                  Gemini Live
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-800">
                  <WifiOff className="h-3 w-3" />
                  Offline Extractor
                </span>
              )}
            </div>
            <p className="mt-0.5 text-xs text-slate-500">
              Paste a messy CPRS progress note or outside Community Care PDF excerpt
              to extract and plot events live onto the timeline (session-only, no PHI).
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close ingest modal"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="flex-1 space-y-3.5 overflow-y-auto px-5 py-4">
          {samples.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                Load sample:
              </span>
              {samples.map((sample) => (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => loadSample(sample)}
                  className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-[11px] font-medium text-sky-900 transition hover:bg-sky-100 cursor-pointer"
                >
                  {sample.chipLabel}
                </button>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-[11px] font-semibold text-slate-700">
                Source Origin
              </label>
              <div className="grid grid-cols-2 gap-1 rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                <button
                  type="button"
                  onClick={() => setOrigin("VA_CPRS")}
                  className={`inline-flex items-center justify-center gap-1 rounded-md py-1 text-[11px] font-semibold transition cursor-pointer ${
                    origin === "VA_CPRS"
                      ? "bg-white text-sky-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Hospital className="h-3 w-3" />
                  VA
                </button>
                <button
                  type="button"
                  onClick={() => setOrigin("COMMUNITY_CARE")}
                  className={`inline-flex items-center justify-center gap-1 rounded-md py-1 text-[11px] font-semibold transition cursor-pointer ${
                    origin === "COMMUNITY_CARE"
                      ? "bg-white text-violet-900 shadow-xs"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  <Building2 className="h-3 w-3" />
                  CommCare
                </button>
              </div>
            </div>

            <div>
              <label
                htmlFor="ingest-date"
                className="mb-1 block text-[11px] font-semibold text-slate-700"
              >
                Note Date
              </label>
              <input
                id="ingest-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>

            <div>
              <label
                htmlFor="ingest-facility"
                className="mb-1 block text-[11px] font-semibold text-slate-700"
              >
                Facility (optional)
              </label>
              <input
                id="ingest-facility"
                type="text"
                value={facility}
                onChange={(e) => setFacility(e.target.value)}
                placeholder="e.g., Outside Radiology"
                className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="ingest-title"
              className="mb-1 block text-[11px] font-semibold text-slate-700"
            >
              Document Title (optional)
            </label>
            <input
              id="ingest-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., OUTSIDE RECORD: BRAIN MRI WITH CONTRAST"
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
          </div>

          <div>
            <label
              htmlFor="ingest-raw-text"
              className="mb-1 block text-[11px] font-semibold text-slate-700"
            >
              Raw Clinical Note Text
            </label>
            <textarea
              id="ingest-raw-text"
              rows={8}
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste raw synthetic CPRS progress note or outside Community Care report text here…"
              className="w-full rounded-lg border border-slate-300 bg-slate-50/50 p-3 font-mono text-xs leading-relaxed text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
            />
          </div>

          {error && (
            <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-800">
              {error}
            </div>
          )}

          <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-3">
            <button
              type="button"
              onClick={onClose}
              disabled={submitting}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-700 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-sky-800 cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Extracting events…
                </>
              ) : (
                <>
                  <Sparkles className="h-3.5 w-3.5" />
                  Analyze &amp; Plot on Timeline
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
