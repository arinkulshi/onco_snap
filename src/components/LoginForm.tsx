"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Activity, Loader2, Lock, ShieldCheck } from "lucide-react";

type LoginFormProps = {
  nextPath: string;
};

export function LoginForm({ nextPath }: LoginFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const resp = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = (await resp.json()) as { ok?: boolean; error?: string };
      if (!resp.ok || !data.ok) {
        setError(data.error ?? "Invalid demo passcode. Please try again.");
        setSubmitting(false);
        return;
      }
      router.replace(nextPath);
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 py-10 text-slate-900">
      <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-100 bg-slate-900 px-6 py-3 text-center">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-200">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            100% Synthetic Demo Data — No Veteran PHI
          </span>
        </div>

        <div className="p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-700 text-white shadow-xs">
              <Activity className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-semibold tracking-tight text-slate-900">
                OncoSnap
              </h1>
              <p className="text-xs text-slate-500">
                VA Oncology Timeline Companion
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-1">
            <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900">
              <Lock className="h-4 w-4 text-slate-600" />
              Demo Access Required
            </div>
            <p className="text-xs leading-relaxed text-slate-600">
              Enter the demo passcode shared with you to view the interactive
              oncology timeline. Your browser stays unlocked for 7 days.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3">
            <div>
              <label
                htmlFor="demo-password"
                className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-500"
              >
                Passcode
              </label>
              <input
                id="demo-password"
                name="password"
                type="password"
                autoFocus
                required
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter demo passcode"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800"
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-sky-700 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-sky-800 cursor-pointer disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Unlocking…
                </>
              ) : (
                "Unlock Demo"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
