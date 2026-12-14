import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { JobCard } from "@/components/jobs/job-card";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Select } from "@/components/ui/field";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { getJobFacets, getPublishedJobs, type JobFilters } from "@/lib/jobs";
import { pluralize } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Current Job Openings",
  description:
    "Browse current job openings with Consultancy Solutions across IT, Non-IT, engineering, finance, healthcare and operations roles in India. Apply directly with your resume.",
  alternates: { canonical: "/jobs" },
};

export const dynamic = "force-dynamic";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

function readParam(value: string | string[] | undefined) {
  if (Array.isArray(value)) return value[0] ?? "";
  return value ?? "";
}

function buildQuery(filters: JobFilters) {
  const params = new URLSearchParams();
  if (filters.q) params.set("q", filters.q);
  if (filters.industry) params.set("industry", filters.industry);
  if (filters.location) params.set("location", filters.location);
  if (filters.type) params.set("type", filters.type);
  if (filters.mode) params.set("mode", filters.mode);
  const query = params.toString();
  return query ? `/jobs?${query}` : "/jobs";
}

export default async function JobsPage({ searchParams }: { searchParams: SearchParams }) {
  const raw = await searchParams;
  const filters: JobFilters = {
    q: readParam(raw.q),
    industry: readParam(raw.industry),
    location: readParam(raw.location),
    type: readParam(raw.type),
    mode: readParam(raw.mode),
  };

  const [jobs, facets] = await Promise.all([getPublishedJobs(filters), getJobFacets()]);
  const hasFilters = Boolean(
    filters.q || filters.industry || filters.location || filters.type || filters.mode,
  );

  return (
    <>
      <PageHeader
        eyebrow="Careers"
        title="Current openings."
        description="Every role below is live and managed by our recruitment team. If nothing matches today, register your profile — we review every submission against current and expected requirements."
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "Jobs" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/candidates#register" variant="light" size="md">
            Submit your resume
            <Icon name="ArrowRight" size={15} />
          </ButtonLink>
          <ButtonLink href="#openings" variant="outline-light" size="md">
            Browse openings
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white" id="openings">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[17rem_1fr] lg:gap-12">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                <div className="rounded-lg border border-line bg-white p-5 shadow-card">
                  <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-navy">
                    <Icon name="Filter" size={15} className="text-brand-700" />
                    Filter openings
                  </p>

                  <form method="get" action="/jobs" className="mt-4 space-y-4">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="q" className="text-[0.76rem] font-semibold text-navy">
                        Keyword
                      </label>
                      <input
                        id="q"
                        name="q"
                        type="search"
                        defaultValue={filters.q}
                        placeholder="Role, skill or location"
                        className="h-10 w-full rounded-md border border-line bg-white px-3 text-[0.85rem] text-ink transition-colors placeholder:text-ink-muted/60 hover:border-navy-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/15"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="industry" className="text-[0.76rem] font-semibold text-navy">
                        Industry
                      </label>
                      <Select id="industry" name="industry" defaultValue={filters.industry}>
                        <option value="">All industries</option>
                        {facets.industries.map((industry) => (
                          <option key={industry} value={industry}>
                            {industry}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="location" className="text-[0.76rem] font-semibold text-navy">
                        Location
                      </label>
                      <Select id="location" name="location" defaultValue={filters.location}>
                        <option value="">All locations</option>
                        {facets.locations.map((location) => (
                          <option key={location} value={location}>
                            {location}
                          </option>
                        ))}
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="type" className="text-[0.76rem] font-semibold text-navy">
                          Type
                        </label>
                        <Select id="type" name="type" defaultValue={filters.type}>
                          <option value="">Any</option>
                          {facets.types.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </Select>
                      </div>
                      <div className="flex flex-col gap-1.5">
                        <label htmlFor="mode" className="text-[0.76rem] font-semibold text-navy">
                          Mode
                        </label>
                        <Select id="mode" name="mode" defaultValue={filters.mode}>
                          <option value="">Any</option>
                          {facets.modes.map((mode) => (
                            <option key={mode} value={mode}>
                              {mode}
                            </option>
                          ))}
                        </Select>
                      </div>
                    </div>

                    <div className="flex flex-col gap-2 pt-1">
                      <button
                        type="submit"
                        className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-brand-600 px-4 text-[0.85rem] font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                      >
                        <Icon name="Search" size={15} />
                        Apply filters
                      </button>
                      {hasFilters && (
                        <Link
                          href="/jobs"
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-line text-[0.8rem] font-semibold text-ink-soft transition-colors hover:bg-sky-pale hover:text-navy"
                        >
                          <Icon name="X" size={13} />
                          Clear filters
                        </Link>
                      )}
                    </div>
                  </form>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <div className="mt-4 rounded-lg border border-line bg-sky-pale p-4">
                  <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-navy">
                    <Icon name="Info" size={14} className="text-brand-700" />
                    About these listings
                  </p>
                  <p className="mt-1.5 text-[0.75rem] leading-relaxed text-ink-muted">
                    Only published roles appear here. Listings are removed when a role closes, so an
                    opening shown on this page is currently accepting applications.
                  </p>
                </div>
              </Reveal>
            </aside>

            <div>
              <Reveal>
                <div className="flex flex-col gap-3 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <Eyebrow>Openings</Eyebrow>
                    <h2 className="mt-2 font-display text-[1.35rem] font-bold text-navy">
                      {jobs.length > 0
                        ? hasFilters
                          ? `${pluralize(jobs.length, "open role")} matching your search`
                          : pluralize(jobs.length, "open role")
                        : "Open roles"}
                    </h2>
                    <p className="mt-1 text-[0.82rem] text-ink-muted">
                      {hasFilters
                        ? "Adjust or clear the filters to see all published roles."
                        : "Roles are added as mandates open. This page shows only live listings."}
                    </p>
                  </div>
                  {hasFilters && (
                    <p className="text-[0.76rem] text-ink-muted">
                      Filtered view ·{" "}
                      <Link href="/jobs" className="font-semibold text-brand-700 underline underline-offset-2">
                        View all
                      </Link>
                    </p>
                  )}
                </div>
              </Reveal>

              {jobs.length > 0 ? (
                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  {jobs.map((job, index) => (
                    <Reveal key={job.id} delay={Math.min(index * 40, 240)}>
                      <JobCard job={job} />
                    </Reveal>
                  ))}
                </div>
              ) : (
                <Reveal>
                  <div className="mt-6 rounded-lg border border-dashed border-navy-200 bg-sky-pale/60 p-8 text-center">
                    <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white text-brand-700 ring-1 ring-line">
                      <Icon name="Briefcase" size={21} />
                    </span>
                    <h3 className="mt-4 font-display text-[1.1rem] font-semibold text-navy">
                      {hasFilters ? "No openings match these filters" : "No roles are published right now"}
                    </h3>
                    <p className="mx-auto mt-2 max-w-md text-[0.86rem] leading-relaxed text-ink-soft">
                      {hasFilters
                        ? "Try a broader keyword, or clear the filters to see every live role."
                        : "New mandates are published here as they open. Register your profile and our team will contact you when a suitable role becomes available."}
                    </p>
                    <div className="mt-5 flex flex-col items-center justify-center gap-2.5 sm:flex-row">
                      {hasFilters ? (
                        <ButtonLink href="/jobs">Clear filters</ButtonLink>
                      ) : null}
                      <ButtonLink href="/candidates#register" variant={hasFilters ? "outline" : "primary"}>
                        Submit your resume
                      </ButtonLink>
                    </div>
                  </div>
                </Reveal>
              )}

              <Reveal>
                <div className="mt-8 flex flex-col gap-4 rounded-lg border border-line bg-white p-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-navy text-white">
                      <Icon name="MailOpen" size={16} />
                    </span>
                    <div>
                      <p className="text-[0.88rem] font-semibold text-navy">
                        Not seeing the right role?
                      </p>
                      <p className="mt-0.5 text-[0.8rem] leading-relaxed text-ink-muted">
                        Send your resume anyway. We match registered profiles against new mandates as
                        they are briefed.
                      </p>
                    </div>
                  </div>
                  <ButtonLink href="/candidates#register" variant="outline" size="md" className="shrink-0">
                    Register your profile
                  </ButtonLink>
                </div>
              </Reveal>

              <p className="mt-5 text-[0.75rem] leading-relaxed text-ink-muted">
                Consultancy Solutions never charges candidates for applications, registration or placement.
                If you are asked to pay for a role advertised in our name, please{" "}
                <Link href="/contact" className="font-semibold text-brand-700 underline underline-offset-2">
                  report it to us
                </Link>
                .
              </p>
            </div>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Candidate support"
        title="Apply with a resume that reflects the role."
        description="If you are unsure whether your experience fits, ask before applying. A short conversation can save you time and give you a clearer picture of the process."
        primary={{ href: "/candidates#register", label: "Submit your resume" }}
        secondary={{ href: "/contact", label: "Ask a question" }}
      />
    </>
  );
}
