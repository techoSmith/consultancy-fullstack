import Link from "next/link";
import { AdminCard, AdminEmptyState, AdminNotice, AdminPageHeader, AdminTable, Pagination } from "@/components/admin/ui";
import { SearchBar, StatusSelect } from "@/components/admin/controls";
import { Icon } from "@/components/ui/icon";
import { prisma } from "@/lib/prisma";
import { buildPagination, entityStatuses } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Employer enquiries" };

type Search = Record<string, string | string[] | undefined>;

export default async function EnquiriesPage({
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
            { companyName: { contains: q } },
            { contactPerson: { contains: q } },
            { email: { contains: q } },
            { industry: { contains: q } },
          ],
        }
      : {}),
  };

  const total = await prisma.employerEnquiry.count({ where }).catch(() => 0);
  const page = buildPagination(params, total);

  const enquiries = await prisma.employerEnquiry
    .findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: page.offset,
      take: page.pageSize,
    })
    .catch(() => []);

  const returnTo = `/admin/enquiries${params.page ? `?page=${params.page}` : ""}`;

  return (
    <>
      <AdminPageHeader
        eyebrow="Pipeline"
        title="Employer enquiries"
        description="Hiring requirements submitted through the website. Update the status as each enquiry progresses."
        actions={
          <Link
            href="/admin/contacts"
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 text-[0.8rem] font-semibold text-navy transition-colors hover:bg-slate-50"
          >
            <Icon name="Inbox" size={14} />
            Contact messages
          </Link>
        }
      />

      <AdminNotice
        notice={typeof params.notice === "string" ? params.notice : undefined}
        error={typeof params.error === "string" ? params.error : undefined}
      />

      <div className="px-5 py-6 sm:px-8">
        <SearchBar
          basePath="/admin/enquiries"
          params={params}
          placeholder="Search company, contact or email"
          filters={[
            { name: "status", label: "Status", options: [...entityStatuses.employerEnquiry] },
          ]}
        />

        <div className="mt-4">
          <AdminCard>
            {enquiries.length === 0 ? (
              <AdminEmptyState
                title="No enquiries found"
                message="Employer enquiries submitted through the website appear here. There is nothing to review at the moment."
              />
            ) : (
              <>
                <AdminTable
                  headers={["Company", "Contact", "Requirement", "Received", "Status"]}
                >
                  {enquiries.map((enquiry) => (
                    <tr key={enquiry.id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="text-[0.84rem] font-semibold text-navy">{enquiry.companyName}</p>
                        <p className="text-[0.72rem] text-ink-muted">{enquiry.industry}</p>
                        {enquiry.positions && (
                          <p className="mt-0.5 text-[0.7rem] text-ink-muted">
                            {enquiry.positions} position(s)
                          </p>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <p className="text-[0.82rem] text-navy">{enquiry.contactPerson}</p>
                        <a
                          href={`mailto:${enquiry.email}`}
                          className="text-[0.74rem] text-brand-700 underline decoration-brand-200 underline-offset-2"
                        >
                          {enquiry.email}
                        </a>
                        <p className="text-[0.72rem] text-ink-muted">{enquiry.phone}</p>
                      </td>
                      <td className="max-w-sm px-4 py-3">
                        <details>
                          <summary className="cursor-pointer text-[0.78rem] font-semibold text-brand-700">
                            View requirement
                          </summary>
                          <p className="mt-2 whitespace-pre-line text-[0.79rem] leading-relaxed text-ink-soft">
                            {enquiry.hiringRequirements}
                          </p>
                          {enquiry.message && (
                            <p className="mt-2 whitespace-pre-line border-t border-slate-100 pt-2 text-[0.76rem] leading-relaxed text-ink-muted">
                              {enquiry.message}
                            </p>
                          )}
                          {enquiry.employmentType && (
                            <p className="mt-2 text-[0.72rem] text-ink-muted">
                              Employment type: {enquiry.employmentType}
                            </p>
                          )}
                        </details>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-[0.76rem] text-ink-muted">
                        {formatDate(enquiry.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusSelect
                          entity="employerEnquiry"
                          id={enquiry.id}
                          current={enquiry.status}
                          options={entityStatuses.employerEnquiry}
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
                  basePath="/admin/enquiries"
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
