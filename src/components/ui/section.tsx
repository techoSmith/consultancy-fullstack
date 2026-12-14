import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Container({
  children,
  className,
  as: Component = "div",
  size = "default",
}: {
  children: ReactNode;
  className?: string;
  as?: ElementType;
  size?: "default" | "narrow" | "wide";
}) {
  return (
    <Component
      className={cn(
        "mx-auto w-full px-5 sm:px-8",
        size === "default" && "max-w-content",
        size === "narrow" && "max-w-4xl",
        size === "wide" && "max-w-[1340px]",
        className,
      )}
    >
      {children}
    </Component>
  );
}

export function Section({
  children,
  className,
  id,
  tone = "white",
  spacing = "default",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  tone?: "white" | "soft" | "navy" | "pale";
  spacing?: "default" | "compact" | "none";
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-28",
        tone === "white" && "bg-white",
        tone === "soft" && "bg-sky-soft",
        tone === "pale" && "bg-sky-pale",
        tone === "navy" && "bg-navy text-white",
        spacing === "default" && "py-20 md:py-28",
        spacing === "compact" && "py-12 md:py-16",
        className,
      )}
    >
      {children}
    </section>
  );
}

export function Eyebrow({
  children,
  tone = "brand",
  className,
}: {
  children: ReactNode;
  tone?: "brand" | "light";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em]",
        tone === "brand" ? "text-brand-700" : "text-brand-200",
        className,
      )}
    >
      <span
        className={cn(
          "h-px w-7",
          tone === "brand" ? "bg-brand-400" : "bg-brand-300/70",
        )}
        aria-hidden="true"
      />
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "dark",
  className,
  as: Heading = "h2",
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <Eyebrow
          tone={tone === "light" ? "light" : "brand"}
          className={align === "center" ? "justify-center" : undefined}
        >
          {eyebrow}
        </Eyebrow>
      )}
      <Heading
        className={cn(
          "font-display text-display-md font-bold",
          eyebrow && "mt-4",
          tone === "light" ? "text-white" : "text-navy",
        )}
      >
        {title}
      </Heading>
      {description && (
        <p
          className={cn(
            "mt-4 text-[1.02rem] leading-relaxed",
            tone === "light" ? "text-navy-100" : "text-ink-soft",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
