import Link from "next/link";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { Icon } from "@/components/ui/icon";
import { Placeholder } from "@/components/ui/badge";
import { Container, Section } from "@/components/ui/section";
import type { LegalDocument } from "@/lib/content/legal";
import { legalSlugs } from "@/lib/content/legal";
import { slugify } from "@/lib/utils";

export { legalSlugs };

export function LegalPage({ doc }: { doc: LegalDocument }) {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title={doc.title}
        description={doc.intro}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { label: doc.title },
        ]}
      />

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-14">
            <aside className="lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-line bg-white p-4">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  On this page
                </p>
                <nav aria-label="Document sections" className="mt-3">
                  <ul className="space-y-1">
                    {doc.sections.map((section, index) => (
                      <li key={section.heading}>
                        <a
                          href={`#${slugify(section.heading)}`}
                          className="group flex items-start gap-2 rounded px-1.5 py-1 text-[0.78rem] leading-snug text-ink-soft transition-colors hover:bg-sky-pale hover:text-navy"
                        >
                          <span className="mt-px font-mono text-[0.66rem] text-ink-muted">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          {section.heading}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                <div className="mt-4 border-t border-line pt-3">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                    Related documents
                  </p>
                  <ul className="mt-2 space-y-1">
                    {legalSlugs
                      .filter((slug) => slug !== doc.slug)
                      .map((slug) => (
                        <li key={slug}>
                          <Link
                            href={`/${slug}`}
                            className="block rounded px-1.5 py-1 text-[0.78rem] text-ink-soft transition-colors hover:bg-sky-pale hover:text-navy"
                          >
                            {legalTitle(slug)}
                          </Link>
                        </li>
                      ))}
                  </ul>
                </div>
              </div>
            </aside>

            <article className="min-w-0">
              <div className="rounded-lg border border-dashed border-amber-300 bg-amber-50/70 p-4 text-sm text-amber-900">
                <p className="flex flex-wrap items-center gap-2 font-semibold">
                  <Icon name="Info" size={15} />
                  Draft for legal review
                  <Placeholder label="Not final" />
                </p>
                <p className="mt-1.5 leading-relaxed text-amber-800">{doc.status}</p>
                <p className="mt-2 text-[0.78rem] leading-relaxed text-amber-800">
                  Entity name, registered address, governing jurisdiction and effective date must be
                  confirmed by the company and reviewed by a qualified legal adviser before this document
                  is relied upon.
                </p>
              </div>

              <div className="mt-8 space-y-9">
                {doc.sections.map((section, index) => (
                  <section key={section.heading} id={slugify(section.heading)} className="scroll-mt-28">
                    <h2 className="flex items-baseline gap-2.5 font-display text-[1.15rem] font-bold text-navy">
                      <span className="font-mono text-[0.7rem] font-semibold text-brand-600">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {section.heading}
                    </h2>
                    <div className="mt-3 space-y-3">
                      {section.paragraphs.map((paragraph, pIndex) => (
                        <p key={pIndex} className="text-[0.92rem] leading-relaxed text-ink-soft">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    {section.bullets && section.bullets.length > 0 && (
                      <ul className="mt-3.5 space-y-2 rounded-lg border border-line bg-sky-pale/60 p-4">
                        {section.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-ink-soft"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}
                  </section>
                ))}
              </div>

              <div className="mt-10 rounded-lg border border-line bg-white p-5">
                <p className="text-[0.85rem] font-semibold text-navy">Questions about this document</p>
                <p className="mt-1.5 text-[0.85rem] leading-relaxed text-ink-soft">
                  Contact us using the details on the{" "}
                  <Link href="/contact" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
                    Contact page
                  </Link>
                  . For candidate data requests, please include the email address you used when you
                  registered so we can locate your record.
                </p>
              </div>

              <p className="mt-6 text-[0.75rem] text-ink-muted">
                This document is provided for information and does not constitute legal advice.
              </p>
            </article>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Need clarification?"
        title="Ask before you submit personal information."
        description="If any part of this document is unclear, contact us and we will explain how your information is handled before you proceed."
        primary={{ href: "/contact", label: "Contact us" }}
        secondary={{ href: "/candidate-consent", label: "Candidate consent" }}
      />
    </>
  );
}

function legalTitle(slug: string) {
  const titles: Record<string, string> = {
    "privacy-policy": "Privacy Policy",
    "terms-and-conditions": "Terms & Conditions",
    "cookie-policy": "Cookie Policy",
    "candidate-consent": "Candidate Data Consent",
  };
  return titles[slug] ?? slug;
}
