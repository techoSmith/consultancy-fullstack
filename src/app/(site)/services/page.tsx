import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, CtaBand } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { services, serviceCategories } from "@/lib/content/services";

export const metadata: Metadata = {
  title: "Recruitment, Staffing and HR Services",
  description:
    "Explore Consultancy Solutions' recruitment services: IT and Non-IT recruitment, executive search, permanent and contract staffing, volume hiring, RPO and HR consulting.",
  alternates: { canonical: "/services" },
};

const engagementModels = [
  {
    title: "Contingency search",
    text: "Suitable for many mid-level roles where the brief is clear and the market has reasonable depth. Fees are linked to a successful joining.",
    icon: "Search",
  },
  {
    title: "Retained search",
    text: "For confidential, senior or niche mandates that need dedicated research and market mapping before candidates are approached.",
    icon: "Target",
  },
  {
    title: "Contract & temporary",
    text: "For project-based, interim or seasonal requirements with a defined duration and transparent engagement terms.",
    icon: "FileClock",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Our services"
        title="Recruitment and workforce services built around the role, not a template."
        description="Twelve service areas that can be used individually or combined into a single hiring model. Every engagement begins with a conversation about the role, the timeline and what is realistically achievable."
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "Services" }]}
      >
        <div className="flex flex-wrap gap-2">
          {serviceCategories.slice(1).map((category) => (
            <span
              key={category}
              className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-[0.72rem] font-medium text-navy-100"
            >
              {category}
            </span>
          ))}
        </div>
      </PageHeader>

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Service directory"
                title="Choose the model that fits the requirement."
                description="Most clients start with one role and expand into a broader engagement. We are equally comfortable running a single search or a continuous hiring operation."
              />
              <div className="mt-7 rounded-lg border border-line bg-sky-pale p-5">
                <p className="text-[0.8rem] font-semibold text-navy">Not sure which service you need?</p>
                <p className="mt-1 text-[0.8rem] leading-relaxed text-ink-muted">
                  Share the role and timeline. We will recommend an approach and explain the trade-offs
                  before any engagement begins.
                </p>
                <ButtonLink href="/contact" size="sm" className="mt-4">
                  Ask a question
                </ButtonLink>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((service, index) => (
                <Reveal key={service.slug} delay={index * 30}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="group flex h-full flex-col rounded-lg border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-soft text-brand-700 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                        <Icon name={service.icon} size={18} />
                      </span>
                      <span className="text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
                        {service.category}
                      </span>
                    </div>
                    <h3 className="mt-4 font-display text-[0.98rem] font-semibold text-navy">
                      {service.title}
                    </h3>
                    <p className="mt-1.5 flex-1 text-[0.82rem] leading-relaxed text-ink-soft">
                      {service.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-brand-700">
                      View service
                      <Icon name="ArrowRight" size={13} className="transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="soft" spacing="compact">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Engagement models"
              title="How engagements are structured."
              description="The commercial model should follow the difficulty of the search, not a fixed template. We agree the model before work starts."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {engagementModels.map((model, index) => (
              <Reveal key={model.title} delay={index * 70}>
                <div className="h-full rounded-lg border border-line bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-navy text-white">
                    <Icon name={model.icon} size={18} />
                  </span>
                  <h3 className="mt-4 font-display text-[1rem] font-semibold text-navy">{model.title}</h3>
                  <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-soft">{model.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-[0.78rem] text-ink-muted">
            Specific fee percentages and payment terms are shared in a written proposal. No commercial
            terms are published on this website.
          </p>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Next step"
        title="Send us the role. We will send back a plan."
        description="Tell us what you are hiring for, the location and the timeline. If we are not the right partner for the mandate, we will say so."
        primary={{ href: "/employers#enquiry", label: "Submit a hiring requirement" }}
        secondary={{ href: "/contact", label: "Talk to us first" }}
      />
    </>
  );
}
