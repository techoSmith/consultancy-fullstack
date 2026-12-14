import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex items-center justify-center gap-2 rounded-md text-sm font-semibold transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60";

const variants = {
  primary:
    "bg-brand-600 text-white shadow-[0_1px_2px_rgba(16,43,70,0.18)] hover:bg-brand-700 active:bg-brand-800",
  navy: "bg-navy text-white hover:bg-navy-800 active:bg-navy-950",
  outline:
    "border border-line bg-white text-navy hover:border-navy-200 hover:bg-navy-50/60",
  ghost: "text-navy hover:bg-navy-50",
  light:
    "bg-white text-navy hover:bg-sky-soft border border-white/70",
  "outline-light":
    "border border-white/35 text-white hover:border-white/70 hover:bg-white/10",
  danger: "bg-danger text-white hover:bg-red-800",
} as const;

const sizes = {
  sm: "h-9 px-3.5 text-[0.8rem]",
  md: "h-11 px-5",
  lg: "h-12 px-6 text-[0.95rem]",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className?: string,
) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return <button type={type} className={buttonClasses(variant, size, className)} {...props} />;
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  ...props
}: ButtonLinkProps) {
  return <Link className={buttonClasses(variant, size, className)} {...props} />;
}
