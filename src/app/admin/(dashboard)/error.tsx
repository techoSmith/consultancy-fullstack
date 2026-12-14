"use client";

import { useEffect } from "react";
import { Icon } from "@/components/ui/icon";

export default function AdminError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Admin area error", error.digest ?? "");
  }, [error]);

  return (
    <div className="px-5 py-10 sm:px-8">
      <div className="mx-auto max-w-lg rounded-lg border border-rose-200 bg-white p-6">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-rose-50 text-rose-600">
          <Icon name="AlertCircle" size={20} />
        </span>
        <h1 className="mt-4 font-display text-[1.2rem] font-bold text-navy">
          This screen could not be loaded
        </h1>
        <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-soft">
          The error has been logged. Try again, or return to the dashboard.
        </p>
        <div className="mt-5 flex gap-2.5">
          <button
            type="button"
            onClick={reset}
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-navy px-4 text-[0.8rem] font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <Icon name="RefreshCw" size={14} />
            Try again
          </button>
          <a
            href="/admin"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 px-4 text-[0.8rem] font-semibold text-navy transition-colors hover:bg-slate-50"
          >
            Dashboard
          </a>
        </div>
        {error.digest && (
          <p className="mt-4 text-[0.72rem] text-ink-muted">
            Reference: <span className="font-mono">{error.digest}</span>
          </p>
        )}
      </div>
    </div>
  );
}
