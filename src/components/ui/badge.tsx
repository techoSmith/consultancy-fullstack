import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: "neutral" | "brand" | "navy" | "success" | "warning" | "outline";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.08em] ring-1 ring-inset",
        tone === "neutral" && "bg-slate-50 text-ink-muted ring-slate-200",
        tone === "brand" && "bg-brand-50 text-brand-700 ring-brand-200",
        tone === "navy" && "bg-navy-50 text-navy-700 ring-navy-200",
        tone === "success" && "bg-emerald-50 text-emerald-700 ring-emerald-200",
        tone === "warning" && "bg-amber-50 text-amber-700 ring-amber-200",
        tone === "outline" && "bg-transparent text-ink-muted ring-line",
        className,
      )}
    >
      {children}
    </span>
  );
}

/**
 * Deliberately visible marker for content awaiting verified company data.
 * Remove the related <Placeholder> once the real value is supplied.
 */
export function Placeholder({ label = "Placeholder", className }: { label?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded border border-dashed border-amber-300 bg-amber-50 px-1.5 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-amber-700",
        className,
      )}
      title="This content is a placeholder and must be replaced with verified company information."
    >
      {label}
    </span>
  );
}

export function PlaceholderNotice({
  title = "Placeholder content",
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <div className="rounded-md border border-dashed border-amber-300 bg-amber-50/70 p-4 text-sm text-amber-900">
      <p className="font-semibold">{title}</p>
      <div className="mt-1 text-amber-800">{children}</div>
    </div>
  );
}
