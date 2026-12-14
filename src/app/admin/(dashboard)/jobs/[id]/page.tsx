import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminCard, AdminPageHeader } from "@/components/admin/ui";
import { JobForm, type JobFormValues } from "@/components/admin/job-form";
import { Icon } from "@/components/ui/icon";
import { prisma } from "@/lib/prisma";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Edit job posting" };

type Params = { params: Promise<{ id: string }> };

function toDateInput(value: Date | null) {
  if (!value) return "";
  const iso = value.toISOString();
  return iso.slice(0, 10);
}

export default async function EditJobPage({ params }: Params) {
  const { id } = await params;
  const job = await prisma.job.findUnique({
    where: { id },
    include: { _count: { select: { applications: true } } },
  });

  if (!job) notFound();

  const values: JobFormValues = {
    id: job.id,
    title: job.title,
    slug: job.slug,
    clientName: job.clientName ?? "",
    discloseClient: job.discloseClient,
    industry: job.industry,
    location: job.location,
    workMode: job.workMode,
    experienceMin: job.experienceMin?.toString() ?? "",
    experienceMax: job.experienceMax?.toString() ?? "",
    employmentType: job.employmentType,
    salaryRange: job.salaryRange ?? "",
    summary: job.summary,
    description: job.description,
    responsibilities: job.responsibilities,
    skills: job.skills,
    status: job.status,
    featured: job.featured,
    closesAt: toDateInput(job.closesAt),
  };

  return (
    <>
      <AdminPageHeader
        eyebrow="Content"
        title={job.title}
        description={`/${job.slug} · ${job._count.applications} application(s) received · last updated ${formatDate(job.updatedAt)}`}
        actions={
          <>
            {job.status === "PUBLISHED" && (
              <Link
                href={`/jobs/${job.slug}`}
                target="_blank"
                className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 text-[0.8rem] font-semibold text-navy transition-colors hover:bg-slate-50"
              >
                <Icon name="ExternalLink" size={14} />
                View live page
              </Link>
            )}
            <Link
              href="/admin/jobs"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 text-[0.8rem] font-semibold text-navy transition-colors hover:bg-slate-50"
            >
              <Icon name="ArrowLeft" size={14} />
              All postings
            </Link>
          </>
        }
      />

      <div className="px-5 py-6 sm:px-8">
        <AdminCard>
          <div className="p-5 sm:p-6">
            <JobForm values={values} />
          </div>
        </AdminCard>

        {job._count.applications > 0 && (
          <div className="mt-4 rounded-lg border border-slate-200 bg-white px-5 py-4">
            <p className="text-[0.84rem] font-semibold text-navy">
              {job._count.applications} application(s) received for this role
            </p>
            <p className="mt-1 text-[0.79rem] leading-relaxed text-ink-muted">
              Applications are kept when a role is closed or unpublished. Review and update them in the
              applications list.
            </p>
            <Link
              href="/admin/applications"
              className="mt-2.5 inline-flex items-center gap-1 text-[0.79rem] font-semibold text-brand-700 underline decoration-brand-200 underline-offset-2"
            >
              Open applications
              <Icon name="ArrowRight" size={13} />
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
