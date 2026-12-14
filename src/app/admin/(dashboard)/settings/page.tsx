import { AdminCard, AdminNotice, AdminPageHeader } from "@/components/admin/ui";
import { SettingsForm } from "@/components/admin/settings-form";
import { getServiceOverrides, getSettings } from "@/lib/settings";
import { isEmailConfigured } from "@/lib/email";
import { site } from "@/lib/site";

export const metadata = { title: "Site content" };

export default async function SettingsPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const [settings, overrides] = await Promise.all([getSettings(), getServiceOverrides()]);

  const serviceOverrides: Record<string, { summary: string; overview: string }> = {};
  for (const [slug, value] of Object.entries(overrides)) {
    serviceOverrides[slug] = { summary: value.summary ?? "", overview: value.overview ?? "" };
  }

  return (
    <>
      <AdminPageHeader
        eyebrow="Content"
        title="Site content"
        description="Edit the announcement bar and service copy. Contact details and legal content are managed separately."
      />

      <AdminNotice
        notice={typeof params.notice === "string" ? params.notice : undefined}
        error={typeof params.error === "string" ? params.error : undefined}
      />

      <div className="grid gap-5 px-5 py-6 sm:px-8 lg:grid-cols-[1fr_22rem]">
        <AdminCard>
          <div className="p-5 sm:p-6">
            <SettingsForm
              values={{
                announcementText: settings["announcement.text"] ?? "",
                announcementLinkLabel: settings["announcement.linkLabel"] ?? "",
                announcementLinkHref: settings["announcement.linkHref"] ?? "",
                announcementEnabled: settings["announcement.enabled"] !== "false",
                serviceOverrides,
              }}
            />
          </div>
        </AdminCard>

        <div className="space-y-4">
          <AdminCard title="Contact details" description="Set in the environment file, not here.">
            <dl className="space-y-3 px-5 py-4 text-[0.8rem]">
              {[
                { label: "Email", value: site.contactReady.email ? site.contact.email : site.placeholderLabels.email },
                { label: "Phone", value: site.contactReady.phone ? site.contact.phone : site.placeholderLabels.phone },
                { label: "Address", value: site.contactReady.address ? site.contact.address : site.placeholderLabels.address },
                { label: "Hours", value: site.contactReady.hours ? site.contact.hours : site.placeholderLabels.hours },
              ].map((row) => (
                <div key={row.label}>
                  <dt className="text-[0.68rem] uppercase tracking-[0.12em] text-ink-muted">{row.label}</dt>
                  <dd className="mt-0.5 break-words text-navy">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="border-t border-slate-100 px-5 py-3 text-[0.75rem] leading-relaxed text-ink-muted">
              Update <span className="font-mono text-[0.72rem]">NEXT_PUBLIC_CONTACT_EMAIL</span>,{" "}
              <span className="font-mono text-[0.72rem]">NEXT_PUBLIC_CONTACT_PHONE</span>,{" "}
              <span className="font-mono text-[0.72rem]">NEXT_PUBLIC_CONTACT_ADDRESS</span> and{" "}
              <span className="font-mono text-[0.72rem]">NEXT_PUBLIC_BUSINESS_HOURS</span> in the
              environment file, then redeploy.
            </p>
          </AdminCard>

          <AdminCard title="Email delivery">
            <div className="px-5 py-4 text-[0.8rem]">
              <p
                className={
                  isEmailConfigured()
                    ? "font-semibold text-emerald-700"
                    : "font-semibold text-amber-700"
                }
              >
                {isEmailConfigured()
                  ? "Provider configured"
                  : "Provider not configured"}
              </p>
              <p className="mt-1.5 leading-relaxed text-ink-muted">
                {isEmailConfigured()
                  ? "Notifications are sent through the configured provider and recorded in the email outbox."
                  : "Notifications are queued but not delivered. Set RESEND_API_KEY and EMAIL_FROM in the environment file."}
              </p>
            </div>
          </AdminCard>

          <AdminCard title="Legal pages">
            <div className="px-5 py-4 text-[0.8rem] leading-relaxed text-ink-muted">
              The privacy policy, terms, cookie policy and candidate consent pages are maintained in the
              content files so that legal wording can be reviewed and version-controlled before it is
              published.
            </div>
          </AdminCard>
        </div>
      </div>
    </>
  );
}
