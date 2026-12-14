import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { getIndustry, industries } from "@/lib/content/industries";
import { services } from "@/lib/content/services";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/utils";

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) return { title: "Industry not found" };

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    alternates: { canonical: `/industries/${industry.slug}` },
    openGraph: {
      title: industry.metaTitle,
      description: industry.metaDescription,
      url: absoluteUrl(`/industries/${industry.slug}`),
    },
  };
}

export default async function IndustryDetailPage({ params }: Params) {
  const { slug } = await params;
  const industry = getIndustry(slug);
  if (!industry) notFound();

  const relatedServices = services.filter((service) =>
    industry.solutions.some((solution) =>
      solution.toLowerCase().startsWith(service.title.toLowerCase()),
    ),
  );

  const otherIndustries = industries.filter((item) => item.slug !== industry.slug).slice(0, 6);

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: industry.metaTitle,
    description: industry.metaDescription,
    url: absoluteUrl(`/industries/${industry.slug}`),
    about: { "@type": "Thing", name: industry.name },
    isPartOf: { "@type": "WebSite", name: site.name, url: site.url },
  };

  return (
    <>
      <PageHeader
        eyebrow="Industry"
        title={`${industry.name} recruitment`}
        description={industry.summary}
        breadcrumbs={[
          { href: "/", label: "Home" },
          { href: "/industries", label: "Industries" },
          { label: industry.name },
        ]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/employers#enquiry" variant="light" size="md">
            Discuss a role
            <Icon name="ArrowRight" size={15} />
          </ButtonLink>
          <ButtonLink href="/industries" variant="outline-light" size="md">
            All industries
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_20rem] lg:gap-14">
            <div>
              <Reveal>
                <div className="flex items-start gap-4">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-sky-soft text-brand-700 ring-1 ring-brand-100">
                    <Icon name={industry.icon} size={22} />
                  </span>
                  <p className="text-[0.98rem] leading-relaxed text-ink-soft">{industry.intro}</p>
                </div>
              </Reveal>

              <Reveal delay={60}>
                <div className="mt-10">
                  <h2 className="font-display text-[1.25rem] font-semibold text-navy">
                    What hiring looks like in this sector
                  </h2>
                  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                    {industry.hiringFocus.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-start gap-2.5 rounded-md border border-line bg-sky-pale px-3.5 py-3 text-[0.85rem] leading-relaxed text-ink-soft"
                      >
                        <Icon name="Check" size={14} className="mt-0.5 shrink-0 text-brand-600" strokeWidth={2.5} />
                        {focus}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <Reveal delay={80}>
                <div className="mt-10">
                  <h2 className="font-display text-[1.25rem] font-semibold text-navy">
                    Roles we typically recruit
                  </h2>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-muted">
                    Indicative role titles. Actual openings depend on live client requirements.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {industry.typicalRoles.map((role) => (
                      <span
                        key={role}
                        className="rounded-full border border-line bg-white px-3 py-1.5 text-[0.78rem] font-medium text-ink-soft"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>

              <div className="mt-10">
                <h2 className="font-display text-[1.25rem] font-semibold text-navy">
                  How we support this sector
                </h2>
                <div className="mt-4 space-y-3">
                  {industry.solutions.map((solution, index) => (
                    <div
                      key={solution}
                      className="flex items-start gap-3 rounded-md border border-line bg-white p-4"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-navy text-[0.68rem] font-bold text-white">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <p className="pt-0.5 text-[0.88rem] leading-relaxed text-ink-soft">{solution}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Reveal>
                <div className="mt-10 border-t border-line pt-8">
                  <h2 className="font-display text-[1.15rem] font-semibold text-navy">
                    Other industries
                  </h2>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {otherIndustries.map((item) => (
                      <Link
                        key={item.slug}
                        href={`/industries/${item.slug}`}
                        className="rounded-full border border-line bg-white px-3 py-1.5 text-[0.76rem] font-medium text-ink-soft transition-colors hover:border-brand-200 hover:bg-brand-50 hover:text-brand-700"
                      >
                        {item.name}
                      </Link>
                    ))}
                    <Link
                      href="/industries"
                      className="rounded-full border border-dashed border-navy-200 px-3 py-1.5 text-[0.76rem] font-semibold text-navy hover:bg-sky-pale"
                    >
                      View all
                    </Link>
                  </div>
                </div>
              </Reveal>
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
              <div className="rounded-lg border border-line bg-navy p-6 text-white">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand-200">
                  Hiring in {industry.name.toLowerCase()}
                </p>
                <h2 className="mt-2 font-display text-[1.08rem] font-semibold text-white">
                  Share the role and location.
                </h2>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-navy-200">
                  We will tell you how the market looks for that profile and what a realistic timeline
                  would be.
                </p>
                <ButtonLink href="/employers#enquiry" variant="light" size="sm" className="mt-4 w-full">
                  Submit a requirement
                </ButtonLink>
                <ButtonLink href="/contact" variant="outline-light" size="sm" className="mt-2 w-full">
                  Contact us
                </ButtonLink>
              </div>

              <div className="rounded-lg border border-line bg-white p-5">
                <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-ink-muted">
                  Recommended services
                </h2>
                <ul className="mt-3 space-y-2">
                  {(relatedServices.length > 0 ? relatedServices : services.slice(0, 3)).map((service) => (
                    <li key={service.slug}>
                      <Link
                        href={`/services/${service.slug}`}
                        className="group flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-[0.84rem] text-ink-soft transition-colors hover:bg-sky-pale hover:text-navy"
                      >
                        {service.title}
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
                  <Icon name="Info" size={15} className="text-brand-700" />
                  About role listings
                </p>
                <p className="mt-1.5 text-[0.76rem] leading-relaxed text-ink-muted">
                  Role titles on this page are examples of the work we recruit for. They are not
                  advertisements for open positions. Current openings are listed on the jobs page.
                </p>
                <Link href="/jobs" className="link-underline mt-2.5 text-[0.76rem]">
                  View current openings
                  <Icon name="ArrowRight" size={12} />
                </Link>
              </div>
            </aside>
          </div>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Next step"
        title={`Hiring for a ${industry.name.toLowerCase()} team?`}
        description="Send us the role profile. We will respond with a search approach and a realistic timeline."
        primary={{ href: "/employers#enquiry", label: "Submit a hiring requirement" }}
        secondary={{ href: "/jobs", label: "View current openings" }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
    </>
  );
}
