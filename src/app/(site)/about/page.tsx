import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { PlaceholderNotice } from "@/components/ui/badge";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { employerBenefits, processSteps, values } from "@/lib/content/general";
import { photos, unsplash } from "@/lib/images";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Consultancy Solutions",
  description:
    "Consultancy Solutions is an IT and Non-IT recruitment, staffing and workforce consultancy working with organisations across India. Learn about our mission, values and approach.",
  alternates: { canonical: "/about" },
};

const commitments = {
  clients: [
    "A documented brief and a realistic timeline before sourcing starts",
    "Shortlists with context, evidence and honest notes on gaps",
    "Regular updates and a named consultant for the mandate",
    "Written engagement terms, including replacement commitments",
    "Confidential handling of sensitive and replacement hiring",
  ],
  candidates: [
    "No fees at any stage of registration or placement",
    "Clear information about the role and the interview process",
    "Timely communication, including when a profile is not progressing",
    "Private storage of resumes with restricted access",
    "The ability to withdraw consent and request deletion",
  ],
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About us"
        title="A consultancy built for hiring that has to work."
        description="Consultancy Solutions connects organisations with the people they need to grow, and helps professionals find roles where they can contribute for longer than a probation period."
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "About" }]}
      />

      <Section tone="white">
        <Container>
          <div className="grid items-start gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Who we are"
                title="Recruitment, staffing and workforce consulting — under one roof."
                description="We work across technology and business functions, with employers who need a role filled and candidates who need a move that makes sense."
              />
              <div className="mt-5 space-y-4 text-[0.95rem] leading-relaxed text-ink-soft">
                <p>
                  Consultancy Solutions was established to bring more discipline to recruitment: a clear
                  brief, an honest market view and a process both the employer and the candidate can
                  follow. We are a consultancy, not a resume marketplace — the person who briefs the
                  role is accountable for the search.
                </p>
                <p>
                  Our engagements range from a single specialist hire to continuous hiring operations
                  covering multiple locations. In every case, the objective is the same: a person who
                  is still succeeding in the role twelve months later.
                </p>
                <p>
                  We do not publish placement volumes, client logos or years of experience on this
                  website. Those claims will be added only when verified company information is
                  available.
                </p>
              </div>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-line bg-sky-pale p-5">
                  <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
                    Our mission
                  </p>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                    To make hiring more predictable for growing organisations by combining careful
                    role definition, genuine market knowledge and consistent communication.
                  </p>
                </div>
                <div className="rounded-lg border border-line bg-navy p-5 text-white">
                  <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-brand-200">
                    Our vision
                  </p>
                  <p className="mt-2 text-[0.88rem] leading-relaxed text-navy-100">
                    To be the recruitment partner Indian businesses call first when a hire matters —
                    trusted for judgement, discretion and follow-through.
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={80} className="relative">
              <div className="relative aspect-[4/4.4] overflow-hidden rounded-lg bg-navy-100">
                <Image
                  src={unsplash(photos.team, 1100)}
                  alt="A group of colleagues discussing a hiring plan around a table"
                  fill
                  sizes="(max-width: 1024px) 92vw, 44vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-px overflow-hidden rounded-md border border-line bg-line">
                {[
                  { label: "IT & Non-IT", sub: "Hiring scope" },
                  { label: "Permanent & contract", sub: "Engagement types" },
                  { label: "Pan-India", sub: "Search coverage" },
                ].map((item) => (
                  <div key={item.label} className="bg-white px-3 py-3">
                    <p className="text-[0.74rem] font-semibold leading-snug text-navy">{item.label}</p>
                    <p className="mt-0.5 text-[0.64rem] uppercase tracking-[0.1em] text-ink-muted">
                      {item.sub}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="soft">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Our values"
              title="How we make decisions when hiring gets difficult."
              description="Values are only useful if they change behaviour. These are the commitments we hold ourselves to when a search is slow, a brief is unclear, or a candidate is deciding between offers."
            />
          </Reveal>

          <div className="mt-11 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 40}>
                <div className="h-full rounded-lg border border-line bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-white text-brand-700 ring-1 ring-brand-100">
                    <Icon name={value.icon} size={19} />
                  </span>
                  <h3 className="mt-4 font-display text-[1rem] font-semibold text-navy">{value.title}</h3>
                  <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-soft">{value.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Our approach"
                title="The same discipline for every mandate."
                description="Whether it is one role or fifty, the structure holds. What changes is the depth of research, the sourcing channels and how frequently we review progress with you."
              />
              <div className="mt-7 rounded-lg border border-line bg-white p-5 shadow-card">
                <p className="text-[0.8rem] font-semibold text-navy">What we will not do</p>
                <ul className="mt-3 space-y-2">
                  {[
                    "Send resumes without context or prior screening",
                    "Accept a mandate we cannot realistically support",
                    "Promise a timeline we cannot defend",
                    "Share a client's identity without approval",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.84rem] leading-relaxed text-ink-soft">
                      <Icon name="X" size={14} className="mt-0.5 shrink-0 text-danger" strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute left-[1.05rem] top-2 h-[calc(100%-1.5rem)] w-px bg-line"
              />
              <ol className="space-y-5">
                {processSteps.map((step, index) => (
                  <Reveal key={step.step} delay={index * 40} as="li">
                    <div className="relative flex gap-4">
                      <span className="relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-white font-display text-[0.7rem] font-bold text-brand-700">
                        {step.step}
                      </span>
                      <div className="pt-1">
                        <h3 className="text-[0.93rem] font-semibold text-navy">{step.title}</h3>
                        <p className="mt-1 text-[0.85rem] leading-relaxed text-ink-soft">{step.text}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="pale" spacing="compact">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Working with us"
              title="What clients can expect."
              description="A partnership works when both sides know what is being delivered and by when."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {employerBenefits.map((benefit, index) => (
              <Reveal key={benefit.title} delay={index * 50}>
                <div className="h-full rounded-lg border border-line bg-white p-5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy text-white">
                    <Icon name={benefit.icon} size={17} />
                  </span>
                  <h3 className="mt-3.5 text-[0.9rem] font-semibold text-navy">{benefit.title}</h3>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-soft">{benefit.text}</p>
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
              <div className="h-full rounded-lg border border-line bg-white p-6 sm:p-8">
                <Eyebrow>Commitment to clients</Eyebrow>
                <h2 className="mt-3 font-display text-[1.35rem] font-bold text-navy">
                  Clear terms, defined stages, no surprises.
                </h2>
                <ul className="mt-5 space-y-3">
                  {commitments.clients.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.87rem] leading-relaxed text-ink-soft">
                      <Icon name="Check" size={15} className="mt-0.5 shrink-0 text-brand-600" strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <Reveal delay={70}>
              <div className="h-full rounded-lg border border-line bg-sky-pale p-6 sm:p-8">
                <Eyebrow>Commitment to candidates</Eyebrow>
                <h2 className="mt-3 font-display text-[1.35rem] font-bold text-navy">
                  Honest information, respectful process.
                </h2>
                <ul className="mt-5 space-y-3">
                  {commitments.candidates.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[0.87rem] leading-relaxed text-ink-soft">
                      <Icon name="Check" size={15} className="mt-0.5 shrink-0 text-brand-600" strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="white" spacing="compact" className="pt-0">
        <Container>
          <Reveal>
            <div className="rounded-lg border border-line bg-white p-6 sm:p-8">
              <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                <div className="max-w-2xl">
                  <Eyebrow>Our team</Eyebrow>
                  <h2 className="mt-3 font-display text-[1.35rem] font-bold text-navy">
                    The consultant who briefs you runs your mandate.
                  </h2>
                  <p className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">
                    You will work with a named consultant from the first conversation through to
                    joining. Leadership and consultant profiles will be published here once the team
                    has confirmed the details they want shared.
                  </p>
                </div>
                <ButtonLink href="/contact" variant="outline" size="md" className="shrink-0">
                  Ask to meet the team
                </ButtonLink>
              </div>
              <div className="mt-5">
                <PlaceholderNotice title="Leadership profiles pending">
                  Names, designations, biographies and photographs have intentionally not been invented.
                  Add verified team information here before launch. Manage this content in code or
                  extend the admin content area — {site.name}.
                </PlaceholderNotice>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Work with us"
        title="A conversation is the quickest way to know if we are a fit."
        description="Tell us about the role or the move you are considering. We will be direct about what we can and cannot help with."
        primary={{ href: "/contact", label: "Contact Consultancy" }}
        secondary={{ href: "/services", label: "Explore services" }}
      />
    </>
  );
}
