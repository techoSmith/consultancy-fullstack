import Link from "next/link";
import { AdminCard, AdminNotice, AdminPageHeader, AdminStatCard } from "@/components/admin/ui";
import { Icon } from "@/components/ui/icon";
import { prisma } from "@/lib/prisma";
import { isEmailConfigured } from "@/lib/email";
import { statusClass, statusText } from "@/lib/admin";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Dashboard" };

export default async function AdminDashboardPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const notice = typeof params.notice === "string" ? params.notice : undefined;
  const error = typeof params.error === "string" ? params.error : undefined;

  const [
    totalEnquiries,
    totalCandidates,
    totalApplications,
    totalMessages,
    totalPartners,
    jobCounts,
    recentEnquiries,
    recentApplications,
    recentCandidates,
    pendingEmails,
  ] = await Promise.all([
    prisma.employerEnquiry.count().catch(() => 0),
    prisma.candidate.count().catch(() => 0),
    prisma.application.count().catch(() => 0),
    prisma.contactMessage.count().catch(() => 0),
    prisma.partnership.count().catch(() => 0),
    prisma.job
      .groupBy({ by: ["status"], _count: { _all: true } })
      .catch(() => [] as { status: string; _count: { _all: number } }[]),
    prisma.employerEnquiry.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, companyName: true, status: true, createdAt: true },
    }).catch(() => []),
    prisma.application.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      include: { job: { select: { title: true } } },
    }).catch(() => []),
    prisma.candidate.findMany({
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, fullName: true, preferredRole: true, status: true, createdAt: true },
    }).catch(() => []),
    prisma.emailOutbox.count({ where: { status: "PENDING" } }).catch(() => 0),
  ]);

  const jobStatusCount = (status: string) =>
    jobCounts.find((group) => group.status === status)?._count._all ?? 0;

  const emailReady = isEmailConfigured();

  return (
    <>
      <AdminPageHeader
        eyebrow="Overview"
        title="Dashboard"
        description="Everything submitted through the website, in one place. Counts update as records are worked on."
        actions={
          <>
            <Link
              href="/admin/jobs/new"
              className="inline-flex h-9 items-center gap-1.5 rounded-md bg-brand-600 px-3.5 text-[0.8rem] font-semibold text-white transition-colors hover:bg-brand-700"
            >
              <Icon name="Plus" size={14} />
              New job posting
            </Link>
            <Link
              href="/"
              target="_blank"
              className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3.5 text-[0.8rem] font-semibold text-navy transition-colors hover:bg-slate-50"
            >
              <Icon name="ExternalLink" size={14} />
              View website
            </Link>
          </>
        }
      />

      <AdminNotice notice={notice} error={error} />

      <div className="px-5 py-6 sm:px-8">
        {!emailReady && (
          <div className="mb-6 flex items-start gap-3 rounded-lg border border-amber-300 bg-amber-50 p-4">
            <Icon name="MailOpen" size={17} className="mt-0.5 shrink-0 text-amber-700" />
            <div>
              <p className="text-[0.86rem] font-semibold text-amber-900">
                Email delivery is not configured
              </p>
              <p className="mt-1 text-[0.8rem] leading-relaxed text-amber-800">
                Submissions are being stored correctly, but notification emails are not being sent
                because <span className="font-mono text-[0.76rem]">RESEND_API_KEY</span> and{" "}
                <span className="font-mono text-[0.76rem]">EMAIL_FROM</span> are not set, and no
                internal recipient is configured. Set them in the environment file to enable delivery.
              </p>
            </div>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AdminStatCard
            label="Enquiries"
            value={totalEnquiries}
            hint={`${totalEnquiries} received in total`}
            href="/admin/enquiries"
            icon="Building2"
          />
          <AdminStatCard
            label="Candidates"
            value={totalCandidates}
            hint="Profiles registered through the website"
            href="/admin/candidates"
            icon="UserRound"
          />
          <AdminStatCard
            label="Applications"
            value={totalApplications}
            hint="Applications against published roles"
            href="/admin/applications"
            icon="FileSignature"
          />
          <AdminStatCard
            label="Messages"
            value={totalMessages}
            hint="General contact form submissions"
            href="/admin/contacts"
            icon="Inbox"
          />
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <AdminStatCard
            label="Partnerships"
            value={totalPartners}
            hint="Partner registration enquiries"
            href="/admin/partners"
            icon="Handshake"
          />
          <AdminStatCard
            label="Published roles"
            value={jobStatusCount("PUBLISHED")}
            hint={`${jobStatusCount("DRAFT")} draft · ${jobStatusCount("CLOSED")} closed`}
            href="/admin/jobs"
            icon="Briefcase"
          />
          <AdminStatCard
            label="Queued emails"
            value={pendingEmails}
            hint="Waiting for the email provider"
            href="/admin/emails"
            icon="MailOpen"
          />
          <AdminStatCard
            label="Site content"
            value="Editable"
            hint="Announcement bar, testimonials and service copy"
            href="/admin/settings"
            icon="Settings2"
          />
        </div>

        <div className="mt-6 grid gap-5 lg:grid-cols-3">
          <AdminCard
            title="Latest enquiries"
            action={
              <Link href="/admin/enquiries" className="text-[0.78rem] font-semibold text-brand-700 underline underline-offset-2">
                View all
              </Link>
            }
          >
            {recentEnquiries.length === 0 ? (
              <p className="px-5 py-6 text-[0.82rem] text-ink-muted">No enquiries received yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recentEnquiries.map((enquiry) => (
                  <li key={enquiry.id} className="flex items-center justify-between gap-3 px-5 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-[0.84rem] font-semibold text-navy">{enquiry.companyName}</p>
                      <p className="text-[0.72rem] text-ink-muted">{formatDate(enquiry.createdAt)}</p>
                    </div>
                    <span className={statusClass(enquiry.status)}>{statusText(enquiry.status)}</span>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>

          <AdminCard
            title="Latest applications"
            action={
              <Link href="/admin/applications" className="text-[0.78rem] font-semibold text-brand-700 underline underline-offset-2">
                View all
              </Link>
            }
          >
            {recentApplications.length === 0 ? (
              <p className="px-5 py-6 text-[0.82rem] text-ink-muted">No applications received yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recentApplications.map((application) => (
                  <li key={application.id} className="flex items-center justify-between gap-3 px-5 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-[0.84rem] font-semibold text-navy">
                        {application.fullName}
                      </p>
                      <p className="truncate text-[0.72rem] text-ink-muted">
                        {application.job.title}
                      </p>
                    </div>
                    <span className={statusClass(application.status)}>{statusText(application.status)}</span>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>

          <AdminCard
            title="Latest candidates"
            action={
              <Link href="/admin/candidates" className="text-[0.78rem] font-semibold text-brand-700 underline underline-offset-2">
                View all
              </Link>
            }
          >
            {recentCandidates.length === 0 ? (
              <p className="px-5 py-6 text-[0.82rem] text-ink-muted">No candidates registered yet.</p>
            ) : (
              <ul className="divide-y divide-slate-100">
                {recentCandidates.map((candidate) => (
                  <li key={candidate.id} className="flex items-center justify-between gap-3 px-5 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-[0.84rem] font-semibold text-navy">{candidate.fullName}</p>
                      <p className="truncate text-[0.72rem] text-ink-muted">{candidate.preferredRole}</p>
                    </div>
                    <span className={statusClass(candidate.status)}>{statusText(candidate.status)}</span>
                  </li>
                ))}
              </ul>
            )}
          </AdminCard>
        </div>
      </div>
    </>
  );
}
