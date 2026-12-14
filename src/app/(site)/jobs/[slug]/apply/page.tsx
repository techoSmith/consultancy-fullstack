import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { PageHeader } from "@/components/layout/page-header";
import { JobApplicationForm } from "@/components/forms/job-application-form";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { getJobBySlug, jobIsOpen } from "@/lib/jobs";
import { experienceLabel, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  return {
    title: job ? `Apply — ${job.title}` : "Apply",
    description: job
      ? `Submit your application for ${job.title} at ${job.location} with Consultancy Solutions.`
      : undefined,
    robots: { index: false, follow: true },
    alternates: { canonical: `/jobs/${slug}/apply` },
  };
}

export default async function ApplyPage({ params }: Params) {
  const { slug } = await params;
  const job = await getJobBySlug(slug);
  if (!job || job.status !== "PUBLISHED") notFound();

  if (!jobIsOpen(job)) {
    redirect(`/jobs/${job.slug}`);
  }

  return (
    <>
      <PageHeader
        eyebrow="Application"
        title={`Apply for ${job.title}`}
        description="Complete the form below and attach your resume. A consultant reviews every application against the brief before shortlisting."
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/jobs", label: "Jobs" },
          { href: `/jobs/${job.slug}`, label: job.title },
          { label: "Apply" },
        ]}
      />

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
            <div>
              <div className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-7">
                <div className="mb-5 border-b border-line pb-4">
                  <Eyebrow>Application form</Eyebrow>
                  <h2 className="mt-2 font-display text-[1.35rem] font-bold text-navy">
                    Your details
                  </h2>
                  <p className="mt-1 text-[0.82rem] text-ink-muted">
                    Fields marked <span className="text-danger">*</span> are required. You will receive a
                    reference number after submission.
                  </p>
                </div>
                <JobApplicationForm jobId={job.id} jobTitle={job.title} />
              </div>

              <div className="mt-5 flex flex-col gap-3 rounded-lg border border-line bg-sky-pale p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[0.82rem] leading-relaxed text-ink-soft">
                  Reviewing the role details before you submit?
                </p>
                <Link href={`/jobs/${job.slug}`} className="link-underline shrink-0 text-[0.82rem]">
                  Back to role description
                  <Icon name="ArrowRight" size={13} />
                </Link>
              </div>
            </div>

            <aside className="space-y-4 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-line bg-white p-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Applying for
                </p>
                <h2 className="mt-2 font-display text-[1.08rem] font-semibold leading-snug text-navy">
                  {job.title}
                </h2>
                <dl className="mt-4 space-y-2.5 text-[0.82rem]">
                  {[
                    { term: "Industry", detail: job.industry },
                    { term: "Location", detail: job.location },
                    { term: "Work mode", detail: job.workMode },
                    { term: "Employment", detail: job.employmentType },
                    { term: "Experience", detail: experienceLabel(job.experienceMin, job.experienceMax) },
                    ...(job.publishedAt
                      ? [{ term: "Posted", detail: formatDate(job.publishedAt) }]
                      : []),
                  ].map((row) => (
                    <div key={row.term} className="flex items-start justify-between gap-3">
                      <dt className="text-ink-muted">{row.term}</dt>
                      <dd className="text-right font-medium text-navy">{row.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="rounded-lg border border-line bg-navy p-5 text-white">
                <p className="flex items-center gap-2 text-[0.82rem] font-semibold">
                  <Icon name="Lock" size={15} className="text-brand-300" />
                  How your data is handled
                </p>
                <ul className="mt-3 space-y-2">
                  {[
                    "Your resume is stored privately, outside the public website.",
                    "Access is limited to authorised recruitment staff.",
                    "Your profile is shared only in connection with this application.",
                    "You can request deletion at any time.",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.78rem] leading-relaxed text-navy-200">
                      <Icon name="Check" size={12} className="mt-0.5 shrink-0 text-brand-300" strokeWidth={3} />
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/candidate-consent"
                  className="mt-3 inline-flex items-center gap-1 text-[0.76rem] font-semibold text-brand-200 underline decoration-brand-400 underline-offset-4 hover:text-white"
                >
                  Candidate data consent
                  <Icon name="ArrowUpRight" size={12} />
                </Link>
              </div>

              <div className="rounded-lg border border-dashed border-amber-300 bg-amber-50/70 p-4">
                <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-amber-900">
                  <Icon name="ShieldAlert" size={14} />
                  No payment is ever required
                </p>
                <p className="mt-1.5 text-[0.75rem] leading-relaxed text-amber-800">
                  Consultancy Solutions does not charge candidates for applications, interviews or
                  placement.
                </p>
              </div>

              <div className="rounded-lg border border-line bg-white p-5">
                <p className="text-[0.8rem] font-semibold text-navy">Prefer to register instead?</p>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-muted">
                  Submit a general profile and we will match it against future mandates.
                </p>
                <ButtonLink href="/candidates#register" variant="outline" size="sm" className="mt-3 w-full">
                  Register your profile
                </ButtonLink>
              </div>
            </aside>
          </div>
        </Container>
      </Section>
    </>
  );
}
