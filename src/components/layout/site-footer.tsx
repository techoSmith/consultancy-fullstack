import Link from "next/link";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { Placeholder } from "@/components/ui/badge";
import { industries } from "@/lib/content/industries";
import { services } from "@/lib/content/services";
import { site } from "@/lib/site";

const legalLinks = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-and-conditions", label: "Terms & Conditions" },
  { href: "/cookie-policy", label: "Cookie Policy" },
  { href: "/candidate-consent", label: "Candidate Data Consent" },
];

const companyLinks = [
  { href: "/about", label: "About Consultancy" },
  { href: "/employers", label: "For Employers" },
  { href: "/candidates", label: "For Candidates" },
  { href: "/jobs", label: "Open Positions" },
  { href: "/partner", label: "Partner With Us" },
  { href: "/contact", label: "Contact Us" },
];

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-navy-800 bg-navy-950 text-navy-100">
      <div className="mx-auto max-w-content px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.35fr_1fr_1fr_1.15fr] lg:gap-10">
          <div>
            <Logo variant="light" />
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-navy-200">
              An IT and Non-IT recruitment, staffing and workforce consultancy working with
              organisations across India to hire deliberately and grow sustainably.
            </p>

            <div className="mt-6 space-y-3 text-[0.85rem]">
              <div className="flex items-start gap-2.5">
                <Icon name="Mail" size={16} className="mt-0.5 shrink-0 text-brand-300" />
                {site.contactReady.email ? (
                  <a href={`mailto:${site.contact.email}`} className="hover:text-white">
                    {site.contact.email}
                  </a>
                ) : (
                  <span className="flex flex-wrap items-center gap-2 text-navy-300">
                    {site.placeholderLabels.email} <Placeholder />
                  </span>
                )}
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="Phone" size={16} className="mt-0.5 shrink-0 text-brand-300" />
                {site.contactReady.phone ? (
                  <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-white">
                    {site.contact.phone}
                  </a>
                ) : (
                  <span className="flex flex-wrap items-center gap-2 text-navy-300">
                    {site.placeholderLabels.phone} <Placeholder />
                  </span>
                )}
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="MapPin" size={16} className="mt-0.5 shrink-0 text-brand-300" />
                {site.contactReady.address ? (
                  <span className="text-navy-200">{site.contact.address}</span>
                ) : (
                  <span className="flex flex-wrap items-center gap-2 text-navy-300">
                    {site.placeholderLabels.address} <Placeholder />
                  </span>
                )}
              </div>
              <div className="flex items-start gap-2.5">
                <Icon name="Clock" size={16} className="mt-0.5 shrink-0 text-brand-300" />
                {site.contactReady.hours ? (
                  <span className="text-navy-200">{site.contact.hours}</span>
                ) : (
                  <span className="flex flex-wrap items-center gap-2 text-navy-300">
                    {site.placeholderLabels.hours} <Placeholder />
                  </span>
                )}
              </div>
            </div>
          </div>

          <FooterColumn title="Services">
            {services.slice(0, 6).map((service) => (
              <FooterLink key={service.slug} href={`/services/${service.slug}`}>
                {service.title}
              </FooterLink>
            ))}
            <FooterLink href="/services" bold>
              All 12 services
            </FooterLink>
          </FooterColumn>

          <FooterColumn title="Industries">
            {industries.slice(0, 6).map((industry) => (
              <FooterLink key={industry.slug} href={`/industries/${industry.slug}`}>
                {industry.name}
              </FooterLink>
            ))}
            <FooterLink href="/industries" bold>
              All 13 industries
            </FooterLink>
          </FooterColumn>

          <FooterColumn title="Company">
            {companyLinks.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {link.label}
              </FooterLink>
            ))}
          </FooterColumn>
        </div>

        <div className="mt-14 flex flex-col gap-5 border-t border-white/10 pt-7 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-[0.78rem] text-navy-300">
            © {year} {site.legalName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[0.78rem] text-navy-300">
            {legalLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="transition-colors hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 max-w-4xl text-[0.72rem] leading-relaxed text-navy-400">
          Consultancy Solutions does not charge candidates for registration, resume submission or
          placement. If anyone requests payment in our name, please report it through the contact
          page. Website content marked as a placeholder is awaiting verified company information.
        </p>
      </div>
    </footer>
  );
}

function FooterColumn({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-200">
        {title}
      </h2>
      <ul className="mt-4 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({
  href,
  children,
  bold,
}: {
  href: string;
  children: React.ReactNode;
  bold?: boolean;
}) {
  return (
    <li>
      <Link
        href={href}
        className={
          bold
            ? "text-[0.83rem] font-semibold text-brand-200 transition-colors hover:text-white"
            : "text-[0.83rem] text-navy-200 transition-colors hover:text-white"
        }
      >
        {children}
      </Link>
    </li>
  );
}
