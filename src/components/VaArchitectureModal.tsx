"use client";

import { useEffect } from "react";
import {
  CheckCircle2,
  Cpu,
  Lock,
  Server,
  ShieldCheck,
  WifiOff,
  X,
} from "lucide-react";
import type { LlmRuntimeStatus } from "@/lib/llm-config";

type VaArchitectureModalProps = {
  open: boolean;
  llmStatus: LlmRuntimeStatus;
  onClose: () => void;
};

export function VaArchitectureModal({
  open,
  llmStatus,
  onClose,
}: VaArchitectureModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="VA On-Prem Architecture"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xl">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4">
          <div>
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-sky-700 text-white">
                <Lock className="h-4 w-4" />
              </div>
              <h2 className="text-sm font-semibold text-slate-900">
                VA On-Prem &amp; Privacy Architecture
              </h2>
            </div>
            <p className="mt-1 text-xs text-slate-600">
              Built to demo free on synthetic data today and swap cleanly inside the
              VA firewall with zero veteran PHI leaving the network.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture modal"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-xs">
          {/* Side-by-side comparison */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-3.5">
              <div className="flex items-center gap-1.5 font-semibold text-slate-900">
                <Cpu className="h-4 w-4 text-sky-600" />
                Current Demo (Zero PHI)
              </div>
              <ul className="mt-2 space-y-1.5 text-[11.5px] leading-relaxed text-slate-600">
                <li>
                  • <strong>Data:</strong> 100% synthetic VA veteran charts stored
                  as static JSON (no database ops).
                </li>
                <li>
                  • <strong>LLM Adapter:</strong> Server-side{" "}
                  <code className="rounded bg-white px-1 py-px text-[10.5px]">
                    src/lib/llm.ts
                  </code>{" "}
                  calling{" "}
                  <code className="rounded bg-white px-1 py-px text-[10.5px]">
                    {llmStatus.model}
                  </code>
                  .
                </li>
                <li>
                  • <strong>Hosting:</strong> Free-tier Vercel HTTPS link — no GPU
                  servers required to preview.
                </li>
              </ul>
            </div>

            <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-3.5">
              <div className="flex items-center gap-1.5 font-semibold text-emerald-950">
                <Server className="h-4 w-4 text-emerald-700" />
                VA Production Path
              </div>
              <ul className="mt-2 space-y-1.5 text-[11.5px] leading-relaxed text-emerald-900/90">
                <li>
                  • <strong>Data:</strong> VistA / CPRS, VA FHIR APIs, and scanned
                  Community Care PDFs via VistA Imaging.
                </li>
                <li>
                  • <strong>1-Line Swap:</strong> Point{" "}
                  <code className="rounded bg-white px-1 py-px text-[10.5px]">
                    src/lib/llm.ts
                  </code>{" "}
                  to <strong>VA GPT / Azure Gov / local on-prem vLLM</strong>.
                </li>
                <li>
                  • <strong>Boundary:</strong> Zero veteran PHI ever leaves the VA
                  internal network.
                </li>
              </ul>
            </div>
          </div>

          {/* 3-Layer Trust Contract */}
          <div className="rounded-lg border border-slate-200 bg-white p-4">
            <h3 className="text-xs font-semibold text-slate-900">
              Three-Layer Clinical Trust Contract
            </h3>
            <div className="mt-2.5 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                <div>
                  <div className="font-semibold text-slate-800">
                    Click-to-Proof Everything
                  </div>
                  <p className="text-[11.5px] text-slate-600">
                    Every biomarker, safety flag, treatment bar, lab dot, scan,
                    toxicity, and answer citation opens the exact highlighted line
                    inside its raw CPRS note or outside Community Care PDF.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <div>
                  <div className="font-semibold text-slate-800">
                    Server-Side Verbatim Quote Verification
                  </div>
                  <p className="text-[11.5px] text-slate-600">
                    Before any LLM response reaches the screen,{" "}
                    <code className="rounded bg-slate-100 px-1 py-px text-[10.5px]">
                      verifyCitationsAgainstDocs
                    </code>{" "}
                    checks each quote character-for-character against the raw chart
                    and drops anything fabricated or altered.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <WifiOff className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <div className="font-semibold text-slate-800">
                    Graceful Offline Resilience
                  </div>
                  <p className="text-[11.5px] text-slate-600">
                    If the LLM endpoint is unconfigured, throttled, or offline,
                    OncoSnap automatically falls back to local hybrid keyword/synonym
                    search and deterministic note extraction — zero downtime in clinic.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Current Runtime Status */}
          <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2.5 font-mono text-[11px] text-slate-700">
            <span className="font-semibold text-slate-900">Runtime:</span> mode=
            {llmStatus.mode} · model={llmStatus.model} · {llmStatus.reason}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-slate-100 bg-slate-50/70 px-5 py-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-slate-900 px-4 py-1.5 text-xs font-semibold text-white hover:bg-slate-800 cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
