import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { EmployerEnquiryForm } from "@/components/forms/employer-enquiry-form";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { employerBenefits, employerFaqs, processSteps } from "@/lib/content/general";
import { services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import { photos, unsplash } from "@/lib/images";
import { site } from "@/lib/site";
import { employmentTypes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Hire Talent | Employer Recruitment Services",
  description:
    "Share a hiring requirement with Consultancy Solutions. IT and Non-IT recruitment, permanent and contract staffing, executive search and volume hiring across India.",
  alternates: { canonical: "/employers" },
};

const coreServices = [
  "it-recruitment",
  "non-it-recruitment",
  "executive-search",
  "permanent-staffing",
  "contract-staffing",
  "bulk-volume-hiring",
];

const roleFamilies = [
  { group: "Technology", roles: "Engineering, data, cloud, DevOps, QA, security, product" },
  { group: "Business functions", roles: "Finance, operations, HR, sales, marketing, administration" },
  { group: "Leadership", roles: "Functional heads, practice leaders, plant and branch leadership" },
  { group: "Support operations", roles: "Customer support, back office, warehouse, field operations" },
];

export default function EmployersPage() {
  const featured = coreServices
    .map((slug) => services.find((service) => service.slug === slug))
    .filter((service): service is (typeof services)[number] => Boolean(service));

  return (
    <>
      <PageHeader
        eyebrow="For employers"
        title="Hire with a partner who tells you what the market will actually give you."
        description="Share a role, a volume requirement or a full hiring plan. We will respond with a clear approach, a realistic timeline and the trade-offs you need to decide on."
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "For Employers" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#enquiry" variant="light" size="md">
            Submit a hiring requirement
            <Icon name="ArrowRight" size={15} />
          </ButtonLink>
          <ButtonLink href="/jobs" variant="outline-light" size="md">
            Current openings
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Solving the hiring problem"
                title="Most hiring delays start before the first candidate is sourced."
                description="An unclear brief, an unrealistic salary band or a slow interview loop will slow any search. We address those first, then run the search with a documented plan."
              />
              <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-ink-soft">
                <p>
                  We work as an extension of your hiring team. That means honest calibration
                  conversations, candidates who understand the role before they interview, and a
                  shortlist you can compare on a consistent basis.
                </p>
                <p>
                  Whether you need one senior specialist or a fifty-person intake, the process is
                  designed around your decision timeline — not ours.
                </p>
              </div>

              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {[
                  "Single point of contact",
                  "Calibration before sourcing",
                  "Structured screening notes",
                  "Written engagement terms",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 text-[0.85rem] text-ink-soft">
                    <Icon name="Check" size={14} className="shrink-0 text-brand-600" strokeWidth={2.5} />
                    {item}
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <ButtonLink href="#enquiry" size="md">
                  Start with a requirement
                </ButtonLink>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <div className="relative">
                <div className="relative aspect-[4/3.5] overflow-hidden rounded-lg bg-navy-100">
                  <Image
                    src={unsplash(photos.employers, 1100)}
                    alt="Two business professionals shaking hands after a successful hiring conversation"
                    fill
                    sizes="(max-width: 1024px) 92vw, 44vw"
                    className="object-cover"
                  />
                </div>
                <div className="absolute -bottom-5 left-4 right-4 rounded-md border border-line bg-white p-4 shadow-lift sm:left-6 sm:right-auto sm:w-[19rem]">
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
                    What we need from you
                  </p>
                  <ul className="mt-2 space-y-1.5">
                    {["The role and reporting line", "Location and work mode", "Compensation range", "Interview process"].map(
                      (item) => (
                        <li key={item} className="flex items-center gap-2 text-[0.78rem] text-ink-soft">
                          <span className="h-1 w-1 rounded-full bg-brand-500" aria-hidden="true" />
                          {item}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <Reveal>
              <SectionHeading
                eyebrow="Recruitment solutions"
                title="Choose the engagement that fits the requirement."
                description="Services can be combined. A single intake might include permanent hires, two contract roles and an executive search."
              />
            </Reveal>
            <Reveal delay={60} className="shrink-0">
              <ButtonLink href="/services" variant="outline" size="md">
                All 12 services
              </ButtonLink>
            </Reveal>
          </div>

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((service, index) => (
              <Reveal key={service.slug} delay={index * 40}>
                <Link
                  href={`/services/${service.slug}`}
                  className="group flex h-full flex-col rounded-lg border border-line bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-soft text-brand-700 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                    <Icon name={service.icon} size={18} />
                  </span>
                  <h3 className="mt-4 font-display text-[0.98rem] font-semibold text-navy">{service.title}</h3>
                  <p className="mt-1.5 flex-1 text-[0.82rem] leading-relaxed text-ink-soft">{service.summary}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-[0.76rem] font-semibold text-brand-700">
                    Learn more
                    <Icon name="ArrowRight" size={13} className="transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <Reveal>
            <p className="mt-6 text-[0.8rem] text-ink-muted">
              Engagement models include contingency, retained and contract hiring. Commercial terms are
              shared in a written proposal — not published on this page.
            </p>
          </Reveal>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Why partner with us"
                title="The value is in the process, not the pitch."
                description="You are buying judgement, communication and follow-through. Everything else — sourcing tools, job boards, databases — is a commodity."
              />
              <div className="mt-7 rounded-lg border border-line bg-navy p-5 text-white">
                <p className="flex items-center gap-2 text-[0.8rem] font-semibold">
                  <Icon name="ShieldCheck" size={16} className="text-brand-300" />
                  Confidential mandates
                </p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-navy-200">
                  Replacement hiring and leadership searches can be run under restricted access. Client
                  identity is disclosed to candidates only with written approval.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-5 sm:grid-cols-2">
              {employerBenefits.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * 50}>
                  <div className="h-full rounded-lg border border-line bg-white p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-soft text-brand-700">
                      <Icon name={benefit.icon} size={18} />
                    </span>
                    <h3 className="mt-4 text-[0.93rem] font-semibold text-navy">{benefit.title}</h3>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-soft">{benefit.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="pale" spacing="compact">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Hiring process"
              title="From first conversation to confirmed joining."
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 40}>
                <div className="flex h-full gap-3 rounded-lg border border-line bg-white p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-50 font-display text-[0.68rem] font-bold text-brand-700 ring-1 ring-brand-100">
                    {step.step}
                  </span>
                  <div>
                    <h3 className="text-[0.88rem] font-semibold text-navy">{step.title}</h3>
                    <p className="mt-1 text-[0.79rem] leading-relaxed text-ink-muted">{step.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            <Reveal>
              <SectionHeading
                eyebrow="Roles we support"
                title="Functions and industries covered."
                description="Our reach spans the functions below. If a role is outside our experience, we will say so before taking the mandate."
              />
              <div className="mt-6 overflow-hidden rounded-lg border border-line">
                {roleFamilies.map((family) => (
                  <div key={family.group} className="grid gap-1 border-b border-line px-4 py-3 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:gap-4">
                    <p className="text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-brand-700">
                      {family.group}
                    </p>
                    <p className="text-[0.83rem] leading-relaxed text-ink-soft">{family.roles}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[0.75rem] text-ink-muted">
                Employment types supported: {employmentTypes.filter((type) => type !== "Any").join(", ")}.
              </p>
            </Reveal>

            <Reveal delay={70}>
              <h2 className="font-display text-[1.2rem] font-semibold text-navy">Industries we serve</h2>
              <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                Thirteen sectors with distinct hiring patterns. Select one to see the roles and
                approach in more detail.
              </p>
              <div className="mt-5 grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2">
                {industries.map((industry) => (
                  <Link
                    key={industry.slug}
                    href={`/industries/${industry.slug}`}
                    className="group flex items-center gap-2.5 bg-white px-3.5 py-2.5 transition-colors hover:bg-sky-pale"
                  >
                    <Icon name={industry.icon} size={15} className="shrink-0 text-brand-600" />
                    <span className="text-[0.8rem] font-medium text-navy group-hover:text-brand-700">
                      {industry.name}
                    </span>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="soft" id="enquiry">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
            <div>
              <Reveal>
                <Eyebrow>Hiring requirement</Eyebrow>
                <h2 className="mt-4 font-display text-display-md font-bold text-navy">
                  Tell us who you need to hire.
                </h2>
                <p className="mt-4 text-[0.98rem] leading-relaxed text-ink-soft">
                  Share the essentials and a consultant will respond with next steps. If the requirement
                  is not within our scope, we will tell you directly rather than keep the enquiry open.
                </p>
              </Reveal>

              <Reveal delay={60}>
                <div className="mt-7 space-y-4">
                  {[
                    {
                      title: "Reviewed by a consultant",
                      text: "Your requirement is read by the person who would run the mandate, not an automated queue.",
                    },
                    {
                      title: "A direct response",
                      text: "We reply using the email or phone number you provide, usually within one working day.",
                    },
                    {
                      title: "No obligation",
                      text: "Submitting a requirement does not commit you to an engagement or to any fee.",
                    },
                  ].map((item, index) => (
                    <div key={item.title} className="flex gap-3">
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white font-display text-[0.65rem] font-bold text-brand-700 ring-1 ring-line">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <p className="text-[0.86rem] font-semibold text-navy">{item.title}</p>
                        <p className="mt-0.5 text-[0.8rem] leading-relaxed text-ink-muted">{item.text}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-lg border border-line bg-white p-5">
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                    Prefer to speak first?
                  </p>
                  <div className="mt-2.5 space-y-2 text-[0.83rem]">
                    <p className="flex items-center gap-2 text-ink-soft">
                      <Icon name="Mail" size={15} className="text-brand-600" />
                      {site.contactReady.email ? (
                        <a href={`mailto:${site.contact.email}`} className="hover:text-brand-700">
                          {site.contact.email}
                        </a>
                      ) : (
                        <span>
                          {site.placeholderLabels.email}{" "}
                          <span className="text-[0.66rem] uppercase tracking-wide text-amber-700">(placeholder)</span>
                        </span>
                      )}
                    </p>
                    <p className="flex items-center gap-2 text-ink-soft">
                      <Icon name="Phone" size={15} className="text-brand-600" />
                      {site.contactReady.phone ? (
                        <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="hover:text-brand-700">
                          {site.contact.phone}
                        </a>
                      ) : (
                        <span>
                          {site.placeholderLabels.phone}{" "}
                          <span className="text-[0.66rem] uppercase tracking-wide text-amber-700">(placeholder)</span>
                        </span>
                      )}
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delay={80}>
              <div className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-7">
                <div className="mb-5 border-b border-line pb-4">
                  <h2 className="font-display text-[1.1rem] font-semibold text-navy">
                    Employer enquiry
                  </h2>
                  <p className="mt-1 text-[0.8rem] text-ink-muted">
                    Fields marked <span className="text-danger">*</span> are required.
                  </p>
                </div>
                <EmployerEnquiryForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="white" spacing="compact">
        <Container size="narrow">
          <Reveal>
            <SectionHeading eyebrow="Employer FAQs" title="Questions we are asked before a mandate." align="center" />
          </Reveal>
          <Reveal delay={60}>
            <Accordion items={employerFaqs} className="mt-8" />
          </Reveal>
          <p className="mt-6 text-center text-[0.85rem] text-ink-muted">
            Still unsure?{" "}
            <Link href="/contact" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4">
              Send us a question
            </Link>{" "}
            and we will answer it directly.
          </p>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Next step"
        title="A clear brief is the fastest route to a good hire."
        description="If you have a role description ready, send it. If you only have a rough idea, that is enough to start."
        primary={{ href: "#enquiry", label: "Submit a hiring requirement" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />
    </>
  );
}
