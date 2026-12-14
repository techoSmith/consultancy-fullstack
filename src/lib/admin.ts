import { prisma } from "@/lib/prisma";
import { leadStatuses, statusTone } from "@/lib/site";
import { cn, humanStatus } from "@/lib/utils";

export type ActionState = {
  error?: string;
  success?: string;
};

export const ADMIN_PAGE_SIZE = 20;

export type AdminEntity =
  | "employerEnquiry"
  | "candidate"
  | "application"
  | "partnership"
  | "contactMessage"
  | "job"
  | "testimonial";

export const entityStatuses: Record<AdminEntity, readonly string[]> = {
  employerEnquiry: leadStatuses.enquiry,
  candidate: leadStatuses.candidate,
  application: leadStatuses.application,
  partnership: leadStatuses.partnership,
  contactMessage: leadStatuses.contact,
  job: ["DRAFT", "PUBLISHED", "CLOSED"],
  testimonial: ["DRAFT", "PUBLISHED"],
};

/** Maps a database entity to its Prisma delegate for status updates. */
export const entityLabels: Record<AdminEntity, string> = {
  employerEnquiry: "Employer enquiry",
  candidate: "Candidate",
  application: "Application",
  partnership: "Partnership enquiry",
  contactMessage: "Contact message",
  job: "Job",
  testimonial: "Testimonial",
};

export function statusClass(value: string) {
  return cn(
    "inline-flex items-center rounded-full px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em] ring-1 ring-inset",
    statusTone[value] ?? "bg-slate-100 text-slate-600 ring-slate-200",
  );
}

export function statusText(value: string) {
  return humanStatus(value);
}

export function readParam(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

export type Pagination = {
  page: number;
  pageSize: number;
  total: number;
  pages: number;
  offset: number;
};

export function buildPagination(
  searchParams: Record<string, string | string[] | undefined>,
  total: number,
  pageSize = ADMIN_PAGE_SIZE,
): Pagination {
  const raw = Number(readParam(searchParams.page));
  const page = Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 1;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const current = Math.min(page, pages);
  return {
    page: current,
    pageSize,
    total,
    pages,
    offset: (current - 1) * pageSize,
  };
}

/** Counts the records that have not yet been worked on. */
export async function openCounts() {
  const [enquiries, candidates, applications, messages, partnerships, jobs] = await Promise.all([
    prisma.employerEnquiry.count({ where: { status: "NEW" } }).catch(() => 0),
    prisma.candidate.count({ where: { status: "NEW" } }).catch(() => 0),
    prisma.application.count({ where: { status: "NEW" } }).catch(() => 0),
    prisma.contactMessage.count({ where: { status: "NEW" } }).catch(() => 0),
    prisma.partnership.count({ where: { status: "NEW" } }).catch(() => 0),
    prisma.job.count({ where: { status: "PUBLISHED" } }).catch(() => 0),
  ]);

  return { enquiries, candidates, applications, messages, partnerships, publishedJobs: jobs };
}

/** Builds a query string that preserves the current filters. */
export function withQuery(
  basePath: string,
  params: Record<string, string | string[] | undefined>,
  changes: Record<string, string | undefined>,
) {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    const single = readParam(value);
    if (single && key !== "page") search.set(key, single);
  }
  for (const [key, value] of Object.entries(changes)) {
    if (value === undefined) continue;
    if (value === "") search.delete(key);
    else search.set(key, value);
  }
  const query = search.toString();
  return query ? `${basePath}?${query}` : basePath;
}
