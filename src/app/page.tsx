import {
  Activity,
  FileSearch,
  Filter,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  WifiOff,
} from "lucide-react";
import { getLlmRuntimeStatus } from "@/lib/llm-config";

export const dynamic = "force-dynamic";

const UPCOMING_ZONES = [
  {
    id: "Zone A",
    title: "10-Second Oncology Snapshot",
    description:
      "Diagnosis, stage, current line, ECOG, clickable biomarker chips, and critical safety flags.",
    chunk: "Chunk 3",
    icon: Stethoscope,
  },
  {
    id: "Zone B",
    title: "Zoom & Community Care Filters",
    description:
      "Time range presets (6M / 1Y / 3Y / All), VA CPRS vs. outside Community Care toggles, and lab selector.",
    chunk: "Chunk 3",
    icon: Filter,
  },
  {
    id: "Zone C",
    title: "Synchronized 4-Swimlane Timeline",
    description:
      "Treatments Gantt bars, tumor markers/labs, scans & pathology, and toxicities on one shared axis.",
    chunk: "Chunk 3",
    icon: Activity,
  },
  {
    id: "Zone D",
    title: "Ask the Chart & Source Proof",
    description:
      "Hybrid chart Q&A plus click-to-proof raw CPRS and Community Care text with yellow highlights.",
    chunk: "Chunks 4–5",
    icon: FileSearch,
  },
];

export default function HomePage() {
  const llm = getLlmRuntimeStatus();
  const isLive = llm.mode === "live";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-sky-700 text-white shadow-xs">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900">
                OncoSnap
              </h1>
              <p className="text-xs text-slate-500">
                VA Oncology Chart Companion
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
              <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />
              Synthetic Demo Data Only · No PHI
            </span>

            {isLive ? (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-800"
                title={llm.reason}
              >
                <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                Gemini Live · {llm.model}
              </span>
            ) : (
              <span
                className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800"
                title={llm.reason}
              >
                <WifiOff className="h-3.5 w-3.5 text-amber-600" />
                Offline Demo
              </span>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-2xl space-y-1.5">
              <span className="inline-flex items-center rounded-md bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-800 ring-1 ring-inset ring-sky-200">
                Chunk 1 Scaffold Ready
              </span>
              <h2 className="text-xl font-semibold text-slate-900">
                Visual Oncology Timeline &amp; Click-to-Proof Workspace
              </h2>
              <p className="text-sm text-slate-600">
                Next.js App Router, TypeScript, Tailwind CSS, Vitest, and the
                pluggable LLM configuration are wired up. Next step is adding
                the two synthetic VA oncology charts (NSCLC &amp; mCRPC) with
                verbatim source citations in Chunk 2.
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs text-slate-600">
              <div className="font-semibold text-slate-800">Runtime Status</div>
              <div className="mt-0.5">{llm.reason}</div>
            </div>
          </div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          {UPCOMING_ZONES.map((zone) => {
            const Icon = zone.icon;
            return (
              <div
                key={zone.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-slate-100 text-sky-700">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                        {zone.id}
                      </div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {zone.title}
                      </h3>
                    </div>
                  </div>
                  <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-600">
                    {zone.chunk}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {zone.description}
                </p>
              </div>
            );
          })}
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
          <h3 className="text-sm font-semibold text-slate-900">
            Optional: Enable Gemini Live Mode
          </h3>
          <p className="mt-1 text-sm text-slate-600">
            Offline Demo mode works with zero configuration for Chunks 1–4. When
            you are ready to test live Gemini Q&amp;A and note ingestion (Chunk
            5+), copy <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">.env.example</code> to{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">.env.local</code> and add your{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">GEMINI_API_KEY</code>.{" "}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs">.env.local</code> is gitignored and never committed.
          </p>
          <pre className="mt-3 overflow-x-auto rounded-lg bg-slate-900 px-4 py-3 text-xs text-slate-100">
            <code>cp .env.example .env.local{"\n"}# Edit .env.local and set GEMINI_API_KEY=...</code>
          </pre>
        </section>
      </main>
    </div>
  );
}
