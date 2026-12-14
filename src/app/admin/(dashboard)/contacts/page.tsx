import { AdminCard, AdminEmptyState, AdminNotice, AdminPageHeader, AdminTable, Pagination } from "@/components/admin/ui";
import { SearchBar, StatusSelect } from "@/components/admin/controls";
import { prisma } from "@/lib/prisma";
import { buildPagination, entityStatuses } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Contact messages" };

type Search = Record<string, string | string[] | undefined>;

export default async function ContactsPage({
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
            { subject: { contains: q } },
            { message: { contains: q } },
          ],
        }
      : {}),
  };

  const total = await prisma.contactMessage.count({ where }).catch(() => 0);
  const page = buildPagination(params, total);

  const messages = await prisma.contactMessage
    .findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: page.offset,
      take: page.pageSize,
    })
    .catch(() => []);

  const returnTo = `/admin/contacts${params.page ? `?page=${params.page}` : ""}`;

  return (
    <>
      <AdminPageHeader
        eyebrow="Pipeline"
        title="Contact messages"
        description="General enquiries sent through the contact form, including questions that are not hiring requirements."
      />

      <AdminNotice
        notice={typeof params.notice === "string" ? params.notice : undefined}
        error={typeof params.error === "string" ? params.error : undefined}
      />

      <div className="px-5 py-6 sm:px-8">
        <SearchBar
          basePath="/admin/contacts"
          params={params}
          placeholder="Search name, subject or message"
          filters={[
            { name: "status", label: "Status", options: [...entityStatuses.contactMessage] },
          ]}
        />

        <div className="mt-4">
          <AdminCard>
            {messages.length === 0 ? (
              <AdminEmptyState
                title="No contact messages"
                message="Messages sent through the contact form appear here."
              />
            ) : (
              <>
                <AdminTable headers={["Sender", "Subject", "Message", "Received", "Status"]}>
                  {messages.map((message) => (
                    <tr key={message.id} className="align-top">
                      <td className="px-4 py-3">
                        <p className="text-[0.84rem] font-semibold text-navy">{message.fullName}</p>
                        <a
                          href={`mailto:${message.email}`}
                          className="text-[0.76rem] text-brand-700 underline decoration-brand-200 underline-offset-2"
                        >
                          {message.email}
                        </a>
                        {message.phone && (
                          <p className="text-[0.72rem] text-ink-muted">{message.phone}</p>
                        )}
                        {message.company && (
                          <p className="text-[0.72rem] text-ink-muted">{message.company}</p>
                        )}
                      </td>
                      <td className="px-4 py-3 text-[0.8rem] text-navy">{message.subject}</td>
                      <td className="max-w-sm px-4 py-3">
                        <details>
                          <summary className="cursor-pointer text-[0.78rem] font-semibold text-brand-700">
                            Read message
                          </summary>
                          <p className="mt-2 whitespace-pre-line text-[0.79rem] leading-relaxed text-ink-soft">
                            {message.message}
                          </p>
                        </details>
                      </td>
                      <td className="whitespace-nowrap px-4 py-3 text-[0.76rem] text-ink-muted">
                        {formatDate(message.createdAt)}
                      </td>
                      <td className="px-4 py-3">
                        <StatusSelect
                          entity="contactMessage"
                          id={message.id}
                          current={message.status}
                          options={entityStatuses.contactMessage}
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
                  basePath="/admin/contacts"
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
