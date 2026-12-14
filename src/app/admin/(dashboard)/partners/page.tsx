import { AdminCard, AdminEmptyState, AdminNotice, AdminPageHeader, AdminTable, Pagination } from "@/components/admin/ui";
import { SearchBar, StatusSelect } from "@/components/admin/controls";
import { prisma } from "@/lib/prisma";
import { buildPagination, entityStatuses } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Partnerships" };

type Search = Record<string, string | string[] | undefined>;

export default async function PartnershipsPage({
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
            { organisation: { contains: q } },
            { partnerType: { contains: q } },
          ],
        }
      : {}),
  };

  const total = await prisma.partnership.count({ where }).catch(() => 0);
  const page = buildPagination(params, total);

  const partnerships = await prisma.partnership
    .findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: page.offset,
      take: page.pageSize,
    })
    .catch(() => []);

  const returnTo = `/admin/partners${params.page ? `?page=${params.page}` : ""}`;

  return (
    <>
      <AdminPageHeader
        eyebrow="Pipeline"
        title="Partnership enquiries"
        description="Interest registered by recruiters, agencies, freelance talent partners and referral partners."
      />

      <AdminNotice
        notice={typeof params.notice === "string" ? params.notice : undefined}
        error={typeof params.error === "string" ? params.error : undefined}
      />

      <div className="px-5 py-6 sm:px-8">
        <SearchBar
          basePath="/admin/partners"
          params={params}
          placeholder="Search name, organisation or email"
          filters={[
            { name: "status", label: "Status", options: [...entityStatuses.partnership] },
          ]}
        />

        <div className="mt-4">
          <AdminCard>
            {partnerships.length === 0 ? (
              <AdminEmptyState
                title="No partnership enquiries"
                message="Partner interest submitted through the website appears here."
              />
            ) : (
              <>
                <AdminTable headers={["Partner", "Type", "Experience", "Notes", "Received", "Status"]}>
                  {partnerships.map((partnership) => (
                    <tr key={partnership.id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="text-[0.84rem] font-semibold text-navy">{partnership.fullName}</p>
                        <a
                          href={`mailto:${partnership.email}`}
                          className="text-[0.76rem] text-brand-700 underline decoration-brand-200 underline-offset-2"
                        >
                          {partnership.email}
                        </a>
                        <p className="text-[0.72rem] text-ink-muted">{partnership.phone}</p>
                      </td>
                      <td className="px-4 py-3 text-[0.8rem] text-navy">{partnership.partnerType}</td>
                      <td className="px-4 py-3 text-[0.78rem] text-ink-soft">
                        {partnership.experience ?? "—"}
                        {partnership.organisation && (
                          <p className="mt-0.5 text-[0.72rem] text-ink-muted">
                            {partnership.organisation}
                          </p>
                        )}
                      </td>
                      <td className="max-w-sm px-4 py-3">
                        {partnership.message ? (
                          <details>
                            <summary className="cursor-pointer text-[0.78rem] font-semibold text-brand-700">
                              View notes
                            </summary>
                            <p className="mt-2 whitespace-pre-line text-[0.79rem] leading-relaxed text-ink-soft">
                              {partnership.message}
                            </p>
                          </details>
                        ) : (
                          <span className="text-[0.75rem] text-ink-muted">No notes</span>
                        )}
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-[0.76rem] text-ink-muted">
                        {formatDate(partnership.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusSelect
                          entity="partnership"
                          id={partnership.id}
                          current={partnership.status}
                          options={entityStatuses.partnership}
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
                  basePath="/admin/partners"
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
