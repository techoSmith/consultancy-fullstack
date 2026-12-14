import Link from "next/link";
import { AdminCard, AdminEmptyState, AdminNotice, AdminPageHeader, AdminTable, Pagination } from "@/components/admin/ui";
import { ConfirmSubmit } from "@/components/admin/confirm-submit";
import { SearchBar, StatusSelect } from "@/components/admin/controls";
import { Icon } from "@/components/ui/icon";
import { deleteJobAction } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { buildPagination, entityStatuses } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Job postings" };

type Search = Record<string, string | string[] | undefined>;

export default async function AdminJobsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const user = await getSessionUser();
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const status = typeof params.status === "string" ? params.status : "";

  const where = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q } },
            { slug: { contains: q } },
            { industry: { contains: q } },
            { location: { contains: q } },
          ],
        }
      : {}),
  };

  const total = await prisma.job.count({ where }).catch(() => 0);
  const page = buildPagination(params, total);

  const jobs = await prisma.job
    .findMany({
      where,
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      skip: page.offset,
      take: page.pageSize,
      include: { _count: { select: { applications: true } } },
    })
    .catch(() => []);

  const returnTo = `/admin/jobs${params.page ? `?page=${params.page}` : ""}`;

  return (
    <>
      <AdminPageHeader
        eyebrow="Content"
        title="Job postings"
        description="Create roles, publish them to the public jobs page and close them when the requirement is filled. Draft roles are never visible publicly."
        actions={
          <Link
            href="/admin/jobs/new"
            className="inline-flex h-9 items-center gap-1.5 rounded-md bg-brand-600 px-3.5 text-[0.8rem] font-semibold text-white transition-colors hover:bg-brand-700"
          >
            <Icon name="Plus" size={14} />
            New job posting
          </Link>
        }
      />

      <AdminNotice
        notice={typeof params.notice === "string" ? params.notice : undefined}
        error={typeof params.error === "string" ? params.error : undefined}
      />

      <div className="px-5 py-6 sm:px-8">
        <SearchBar
          basePath="/admin/jobs"
          params={params}
          placeholder="Search title, slug or location"
          filters={[{ name: "status", label: "Status", options: [...entityStatuses.job] }]}
        />

        <div className="mt-4">
          <AdminCard>
            {jobs.length === 0 ? (
              <AdminEmptyState
                title="No roles found"
                message="Create a job posting to publish an opening on the website. Draft roles stay private until you publish them."
                action={
                  <Link
                    href="/admin/jobs/new"
                    className="inline-flex h-9 items-center gap-1.5 rounded-md bg-brand-600 px-3.5 text-[0.8rem] font-semibold text-white transition-colors hover:bg-brand-700"
                  >
                    <Icon name="Plus" size={14} />
                    New job posting
                  </Link>
                }
              />
            ) : (
              <>
                <AdminTable
                  headers={["Role", "Details", "Applications", "Published", "Status", "Actions"]}
                >
                  {jobs.map((job) => (
                    <tr key={job.id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="text-[0.84rem] font-semibold text-navy">{job.title}</p>
                        <p className="font-mono text-[0.68rem] text-ink-muted">/{job.slug}</p>
                        {job.featured && (
                          <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-brand-50 px-2 py-0.5 text-[0.62rem] font-semibold uppercase tracking-[0.08em] text-brand-700 ring-1 ring-brand-200">
                            <Icon name="Star" size={10} />
                            Featured
                          </span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[0.78rem] text-ink-soft">
                        <p>{job.industry}</p>
                        <p className="text-ink-muted">
                          {job.location} · {job.workMode}
                        </p>
                        <p className="text-ink-muted">{job.employmentType}</p>
                      </td>
                      <td className="px-4 py-3 text-[0.8rem] text-navy">
                        {job._count.applications}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-[0.76rem] text-ink-muted">
                        {job.publishedAt ? formatDate(job.publishedAt) : "—"}
                        {job.closesAt && (
                          <p className="mt-0.5">Closes {formatDate(job.closesAt)}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <StatusSelect
                          entity="job"
                          id={job.id}
                          current={job.status}
                          options={entityStatuses.job}
                          returnTo={returnTo}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <Link
                            href={`/admin/jobs/${job.id}`}
                            className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 px-2.5 text-[0.74rem] font-semibold text-navy transition-colors hover:bg-slate-50"
                          >
                            <Icon name="Pencil" size={12} />
                            Edit
                          </Link>
                          {job.status === "PUBLISHED" && (
                            <Link
                              href={`/jobs/${job.slug}`}
                              target="_blank"
                              className="inline-flex h-8 items-center gap-1 rounded-md border border-slate-200 px-2.5 text-[0.74rem] font-semibold text-navy transition-colors hover:bg-slate-50"
                            >
                              <Icon name="ExternalLink" size={12} />
                              View
                            </Link>
                          )}
                          {user?.role === "ADMIN" && (
                            <form action={deleteJobAction}>
                              <input type="hidden" name="id" value={job.id} />
                              <input type="hidden" name="returnTo" value={returnTo} />
                              <ConfirmSubmit message={`Delete "${job.title}"? This cannot be undone.`}>
                                Delete
                              </ConfirmSubmit>
                            </form>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </AdminTable>
                <Pagination
                  page={page.page}
                  pages={page.pages}
                  total={total}
                  basePath="/admin/jobs"
                  params={params}
                />
              </>
            )}
          </AdminCard>
        </div>
      </div>
    </>
  );
}
