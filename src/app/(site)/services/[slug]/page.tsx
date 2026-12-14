import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { services, getService } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import { getServiceOverrides } from "@/lib/settings";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return { title: "Service not found" };

  const overrides = await getServiceOverrides();
  const summary = overrides[slug]?.summary || service.summary;

  return {
    title: service.metaTitle,
    description: summary || service.metaDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: service.metaTitle,
      description: summary,
      url: absoluteUrl(`/services/${service.slug}`),
    },
  };
}

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const overrides = await getServiceOverrides();
  const summary = overrides[service.slug]?.summary || service.summary;
  const overview = overrides[service.slug]?.overview || service.overview;

  const related = services
    .filter((item) => item.slug !== service.slug)
    .sort((a, b) => {
      const aScore = a.category === service.category ? 0 : 1;
      const bScore = b.category === service.category ? 0 : 1;
      return aScore - bScore;
    })
    .slice(0, 4);

  const schema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${service.title} — ${site.name}`,
    description: summary,
    serviceType: service.title,
    provider: { "@type": "Organization", name: site.name, url: site.url },
    areaServed: { "@type": "Country", name: "India" },
    url: absoluteUrl(`/services/${service.slug}`),
  };

  return (
    <>
      <PageHeader
        eyebrow={service.category}
        title={service.title}
        description={summary}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { label: service.title },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/employers#enquiry" variant="light" size="md">
            Discuss a requirement
            <Icon name="ArrowRight" size={15} />
          </ButtonLink>
          <ButtonLink href="/services" variant="outline-light" size="md">
            All services
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_21rem] lg:gap-14">
            <div>
              <Reveal>
                <h2 className="font-display text-[1.4rem] font-semibold text-navy">Service overview</h2>
                <p className="mt-3 text-[0.98rem] leading-relaxed text-ink-soft">{overview}</p>
              </Reveal>

              <Reveal delay={60}>
                <div className="mt-10">
                  <h2 className="font-display text-[1.25rem] font-semibold text-navy">What we provide</h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {service.provides.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 rounded-md border border-line bg-sky-pale px-3.5 py-3 text-[0.85rem] leading-relaxed text-ink-soft"
                      >
                        <Icon name="Check" size={14} className="mt-0.5 shrink-0 text-brand-600" strokeWidth={2.5} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="mt-10 rounded-lg border border-line bg-white p-6 shadow-card">
                  <h2 className="font-display text-[1.15rem] font-semibold text-navy">Who it benefits</h2>
                  <ul className="mt-3.5 space-y-2.5">
                    {service.audience.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-[0.88rem] leading-relaxed text-ink-soft">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <div className="mt-12">
                <h2 className="font-display text-[1.25rem] font-semibold text-navy">Our approach</h2>
                <ol className="mt-5 space-y-0">
                  {service.approach.map((step, index) => (
                    <li key={step.title} className="relative flex gap-4 pb-6 last:pb-0">
                      {index < service.approach.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute left-[15px] top-9 h-[calc(100%-2.25rem)] w-px bg-line"
                        />
                      )}
                      <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-white font-display text-[0.7rem] font-bold text-brand-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="pt-0.5">
                        <h3 className="text-[0.92rem] font-semibold text-navy">{step.title}</h3>
                        <p className="mt-1 text-[0.86rem] leading-relaxed text-ink-soft">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <Reveal>
                <div className="mt-8 border-t border-line pt-8">
                  <h2 className="font-display text-[1.25rem] font-semibold text-navy">
                    Benefits to your business
                  </h2>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {service.benefits.map((benefit) => (
                      <div key={benefit} className="flex items-start gap-2.5">
                        <Icon name="CircleCheck" size={16} className="mt-0.5 shrink-0 text-emerald-600" />
                        <p className="text-[0.86rem] leading-relaxed text-ink-soft">{benefit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <div className="mt-10">
                  <h2 className="font-display text-[1.15rem] font-semibold text-navy">
                    Sectors we hire for
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {industries.slice(0, 8).map((industry) => (
                      <Link
                        key={industry.slug}
                        href={`/industries/${industry.slug}`}
                        className="rounded-full border border-line bg-white px-3 py-1.5 text-[0.76rem] font-medium text-ink-soft transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                      >
                        {industry.name}
                      </Link>
                    ))}
                    <Link
                      href="/industries"
                      className="rounded-full border border-dashed border-navy-200 px-3 py-1.5 text-[0.76rem] font-semibold text-navy hover:bg-sky-pale"
                    >
                      All industries
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-line bg-navy p-6 text-white">
                <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white/10 text-brand-200 ring-1 ring-white/15">
                  <Icon name={service.icon} size={18} />
                </span>
                <h2 className="mt-4 font-display text-[1.08rem] font-semibold text-white">
                  Discuss {service.title.toLowerCase()}
                </h2>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-navy-200">
                  Share the role, location and timeline. We will respond with an approach and an honest
                  view of the market.
                </p>
                <ButtonLink href="/employers#enquiry" variant="light" size="sm" className="mt-4 w-full">
                  Submit a requirement
                </ButtonLink>
                <ButtonLink
                  href="/contact"
                  variant="outline-light"
                  size="sm"
                  className="mt-2 w-full"
                >
                  Contact the team
                </ButtonLink>
                <div className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-[0.75rem] text-navy-300">
                  <p className="flex items-center gap-2">
                    <Icon name="Mail" size={13} className="text-brand-300" />
                    {site.contactReady.email ? site.contact.email : site.placeholderLabels.email}
                  </p>
                  <p className="flex items-center gap-2">
                    <Icon name="Phone" size={13} className="text-brand-300" />
                    {site.contactReady.phone ? site.contact.phone : site.placeholderLabels.phone}
                  </p>
                </div>
              </div>

              <div className="rounded-lg border border-line bg-white p-5">
                <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Related services
                </h2>
                <ul className="mt-3 space-y-2">
                  {related.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/services/${item.slug}`}
                        className="group flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-[0.84rem] text-ink-soft transition-colors hover:bg-sky-pale hover:text-navy"
                      >
                        {item.title}
                        <Icon
                          name="ChevronRight"
                          size={14}
                          className="shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-dashed border-navy-200 bg-sky-pale p-4">
                <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-navy">
                  <Icon name="ShieldCheck" size={15} className="text-brand-700" />
                  Confidentiality
                </p>
                <p className="mt-1.5 text-[0.76rem] leading-relaxed text-ink-muted">
                  Client identity is disclosed to candidates only with written approval. Candidate
                  information is shared only in connection with an active application.
                </p>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Next step"
        title="Ready to start the search?"
        description="A short briefing call is usually enough to tell whether we are the right partner for the role."
        primary={{ href: "/employers#enquiry", label: "Submit a hiring requirement" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
