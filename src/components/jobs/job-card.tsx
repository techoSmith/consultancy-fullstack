import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { cn, experienceLabel, formatDate } from "@/lib/utils";

export type JobCardData = {
  slug: string;
  title: string;
  industry: string;
  location: string;
  workMode: string;
  employmentType: string;
  experienceMin: number | null;
  experienceMax: number | null;
  salaryRange: string | null;
  summary: string;
  featured: boolean;
  publishedAt: Date | null;
};

export function JobCard({ job, compact = false }: { job: JobCardData; compact?: boolean }) {
  return (
    <Link
      href={`/jobs/${job.slug}`}
      className={cn(
        "group relative flex h-full flex-col rounded-lg border border-line bg-white transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
        compact ? "p-4" : "p-5",
      )}
    >
      {job.featured && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-0.5 rounded-t-lg bg-brand-500"
        />
      )}

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-brand-700">
            {job.industry}
          </p>
          <h3
            className={cn(
              "mt-1.5 font-display font-semibold leading-snug text-navy transition-colors group-hover:text-brand-700",
              compact ? "text-[1rem]" : "text-[1.08rem]",
            )}
          >
            {job.title}
          </h3>
        </div>
        <span className="mt-0.5 hidden shrink-0 items-center gap-1 rounded border border-line bg-sky-pale px-2 py-1 text-[0.66rem] font-semibold text-ink-soft sm:inline-flex">
          <Icon name="MapPin" size={11} className="text-brand-600" />
          {job.location}
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        <Badge tone="brand">{job.employmentType}</Badge>
        <Badge tone="outline">{job.workMode}</Badge>
        <Badge tone="neutral">{experienceLabel(job.experienceMin, job.experienceMax)}</Badge>
      </div>

      <p
        className={cn(
          "mt-3 flex-1 leading-relaxed text-ink-soft",
          compact ? "text-[0.8rem]" : "text-[0.85rem]",
        )}
      >
        {job.summary}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3.5">
        <span className="flex min-w-0 items-center gap-1.5 text-[0.74rem] text-ink-muted">
          <Icon name="MapPin" size={12} className="shrink-0 sm:hidden" />
          <span className="truncate">
            {job.salaryRange ? job.salaryRange : "Compensation discussed on application"}
          </span>
        </span>
        <span className="inline-flex shrink-0 items-center gap-1 text-[0.76rem] font-semibold text-brand-700">
          View role
          <Icon name="ArrowRight" size={13} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>

      {job.publishedAt && (
        <p className="mt-2 text-[0.68rem] text-ink-muted">Posted {formatDate(job.publishedAt)}</p>
      )}
    </Link>
  );
}
