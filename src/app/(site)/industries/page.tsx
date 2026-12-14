import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { industries } from "@/lib/content/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Consultancy Solutions recruits across IT, ITES, banking, healthcare, manufacturing, engineering, education, retail, telecom, logistics, BPO, sales and hospitality.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Industries"
        title="Sector-aware hiring across thirteen industries."
        description="Hiring needs differ by sector, location and shift structure. We bring relevant market context to every brief instead of applying a single template across industries."
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "Industries" }]}
      />

      <Section tone="white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Industry directory"
              title="Find the context closest to your requirement."
              description="Each page outlines the roles we typically see in that sector and how our services are applied. If your industry is not listed, ask us — the role may still be within scope."
            />
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={index * 30}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                >
                  <div className="flex items-start justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-md bg-sky-soft text-brand-700 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                      <Icon name={industry.icon} size={20} />
                    </span>
                    <Icon
                      name="ArrowUpRight"
                      size={17}
                      className="text-ink-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand-700"
                    />
                  </div>
                  <h2 className="mt-5 font-display text-[1.02rem] font-semibold text-navy">
                    {industry.name}
                  </h2>
                  <p className="mt-2 flex-1 text-[0.84rem] leading-relaxed text-ink-soft">
                    {industry.summary}
                  </p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {industry.hiringFocus.slice(0, 2).map((focus) => (
                      <li
                        key={focus}
                        className="rounded border border-line bg-sky-pale px-2 py-0.5 text-[0.66rem] font-medium text-ink-muted"
                      >
                        {focus}
                      </li>
                    ))}
                  </ul>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-lg border border-line bg-sky-pale p-6 sm:flex-row sm:items-center">
              <div>
                <p className="text-[0.9rem] font-semibold text-navy">Do not see your industry?</p>
                <p className="mt-1 max-w-xl text-[0.84rem] leading-relaxed text-ink-soft">
                  We assess each mandate individually. Tell us the role and sector, and we will confirm
                  whether we can support it before you commit time to a conversation.
                </p>
              </div>
              <Link href="/contact" className="link-underline shrink-0 text-[0.85rem]">
                Ask about your sector
                <Icon name="ArrowRight" size={14} />
              </Link>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Hiring in a specific sector?"
        title="Start with the role, not the industry label."
        description="Share the position, location and experience level. We will map it to the right search strategy."
        primary={{ href: "/employers#enquiry", label: "Submit a hiring requirement" }}
        secondary={{ href: "/services", label: "Explore services" }}
      />
    </>
  );
}
