"use client";

import { Icon } from "@/components/ui/icon";

export function ConfirmSubmit({
  children,
  message,
  variant = "danger",
  className,
}: {
  children: React.ReactNode;
  message: string;
  variant?: "danger" | "navy";
  className?: string;
}) {
  return (
    <button
      type="submit"
      className={
        variant === "danger"
          ? `inline-flex h-8 items-center gap-1 rounded-md border border-rose-200 bg-white px-2.5 text-[0.74rem] font-semibold text-rose-700 transition-colors hover:bg-rose-50 ${className ?? ""}`
          : `inline-flex h-8 items-center gap-1 rounded-md bg-navy px-2.5 text-[0.74rem] font-semibold text-white transition-colors hover:bg-navy-800 ${className ?? ""}`
      }
      onClick={(event) => {
        if (!window.confirm(message)) {
          event.preventDefault();
        }
      }}
    >
      {variant === "danger" ? <Icon name="Trash2" size={12} /> : null}
      {children}
    </button>
  );
}
