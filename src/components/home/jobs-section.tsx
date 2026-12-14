import Link from "next/link";
import { JobCard } from "@/components/jobs/job-card";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Eyebrow, Section } from "@/components/ui/section";
import { getPublishedJobs } from "@/lib/jobs";
import { pluralize } from "@/lib/utils";

export async function JobsSection() {
  const jobs = await getPublishedJobs().catch(() => []);

  return (
    <Section tone="white" spacing="compact">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>Current openings</Eyebrow>
            <h2 className="mt-3 font-display text-display-md font-bold text-navy">
              {jobs.length > 0
                ? `${pluralize(jobs.length, "role")} open right now.`
                : "Roles are added as mandates open."}
            </h2>
            <p className="mt-3 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
              {jobs.length > 0
                ? "Every listing below is live and accepting applications. Register your profile as well — we review every submission against current and expected requirements."
                : "Nothing is published at the moment. Register your profile and our recruitment team will contact you when your experience matches a requirement."}
            </p>
          </div>
          {jobs.length > 0 && (
            <ButtonLink href="/jobs" variant="outline" size="md" className="shrink-0">
              All openings
              <Icon name="ArrowRight" size={15} />
            </ButtonLink>
          )}
        </div>

        {jobs.length > 0 ? (
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {jobs.slice(0, 6).map((job) => (
              <JobCard key={job.id} job={job} compact />
            ))}
          </div>
        ) : (
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-lg border border-dashed border-navy-200 bg-sky-pale/60 p-6 sm:flex-row sm:items-center">
            <p className="max-w-xl text-[0.88rem] leading-relaxed text-ink-soft">
              There are no published openings at the moment. Submit your resume and we will contact
              you when a role matches your experience.
            </p>
            <ButtonLink href="/candidates#register" size="md" className="shrink-0">
              Submit your resume
            </ButtonLink>
          </div>
        )}

        {jobs.length > 0 && (
          <p className="mt-6 text-[0.8rem] text-ink-muted">
            Only roles that are open appear here — listings are removed as soon as a role closes.{" "}
            <Link href="/jobs" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
              Browse all openings
            </Link>
            .
          </p>
        )}
      </Container>
    </Section>
  );
}
