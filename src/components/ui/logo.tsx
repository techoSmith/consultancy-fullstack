import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  variant?: "dark" | "light";
  className?: string;
  href?: string | null;
  compact?: boolean;
};

export function LogoMark({ variant = "dark", className }: { variant?: "dark" | "light"; className?: string }) {
  const primary = variant === "light" ? "#FFFFFF" : "#102B46";
  const accent = variant === "light" ? "#8BBEE3" : "#1769AA";

  return (
    <svg
      viewBox="0 0 40 40"
      className={cn("h-9 w-9", className)}
      role="img"
      aria-label="Consultancy Solutions monogram"
    >
      <path d="M4 6h8.6l7.4 15.2L27.4 6H36L22.9 34h-5.8L4 6Z" fill={primary} />
      <path d="M18.6 22.2 22.9 34h5.8l-4.3-11.8h-5.8Z" fill={accent} />
    </svg>
  );
}

export function Logo({ variant = "dark", className, href = "/", compact = false }: LogoProps) {
  const content = (
    <span className={cn("flex items-center gap-2.5", className)}>
      <LogoMark variant={variant} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[1.06rem] font-bold tracking-[0.16em]",
            variant === "light" ? "text-white" : "text-navy",
          )}
        >
          CONSULTANCY
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1 text-[0.6rem] font-semibold uppercase tracking-[0.34em]",
              variant === "light" ? "text-brand-200" : "text-brand-600",
            )}
          >
            Solutions
          </span>
        )}
      </span>
    </span>
  );

  if (!href) return content;

  return (
    <Link
      href={href}
      className="rounded-sm outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
      aria-label="Consultancy Solutions — home"
    >
      {content}
    </Link>
  );
}
