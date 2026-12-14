import Link from "next/link";
import { AdminCard, AdminEmptyState, AdminNotice, AdminPageHeader, AdminTable, Pagination } from "@/components/admin/ui";
import { SearchBar, StatusSelect } from "@/components/admin/controls";
import { Icon } from "@/components/ui/icon";
import { prisma } from "@/lib/prisma";
import { buildPagination, entityStatuses } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Candidates" };

type Search = Record<string, string | string[] | undefined>;

export default async function CandidatesPage({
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
            { phone: { contains: q } },
            { preferredRole: { contains: q } },
            { preferredLocation: { contains: q } },
          ],
        }
      : {}),
  };

  const total = await prisma.candidate.count({ where }).catch(() => 0);
  const page = buildPagination(params, total);

  const candidates = await prisma.candidate
    .findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: page.offset,
      take: page.pageSize,
    })
    .catch(() => []);

  const returnTo = `/admin/candidates${params.page ? `?page=${params.page}` : ""}`;

  return (
    <>
      <AdminPageHeader
        eyebrow="Talent"
        title="Candidates"
        description="Profiles registered through the candidate form. Resumes are stored privately and can only be opened from this area."
      />

      <AdminNotice
        notice={typeof params.notice === "string" ? params.notice : undefined}
        error={typeof params.error === "string" ? params.error : undefined}
      />

      <div className="px-5 py-6 sm:px-8">
        <SearchBar
          basePath="/admin/candidates"
          params={params}
          placeholder="Search name, email or role"
          filters={[
            { name: "status", label: "Status", options: [...entityStatuses.candidate] },
          ]}
        />

        <div className="mt-4">
          <AdminCard>
            {candidates.length === 0 ? (
              <AdminEmptyState
                title="No candidates found"
                message="Registered candidate profiles appear here once candidates submit the form. Nothing has been submitted yet."
              />
            ) : (
              <>
                <AdminTable headers={["Candidate", "Contact", "Profile", "Resume", "Received", "Status"]}>
                  {candidates.map((candidate) => (
                    <tr key={candidate.id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="text-[0.84rem] font-semibold text-navy">{candidate.fullName}</p>
                        <p className="text-[0.72rem] text-ink-muted">{candidate.location}</p>
                      </td>
                      <td className="px-4 py-3">
                        <a
                          href={`mailto:${candidate.email}`}
                          className="text-[0.8rem] text-brand-700 underline decoration-brand-200 underline-offset-2"
                        >
                          {candidate.email}
                        </a>
                        <p className="text-[0.72rem] text-ink-muted">{candidate.phone}</p>
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-[0.8rem] text-navy">{candidate.preferredRole}</p>
                        <p className="text-[0.72rem] text-ink-muted">
                          {candidate.preferredLocation} · {candidate.experience}
                        </p>
                        <p className="text-[0.72rem] text-ink-muted">{candidate.qualification}</p>
                      </td>
                      <td className="px-4 py-3">
                        {candidate.resumeId ? (
                          <a
                            href={`/api/admin/files/${candidate.resumeId}`}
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
                        {formatDate(candidate.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusSelect
                          entity="candidate"
                          id={candidate.id}
                          current={candidate.status}
                          options={entityStatuses.candidate}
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
                  basePath="/admin/candidates"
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
