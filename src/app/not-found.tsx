import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { NotFoundContent } from "@/components/layout/not-found-content";
import { getSettings } from "@/lib/settings";

/**
 * Global 404 for URLs that match no route. The route-group layout is not applied
 * to unmatched URLs, so the public chrome is rendered here explicitly.
 */
export default async function GlobalNotFound() {
  const settings = await getSettings();
  const announcement = {
    text: settings["announcement.text"] ?? "",
    linkLabel: settings["announcement.linkLabel"] ?? "",
    linkHref: settings["announcement.linkHref"] ?? "/employers#enquiry",
    enabled: settings["announcement.enabled"] !== "false",
  };

  return (
    <>
      <SiteHeader announcement={announcement} />
      <main id="main">
        <NotFoundContent />
      </main>
      <SiteFooter />
    </>
  );
}
