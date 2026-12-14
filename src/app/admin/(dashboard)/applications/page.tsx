import { AdminCard, AdminEmptyState, AdminNotice, AdminPageHeader, AdminTable, Pagination } from "@/components/admin/ui";
import { SearchBar, StatusSelect } from "@/components/admin/controls";
import { Icon } from "@/components/ui/icon";
import { prisma } from "@/lib/prisma";
import { buildPagination, entityStatuses } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Applications" };

type Search = Record<string, string | string[] | undefined>;

export default async function ApplicationsPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const q = typeof params.q === "string" ? params.q.trim() : "";
  const status = typeof params.status === "string" ? params.status : "";

  const where = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { fullName: { contains: q } },
            { email: { contains: q } },
            { coverNote: { contains: q } },
            { job: { title: { contains: q } } },
          ],
        }
      : {}),
  };

  const total = await prisma.application.count({ where }).catch(() => 0);
  const page = buildPagination(params, total);

  const applications = await prisma.application
    .findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: page.offset,
      take: page.pageSize,
      include: { job: { select: { title: true, slug: true, status: true } } },
    })
    .catch(() => []);

  const returnTo = `/admin/applications${params.page ? `?page=${params.page}` : ""}`;

  return (
    <>
      <AdminPageHeader
        eyebrow="Talent"
        title="Applications"
        description="Applications submitted against published job postings. Moving a role to closed does not remove the applications already received."
      />

      <AdminNotice
        notice={typeof params.notice === "string" ? params.notice : undefined}
        error={typeof params.error === "string" ? params.error : undefined}
      />

      <div className="px-5 py-6 sm:px-8">
        <SearchBar
          basePath="/admin/applications"
          params={params}
          placeholder="Search candidate or role"
          filters={[
            { name: "status", label: "Status", options: [...entityStatuses.application] },
          ]}
        />

        <div className="mt-4">
          <AdminCard>
            {applications.length === 0 ? (
              <AdminEmptyState
                title="No applications found"
                message="Applications appear here once a role is published on the website and candidates apply."
              />
            ) : (
              <>
                <AdminTable headers={["Role", "Candidate", "Contact", "Resume", "Received", "Status"]}>
                  {applications.map((application) => (
                    <tr key={application.id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="text-[0.84rem] font-semibold text-navy">{application.job.title}</p>
                        <p className="text-[0.72rem] text-ink-muted">
                          Role status: {application.job.status}
                        </p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-[0.82rem] font-medium text-navy">{application.fullName}</p>
                        {application.location && (
                          <p className="text-[0.72rem] text-ink-muted">{application.location}</p>
                        )}
                        {application.experience && (
                          <p className="text-[0.72rem] text-ink-muted">{application.experience}</p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <a
                          href={`mailto:${application.email}`}
                          className="text-[0.8rem] text-brand-700 underline decoration-brand-200 underline-offset-2"
                        >
                          {application.email}
                        </a>
                        <p className="text-[0.72rem] text-ink-muted">{application.phone}</p>
                        {application.coverNote && (
                          <details className="mt-1">
                            <summary className="cursor-pointer text-[0.72rem] font-semibold text-brand-700">
                              Note
                            </summary>
                            <p className="mt-1 whitespace-pre-line text-[0.75rem] leading-relaxed text-ink-muted">
                              {application.coverNote}
                            </p>
                          </details>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {application.resumeId ? (
                          <a
                            href={`/api/admin/files/${application.resumeId}`}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-2 py-1 text-[0.74rem] font-semibold text-navy transition-colors hover:bg-slate-50"
                          >
                            <Icon name="Download" size={12} />
                            Resume
                          </a>
                        ) : (
                          <span className="text-[0.74rem] text-ink-muted">Not attached</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-[0.76rem] text-ink-muted">
                        {formatDate(application.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusSelect
                          entity="application"
                          id={application.id}
                          current={application.status}
                          options={entityStatuses.application}
                          returnTo={returnTo}
                        />
                      </td>
                    </tr>
                  ))}
                </AdminTable>
                <Pagination
                  page={page.page}
                  pages={page.pages}
                  total={total}
                  basePath="/admin/applications"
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
