import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { updateStatusAction } from "@/app/admin/actions";
import { statusText, type AdminEntity } from "@/lib/admin";

export function StatusSelect({
  entity,
  id,
  current,
  options,
  returnTo,
}: {
  entity: AdminEntity;
  id: string;
  current: string;
  options: readonly string[];
  returnTo: string;
}) {
  return (
    <form action={updateStatusAction} className="flex items-center gap-1.5">
      <input type="hidden" name="entity" value={entity} />
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="returnTo" value={returnTo} />
      <label htmlFor={`status-${entity}-${id}`} className="sr-only">
        Status for record {id}
      </label>
      <select
        id={`status-${entity}-${id}`}
        name="status"
        defaultValue={current}
        className="h-8 cursor-pointer rounded-md border border-slate-200 bg-white px-2 text-[0.76rem] font-medium text-navy transition-colors hover:border-navy-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {statusText(option)}
          </option>
        ))}
      </select>
      <button
        type="submit"
        className="inline-flex h-8 items-center gap-1 rounded-md bg-navy px-2.5 text-[0.74rem] font-semibold text-white transition-colors hover:bg-navy-800"
      >
        <Icon name="Check" size={12} strokeWidth={2.5} />
        Save
      </button>
    </form>
  );
}

export function SearchBar({
  basePath,
  params,
  placeholder = "Search records",
  filters,
}: {
  basePath: string;
  params: Record<string, string | string[] | undefined>;
  placeholder?: string;
  filters?: { name: string; label: string; options: string[] }[];
}) {
  const single = (value: string | string[] | undefined) =>
    Array.isArray(value) ? (value[0] ?? "") : (value ?? "");

  return (
    <form method="get" action={basePath} className="flex flex-wrap items-center gap-2">
      <div className="relative">
        <label htmlFor="admin-search" className="sr-only">
          {placeholder}
        </label>
        <Icon
          name="Search"
          size={14}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted"
        />
        <input
          id="admin-search"
          name="q"
          type="search"
          defaultValue={single(params.q)}
          placeholder={placeholder}
          className="h-9 w-56 rounded-md border border-slate-200 bg-white pl-8 pr-3 text-[0.8rem] text-ink transition-colors placeholder:text-ink-muted/70 hover:border-navy-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      {filters?.map((filter) => (
        <div key={filter.name} className="flex items-center gap-1.5">
          <label htmlFor={`filter-${filter.name}`} className="sr-only">
            {filter.label}
          </label>
          <select
            id={`filter-${filter.name}`}
            name={filter.name}
            defaultValue={single(params[filter.name])}
            className="h-9 cursor-pointer rounded-md border border-slate-200 bg-white px-2 text-[0.8rem] text-navy transition-colors hover:border-navy-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
          >
            <option value="">{filter.label}: all</option>
            {filter.options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      ))}

      <button
        type="submit"
        className="inline-flex h-9 items-center gap-1.5 rounded-md bg-navy px-3 text-[0.78rem] font-semibold text-white transition-colors hover:bg-navy-800"
      >
        <Icon name="Search" size={13} />
        Search
      </button>

      <Link
        href={basePath}
        className="inline-flex h-9 items-center gap-1 rounded-md border border-slate-200 px-2.5 text-[0.78rem] font-semibold text-ink-soft transition-colors hover:bg-slate-50"
      >
        <Icon name="X" size={12} />
        Reset
      </Link>
    </form>
  );
}
