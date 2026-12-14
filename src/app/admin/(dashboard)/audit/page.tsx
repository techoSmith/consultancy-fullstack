import { AdminCard, AdminEmptyState, AdminPageHeader, AdminTable, Pagination } from "@/components/admin/ui";
import { prisma } from "@/lib/prisma";
import { getSessionUser } from "@/lib/auth";
import { buildPagination } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Audit log" };

type Search = Record<string, string | string[] | undefined>;

export default async function AuditPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const user = await getSessionUser();

  if (user?.role !== "ADMIN") {
    return (
      <>
        <AdminPageHeader
          eyebrow="System"
          title="Audit log"
          description="Only administrators can view the audit log."
        />
        <div className="px-5 py-6 sm:px-8">
          <AdminCard>
            <AdminEmptyState
              title="Not available"
              message="This area is restricted to administrator accounts."
            />
          </AdminCard>
        </div>
      </>
    );
  }

  const total = await prisma.auditLog.count().catch(() => 0);
  const page = buildPagination(params, total);

  const entries = await prisma.auditLog
    .findMany({
      orderBy: { createdAt: "desc" },
      skip: page.offset,
      take: page.pageSize,
      include: { user: { select: { name: true, email: true } } },
    })
    .catch(() => []);

  return (
    <>
      <AdminPageHeader
        eyebrow="System"
        title="Audit log"
        description="Sign-ins, record changes and downloads recorded for accountability."
      />

      <div className="px-5 py-6 sm:px-8">
        <AdminCard>
          {entries.length === 0 ? (
            <AdminEmptyState
              title="No activity recorded"
              message="Actions taken in the administration area are written here as they happen."
            />
          ) : (
            <>
              <AdminTable headers={["When", "User", "Action", "Record", "Details"]}>
                {entries.map((entry) => (
                  <tr key={entry.id} className="align-top">
                    <td className="whitespace-nowrap px-4 py-3 text-[0.76rem] text-ink-muted">
                      {formatDate(entry.createdAt, true)}
                    </td>
                    <td className="px-4 py-3 text-[0.8rem] text-navy">
                      {entry.user?.email ?? "—"}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-[0.66rem] font-semibold uppercase tracking-[0.08em] text-slate-700 ring-1 ring-slate-200">
                        {entry.action}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-[0.78rem] text-ink-soft">
                      {entry.entity ? `${entry.entity}` : "—"}
                      {entry.entityId && (
                        <p className="font-mono text-[0.68rem] text-ink-muted">{entry.entityId}</p>
                      )}
                    </td>
                    <td className="max-w-sm px-4 py-3 font-mono text-[0.7rem] leading-relaxed text-ink-muted">
                      {entry.metadata ?? "—"}
                    </td>
                  </tr>
                ))}
              </AdminTable>
              <Pagination
                page={page.page}
                pages={page.pages}
                total={total}
                basePath="/admin/audit"
                params={params}
              />
            </>
          )}
        </AdminCard>
      </div>
    </>
  );
}
