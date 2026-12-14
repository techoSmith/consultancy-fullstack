"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export type TestimonialItem = {
  id: string;
  quote: string;
  author: string;
  role: string | null;
  company: string | null;
};

export function TestimonialSlider({ items }: { items: TestimonialItem[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];
  if (!current) return null;

  const go = (direction: number) => {
    setIndex((value) => (value + direction + items.length) % items.length);
  };

  return (
    <div className="relative">
      <div aria-live="polite" aria-atomic="true">
        <Icon name="Quote" size={34} className="text-brand-300/70" strokeWidth={1.25} />
        <blockquote className="mt-5">
          <p className="max-w-3xl font-display text-[1.25rem] font-medium leading-relaxed text-white sm:text-[1.5rem]">
            “{current.quote}”
          </p>
          <footer className="mt-7 flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-[0.8rem] font-semibold text-white ring-1 ring-white/20">
              {current.author
                .split(" ")
                .slice(0, 2)
                .map((part) => part.charAt(0))
                .join("")}
            </span>
            <div>
              <p className="text-[0.88rem] font-semibold text-white">{current.author}</p>
              <p className="text-[0.75rem] text-navy-200">
                {[current.role, current.company].filter(Boolean).join(", ")}
              </p>
            </div>
          </footer>
        </blockquote>
      </div>

      {items.length > 1 && (
        <div className="mt-8 flex items-center gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
          >
            <Icon name="ChevronLeft" size={16} />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-white/60 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
          >
            <Icon name="ChevronRight" size={16} />
          </button>
          <div className="ml-2 flex items-center gap-1.5" aria-hidden="true">
            {items.map((item, dotIndex) => (
              <span
                key={item.id}
                className={cn(
                  "h-1.5 rounded-full transition-all",
                  dotIndex === index ? "w-6 bg-brand-300" : "w-1.5 bg-white/30",
                )}
              />
            ))}
          </div>
          <span className="ml-auto text-[0.72rem] tabular-nums text-navy-300">
            {index + 1} / {items.length}
          </span>
        </div>
      )}
    </div>
  );
}
