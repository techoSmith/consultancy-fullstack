import { prisma } from "@/lib/prisma";

export type JobFilters = {
  q?: string;
  industry?: string;
  location?: string;
  type?: string;
  mode?: string;
};

/** Splits a newline-separated database field into clean list items. */
export function splitLines(value: string | null | undefined) {
  return (value ?? "")
    .split(/\r?\n/)
    .map((line) => line.trim().replace(/^[-•*]\s*/, ""))
    .filter(Boolean);
}

export function jobIsOpen(job: { status: string; closesAt: Date | null }) {
  if (job.status !== "PUBLISHED") return false;
  if (job.closesAt && job.closesAt < new Date()) return false;
  return true;
}

export async function getPublishedJobs(filters: JobFilters = {}) {
  const where: Record<string, unknown> = {
    status: "PUBLISHED",
    OR: [{ closesAt: null }, { closesAt: { gte: new Date() } }],
  };

  const and: Record<string, unknown>[] = [];

  if (filters.q) {
    const term = filters.q.trim();
    if (term) {
      and.push({
        OR: [
          { title: { contains: term } },
          { summary: { contains: term } },
          { skills: { contains: term } },
          { location: { contains: term } },
          { industry: { contains: term } },
        ],
      });
    }
  }

  if (filters.industry) and.push({ industry: filters.industry });
  if (filters.location) and.push({ location: filters.location });
  if (filters.type) and.push({ employmentType: filters.type });
  if (filters.mode) and.push({ workMode: filters.mode });

  if (and.length > 0) {
    where.AND = and;
  }

  return prisma.job.findMany({
    where,
    orderBy: [{ featured: "desc" }, { publishedAt: "desc" }, { createdAt: "desc" }],
  });
}

export async function getJobFacets() {
  const jobs = await prisma.job
    .findMany({
      where: { status: "PUBLISHED" },
      select: { industry: true, location: true, employmentType: true, workMode: true },
      orderBy: { publishedAt: "desc" },
    })
    .catch(() => []);

  const unique = (values: string[]) => Array.from(new Set(values.filter(Boolean))).sort();

  return {
    industries: unique(jobs.map((job) => job.industry)),
    locations: unique(jobs.map((job) => job.location)),
    types: unique(jobs.map((job) => job.employmentType)),
    modes: unique(jobs.map((job) => job.workMode)),
  };
}

export async function getJobBySlug(slug: string) {
  return prisma.job.findUnique({ where: { slug } }).catch(() => null);
}

export function buildJobWhere(filters: JobFilters) {
  return filters;
}
