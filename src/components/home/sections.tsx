import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading, Container, Eyebrow } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { industries } from "@/lib/content/industries";
import { services } from "@/lib/content/services";
import { companyPillars, processSteps } from "@/lib/content/general";
import { photos, unsplash } from "@/lib/images";

export function AboutIntro() {
  return (
    <Section tone="white">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative">
              <div className="relative aspect-[4/3.4] overflow-hidden rounded-lg bg-navy-100">
                <Image
                  src={unsplash(photos.about, 1100)}
                  alt="A hiring team reviewing candidate profiles together in a meeting room"
                  fill
                  sizes="(max-width: 1024px) 92vw, 46vw"
                  className="object-cover"
                />
              </div>
              <div className="absolute -bottom-6 right-4 w-[15rem] rounded-md border border-line bg-white p-4 shadow-lift sm:right-8">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
                  Our working method
                </p>
                <ol className="mt-2.5 space-y-1.5">
                  {["Brief", "Search", "Shortlist", "Joining"].map((step, index) => (
                    <li key={step} className="flex items-center gap-2 text-[0.78rem] text-ink-soft">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-sky-soft text-[0.6rem] font-bold text-brand-700">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2">
            <Reveal>
              <SectionHeading
                eyebrow="About Consultancy"
                title="A recruitment partner built around clarity, not volume."
                description="Consultancy Solutions works with organisations that need hiring to be predictable. We take the time to understand the role, the team and the market before we begin — because a well-set brief produces better shortlists than a large one."
              />
            </Reveal>

            <Reveal delay={80}>
              <p className="mt-4 max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
                Our work spans technology and business functions, permanent and contract hiring, and
                senior search. Each mandate runs on a documented process with a named consultant and a
                shared view of progress.
              </p>
            </Reveal>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {companyPillars.slice(0, 3).map((pillar, index) => (
                <Reveal key={pillar.title} delay={120 + index * 60}>
                  <div className="h-full border-t-2 border-brand-200 pt-3.5">
                    <Icon name={pillar.icon} size={18} className="text-brand-700" />
                    <p className="mt-2 text-[0.85rem] font-semibold text-navy">{pillar.title}</p>
                    <p className="mt-1 text-[0.76rem] leading-relaxed text-ink-muted">{pillar.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/about" className="link-underline text-[0.88rem]">
                More about our approach
                <Icon name="ArrowRight" size={15} />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function ServicesSection() {
  const featured = services.slice(0, 6);

  return (
    <Section tone="soft">
      <Container>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <SectionHeading
              eyebrow="Our services"
              title="Hiring support for every stage of growth."
              description="From a single specialist hire to a multi-location intake, our services are designed to be combined into the model your organisation actually needs."
            />
          </Reveal>
          <Reveal delay={60} className="shrink-0">
            <ButtonLink href="/services" variant="outline" size="md">
              View all 12 services
              <Icon name="ArrowRight" size={15} />
            </ButtonLink>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((service, index) => (
            <Reveal key={service.slug} delay={index * 50}>
              <Link
                href={`/services/${service.slug}`}
                className="group relative flex h-full flex-col rounded-lg border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 rounded-t-lg bg-brand-600 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                />
                <span className="flex h-11 w-11 items-center justify-center rounded-md bg-sky-soft text-brand-700 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon name={service.icon} size={20} />
                </span>
                <h3 className="mt-5 font-display text-[1.05rem] font-semibold text-navy">
                  {service.title}
                </h3>
                <p className="mt-2 flex-1 text-[0.85rem] leading-relaxed text-ink-soft">{service.summary}</p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-brand-700">
                  Service details
                  <Icon
                    name="ArrowRight"
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={80}>
          <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-lg border border-dashed border-navy-200 bg-white/60 p-5 sm:flex-row sm:items-center">
            <p className="text-[0.88rem] text-ink-soft">
              <span className="font-semibold text-navy">A requirement that does not fit a standard service?</span>{" "}
              We build a recruitment model around your volume, locations and timeline.
            </p>
            <Link href="/services/custom-recruitment-solutions" className="link-underline shrink-0 text-[0.85rem]">
              Custom recruitment solutions
              <Icon name="ArrowRight" size={14} />
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

export function IndustriesSection() {
  return (
    <Section tone="white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Industries"
              title="Sector context changes what good hiring looks like."
              description="A plant supervisor, a branch operations manager and a data engineer are assessed differently. We bring relevant sector context to each brief across thirteen industries."
            />
            <p className="mt-5 max-w-md text-[0.9rem] leading-relaxed text-ink-muted">
              If your industry is not listed, the role may still be within scope — tell us what you are
              hiring for and we will confirm honestly.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/industries" variant="outline" size="md">
                Browse industries
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost" size="md">
                Ask about your sector
                <Icon name="ArrowUpRight" size={15} />
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
            {industries.map((industry, index) => (
              <Reveal key={industry.slug} delay={index * 25}>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="group flex h-full items-start gap-3 bg-white px-4 py-4 transition-colors hover:bg-sky-pale focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded border border-line bg-sky-pale text-brand-700 transition-colors group-hover:border-brand-200 group-hover:bg-white">
                    <Icon name={industry.icon} size={15} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[0.84rem] font-semibold leading-snug text-navy group-hover:text-brand-700">
                      {industry.name}
                    </span>
                    <span className="mt-0.5 block text-[0.72rem] leading-snug text-ink-muted">
                      {industry.summary}
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function WhySection() {
  return (
    <Section tone="pale">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-start lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Why Consultancy"
              title="Reliable hiring starts with fewer assumptions."
              description="We are deliberate about the roles we accept, honest about the market, and accountable for the process from briefing to joining."
            />

            <div className="mt-8 space-y-4">
              {[
                "A documented brief before sourcing begins",
                "Screening notes that explain the trade-offs, not just the highlights",
                "A named consultant accountable for your mandate",
                "Clear reporting on pipeline, interviews and offers",
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                    <Icon name="Check" size={11} strokeWidth={3} />
                  </span>
                  <p className="text-[0.9rem] leading-relaxed text-ink-soft">{item}</p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <ButtonLink href="/about" variant="navy" size="md">
                How we work
                <Icon name="ArrowRight" size={15} />
              </ButtonLink>
            </div>
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-2">
            {companyPillars.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 60}>
                <div className="h-full rounded-lg border border-line bg-white p-5 shadow-card">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-navy text-white">
                    <Icon name={pillar.icon} size={18} />
                  </span>
                  <h3 className="mt-4 font-display text-[0.98rem] font-semibold text-navy">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-[0.83rem] leading-relaxed text-ink-soft">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function ProcessSection() {
  return (
    <Section tone="navy" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />
      <Container className="relative">
        <div className="max-w-2xl">
          <Reveal>
            <Eyebrow tone="light">Our process</Eyebrow>
            <h2 className="mt-4 font-display text-display-md font-bold text-white">
              Six steps from brief to joining.
            </h2>
            <p className="mt-4 text-[1rem] leading-relaxed text-navy-100">
              The process is the same whether you are hiring one specialist or a cohort of fifty. What
              changes is the search strategy, the screening depth and the review cadence.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-lg border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((step, index) => (
            <Reveal key={step.step} delay={index * 40}>
              <div className="h-full bg-navy p-6 transition-colors hover:bg-navy-800">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[0.8rem] font-bold tracking-[0.12em] text-brand-300">
                    {step.step}
                  </span>
                  {index < processSteps.length - 1 && (
                    <Icon name="ArrowRight" size={14} className="text-navy-500" />
                  )}
                </div>
                <h3 className="mt-4 font-display text-[1rem] font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-navy-200">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
