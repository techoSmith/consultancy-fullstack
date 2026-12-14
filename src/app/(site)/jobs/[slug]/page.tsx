import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { JobCard } from "@/components/jobs/job-card";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { getJobBySlug, getPublishedJobs, jobIsOpen, splitLines } from "@/lib/jobs";
import { site } from "@/lib/site";
import { absoluteUrl, experienceLabel, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job) return { title: "Role not found" };

  const open = jobIsOpen(job);

  return {
    title: job.title,
    description: job.summary,
    alternates: { canonical: `/jobs/${job.slug}` },
    robots: open ? undefined : { index: false, follow: false },
    openGraph: {
      title: `${job.title} — ${site.name}`,
      description: job.summary,
      url: absoluteUrl(`/jobs/${job.slug}`),
      type: "article",
    },
  };
}

export default async function JobDetailPage({ params }: Params) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job || job.status !== "PUBLISHED") notFound();

  const open = jobIsOpen(job);
  const responsibilities = splitLines(job.responsibilities);
  const skills = splitLines(job.skills);
  const descriptionParagraphs = job.description
    .split(/\n{2,}/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  const related = (
    await getPublishedJobs({ industry: job.industry })
  )
    .filter((item) => item.id !== job.id)
    .slice(0, 3);

  const schema = {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: job.description,
    datePosted: (job.publishedAt ?? job.createdAt).toISOString(),
    ...(job.closesAt ? { validThrough: job.closesAt.toISOString() } : {}),
    employmentType: job.employmentType.toUpperCase().replace(/[^A-Z]/g, "_"),
    hiringOrganization: {
      "@type": "Organization",
      name: site.name,
      sameAs: site.url,
    },
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: job.location,
        addressCountry: "IN",
      },
    },
    ...(job.workMode === "Remote" ? { jobLocationType: "TELECOMMUTE" } : {}),
    ...(job.salaryRange ? { baseSalary: { "@type": "MonetaryAmount", currency: "INR", value: { "@type": "QuantitativeValue", description: job.salaryRange } } } : {}),
    industry: job.industry,
    directApply: true,
    url: absoluteUrl(`/jobs/${job.slug}`),
  };

  return (
    <>
      <PageHeader
        eyebrow={open ? "Open role" : "Applications closed"}
        title={job.title}
        description={job.summary}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/jobs", label: "Jobs" },
          { label: job.title },
        ]}
      >
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="brand" className="bg-white/10 text-brand-100 ring-white/20">
            {job.employmentType}
          </Badge>
          <Badge tone="brand" className="bg-white/10 text-brand-100 ring-white/20">
            {job.workMode}
          </Badge>
          <Badge tone="brand" className="bg-white/10 text-brand-100 ring-white/20">
            {job.industry}
          </Badge>
          {!open && (
            <Badge tone="warning" className="bg-amber-400/15 text-amber-200 ring-amber-300/30">
              Not accepting applications
            </Badge>
          )}
        </div>
      </PageHeader>

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
            <div className="min-w-0">
              <Reveal>
                <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
                  {[
                    { icon: "MapPin", label: "Location", value: job.location },
                    { icon: "Clock", label: "Employment", value: job.employmentType },
                    { icon: "Briefcase", label: "Experience", value: experienceLabel(job.experienceMin, job.experienceMax) },
                    { icon: "Calendar", label: "Posted", value: formatDate(job.publishedAt ?? job.createdAt) },
                  ].map((item) => (
                    <div key={item.label} className="bg-white px-4 py-3.5">
                      <p className="flex items-center gap-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        <Icon name={item.icon} size={12} className="text-brand-600" />
                        {item.label}
                      </p>
                      <p className="mt-1 text-[0.84rem] font-semibold leading-snug text-navy">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={60}>
                <div className="mt-9">
                  <h2 className="font-display text-[1.3rem] font-semibold text-navy">About the role</h2>
                  <div className="mt-3 space-y-3.5">
                    {descriptionParagraphs.map((paragraph, index) => (
                      <p key={index} className="text-[0.95rem] leading-relaxed text-ink-soft">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              </Reveal>

              {responsibilities.length > 0 && (
                <Reveal delay={80}>
                  <div className="mt-9">
                    <h2 className="font-display text-[1.3rem] font-semibold text-navy">
                      Responsibilities
                    </h2>
                    <ul className="mt-4 space-y-2.5">
                      {responsibilities.map((item) => (
                        <li key={item} className="flex items-start gap-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
                          <Icon
                            name="Check"
                            size={15}
                            className="mt-0.5 shrink-0 text-brand-600"
                            strokeWidth={2.5}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              )}

              {skills.length > 0 && (
                <Reveal delay={90}>
                  <div className="mt-9">
                    <h2 className="font-display text-[1.3rem] font-semibold text-navy">
                      Skills and experience
                    </h2>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-line bg-sky-pale px-3 py-1.5 text-[0.8rem] font-medium text-ink-soft"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              )}

              {job.salaryRange && (
                <Reveal delay={100}>
                  <div className="mt-9 rounded-lg border border-line bg-white p-5">
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                      Compensation
                    </p>
                    <p className="mt-1.5 text-[1rem] font-semibold text-navy">{job.salaryRange}</p>
                    <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-muted">
                      Final compensation depends on experience and the client&apos;s interview outcome.
                      Discuss your expectations with the consultant before the client interview.
                    </p>
                  </div>
                </Reveal>
              )}

              <Reveal delay={110}>
                <div className="mt-9 rounded-lg border border-line bg-sky-pale p-5">
                  <p className="flex items-center gap-2 text-[0.85rem] font-semibold text-navy">
                    <Icon name="Info" size={15} className="text-brand-700" />
                    Before you apply
                  </p>
                  <ul className="mt-3 space-y-2">
                    {[
                      "Attach a PDF, DOC or DOCX resume under 5 MB.",
                      "Your resume is stored privately and shared only for this application.",
                      "A consultant reviews every application before shortlisting.",
                      "Consultancy Solutions never charges candidates at any stage.",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-ink-soft">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={120}>
                <div className="mt-9 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[0.82rem] text-ink-muted">
                    Questions about this role before applying?
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    <ButtonLink href="/contact" variant="outline" size="md">
                      Ask a question
                    </ButtonLink>
                    <ButtonLink href="/jobs" variant="ghost" size="md">
                      All openings
                      <Icon name="ArrowRight" size={15} />
                    </ButtonLink>
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-line bg-navy p-6 text-white">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand-200">
                  {open ? "Apply for this role" : "Applications closed"}
                </p>
                <h2 className="mt-2 font-display text-[1.1rem] font-semibold text-white">
                  {open ? job.title : "This role is no longer accepting applications"}
                </h2>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-navy-200">
                  {open
                    ? "Submit your resume and a short note. Shortlisted candidates are contacted by a consultant."
                    : "The listing has closed. Register your profile and we will contact you when a similar role opens."}
                </p>
                {open ? (
                  <ButtonLink
                    href={`/jobs/${job.slug}/apply`}
                    variant="light"
                    size="md"
                    className="mt-4 w-full"
                  >
                    Apply now
                    <Icon name="ArrowRight" size={15} />
                  </ButtonLink>
                ) : (
                  <ButtonLink href="/candidates#register" variant="light" size="md" className="mt-4 w-full">
                    Register your profile
                  </ButtonLink>
                )}
                <ButtonLink href="/jobs" variant="outline-light" size="sm" className="mt-2 w-full">
                  View other openings
                </ButtonLink>

                <div className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-[0.76rem] text-navy-300">
                  <p className="flex items-center gap-2">
                    <Icon name="ShieldCheck" size={13} className="text-brand-300" />
                    No candidate fees
                  </p>
                  <p className="flex items-center gap-2">
                    <Icon name="Lock" size={13} className="text-brand-300" />
                    Private resume storage
                  </p>
                  {job.closesAt && (
                    <p className="flex items-center gap-2">
                      <Icon name="Clock" size={13} className="text-brand-300" />
                      Closes {formatDate(job.closesAt)}
                    </p>
                  )}
                </div>
              </div>

              <div className="rounded-lg border border-line bg-white p-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Role summary
                </p>
                <dl className="mt-3 space-y-2.5 text-[0.83rem]">
                  {[
                    { term: "Industry", detail: job.industry },
                    { term: "Location", detail: job.location },
                    { term: "Work mode", detail: job.workMode },
                    { term: "Employment type", detail: job.employmentType },
                    {
                      term: "Experience",
                      detail: experienceLabel(job.experienceMin, job.experienceMax),
                    },
                  ].map((row) => (
                    <div key={row.term} className="flex items-start justify-between gap-3">
                      <dt className="text-ink-muted">{row.term}</dt>
                      <dd className="text-right font-medium text-navy">{row.detail}</dd>
                    </div>
                  ))}
                </dl>
                {job.clientName && job.discloseClient && (
                  <p className="mt-3 border-t border-line pt-3 text-[0.78rem] text-ink-soft">
                    Hiring organisation: <span className="font-semibold text-navy">{job.clientName}</span>
                  </p>
                )}
                {job.clientName && !job.discloseClient && (
                  <p className="mt-3 border-t border-line pt-3 text-[0.72rem] leading-relaxed text-ink-muted">
                    The hiring organisation is confidential and is disclosed to shortlisted candidates.
                  </p>
                )}
              </div>

              <div className="rounded-lg border border-dashed border-navy-200 bg-sky-pale p-4">
                <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-navy">
                  <Icon name="ShieldAlert" size={14} className="text-amber-700" />
                  Recruitment fraud notice
                </p>
                <p className="mt-1.5 text-[0.75rem] leading-relaxed text-ink-muted">
                  We never request payment, deposits or identity documents before a formal offer. Report
                  suspicious messages through the contact page.
                </p>
              </div>
            </aside>
          </div>

          {related.length > 0 && (
            <div className="mt-14 border-t border-line pt-10">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-[1.25rem] font-semibold text-navy">
                    Other roles in {job.industry}
                  </h2>
                  <p className="mt-1 text-[0.83rem] text-ink-muted">
                    Similar mandates currently accepting applications.
                  </p>
                </div>
                <Link href="/jobs" className="link-underline hidden shrink-0 text-[0.83rem] sm:inline-flex">
                  All openings
                  <Icon name="ArrowRight" size={14} />
                </Link>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <JobCard key={item.id} job={item} compact />
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
