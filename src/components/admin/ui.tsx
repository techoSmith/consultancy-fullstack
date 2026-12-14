import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

export function AdminPageHeader({
  title,
  description,
  eyebrow,
  actions,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-slate-200 bg-white px-5 py-6 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
      <div>
        {eyebrow && (
          <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
            {eyebrow}
          </p>
        )}
        <h1 className="mt-1.5 font-display text-[1.45rem] font-bold text-navy">{title}</h1>
        {description && (
          <p className="mt-1.5 max-w-2xl text-[0.84rem] leading-relaxed text-ink-muted">
            {description}
          </p>
        )}
      </div>
      {actions && <div className="flex shrink-0 flex-wrap gap-2">{actions}</div>}
    </div>
  );
}

export function AdminNotice({
  notice,
  error,
}: {
  notice?: string;
  error?: string;
}) {
  if (!notice && !error) return null;

  return (
    <div
      role="status"
      className={cn(
        "mx-5 mt-5 flex items-start gap-2.5 rounded-md border px-4 py-3 text-[0.83rem] sm:mx-8",
        error
          ? "border-rose-200 bg-rose-50 text-rose-900"
          : "border-emerald-200 bg-emerald-50 text-emerald-900",
      )}
    >
      <Icon name={error ? "AlertCircle" : "CheckCircle2"} size={16} className="mt-0.5 shrink-0" />
      <span>{error ?? notice}</span>
    </div>
  );
}

export function AdminCard({
  title,
  description,
  action,
  children,
  className,
}: {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("rounded-lg border border-slate-200 bg-white", className)}>
      {(title || action) && (
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-5 py-3.5">
          <div>
            {title && <h2 className="text-[0.92rem] font-semibold text-navy">{title}</h2>}
            {description && <p className="mt-0.5 text-[0.78rem] text-ink-muted">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}

export function AdminStatCard({
  label,
  value,
  hint,
  href,
  icon,
}: {
  label: string;
  value: number | string;
  hint?: string;
  href?: string;
  icon?: string;
}) {
  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          {label}
        </p>
        {icon && (
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-sky-soft text-brand-700">
            <Icon name={icon} size={15} />
          </span>
        )}
      </div>
      <p className="mt-2 font-display text-[1.75rem] font-bold leading-none text-navy">{value}</p>
      {hint && <p className="mt-1.5 text-[0.72rem] text-ink-muted">{hint}</p>}
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        className="block rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-brand-200 hover:bg-brand-50/40"
      >
        {body}
      </Link>
    );
  }

  return <div className="rounded-lg border border-slate-200 bg-white p-4">{body}</div>;
}

export function AdminEmptyState({
  title,
  message,
  action,
}: {
  title: string;
  message: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="px-5 py-12 text-center">
      <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-ink-muted">
        <Icon name="Inbox" size={19} />
      </span>
      <p className="mt-3 text-[0.92rem] font-semibold text-navy">{title}</p>
      <p className="mx-auto mt-1 max-w-sm text-[0.81rem] leading-relaxed text-ink-muted">{message}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function AdminTable({
  headers,
  children,
}: {
  headers: string[];
  children: React.ReactNode;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[46rem] border-collapse text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            {headers.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-2.5 text-[0.66rem] font-semibold uppercase tracking-[0.12em] text-ink-muted"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">{children}</tbody>
      </table>
    </div>
  );
}

export function Pagination({
  page,
  pages,
  total,
  basePath,
  params,
}: {
  page: number;
  pages: number;
  total: number;
  basePath: string;
  params: Record<string, string | string[] | undefined>;
}) {
  if (pages <= 1) {
    return (
      <p className="px-5 py-3 text-[0.75rem] text-ink-muted">
        {total} {total === 1 ? "record" : "records"}
      </p>
    );
  }

  const link = (target: number) => {
    const search = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      const single = Array.isArray(value) ? value[0] : value;
      if (single && key !== "page") search.set(key, single);
    }
    search.set("page", String(target));
    return `${basePath}?${search.toString()}`;
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
      <p className="text-[0.75rem] text-ink-muted">
        Page {page} of {pages} · {total} {total === 1 ? "record" : "records"}
      </p>
      <div className="flex items-center gap-2">
        {page > 1 && (
          <Link
            href={link(page - 1)}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 px-3 text-[0.78rem] font-semibold text-navy transition-colors hover:bg-slate-50"
          >
            <Icon name="ChevronLeft" size={13} />
            Previous
          </Link>
        )}
        {page < pages && (
          <Link
            href={link(page + 1)}
            className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 px-3 text-[0.78rem] font-semibold text-navy transition-colors hover:bg-slate-50"
          >
            Next
            <Icon name="ChevronRight" size={13} />
          </Link>
        )}
      </div>
    </div>
  );
}
