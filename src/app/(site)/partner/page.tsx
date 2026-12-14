import type { Metadata } from "next";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { PartnershipForm } from "@/components/forms/partnership-form";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { partnerBenefits, partnerFaqs, partnerSteps } from "@/lib/content/general";
import { partnerTypes } from "@/lib/site";

export const metadata: Metadata = {
  title: "Partner With Us | Recruitment Partnerships",
  description:
    "Collaborate with Consultancy Solutions as an independent recruiter, agency, freelance talent partner or business referral partner. Terms are documented in writing before any mandate is shared.",
  alternates: { canonical: "/partner" },
};

const partnerProfiles = [
  {
    icon: "UserRound",
    title: "Independent recruiters",
    text: "Consultants with sector experience who want access to mandates that match their specialism, with clear screening standards and a named coordinator.",
  },
  {
    icon: "Building2",
    title: "Recruitment agencies",
    text: "Smaller agencies that can add capacity on specific roles, locations or languages without competing on the same client relationship.",
  },
  {
    icon: "Handshake",
    title: "Freelance talent partners",
    text: "Specialist sourcers and talent partners who work on defined searches and prefer a per-mandate arrangement over a permanent desk.",
  },
  {
    icon: "TrendingUp",
    title: "Business referral partners",
    text: "Professionals and firms that introduce hiring organisations to us and want a documented referral arrangement.",
  },
];

export default function PartnerPage() {
  return (
    <>
      <PageHeader
        eyebrow="Partner with us"
        title="Build a recruitment partnership on clear terms."
        description="We work with independent recruiters, agencies, freelance talent partners and business referral partners. Every arrangement is documented in writing before a mandate is shared."
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "Partner With Us" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#register" variant="light" size="md">
            Register your interest
            <Icon name="ArrowRight" size={15} />
          </ButtonLink>
          <ButtonLink href="/contact" variant="outline-light" size="md">
            Ask a question
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="Who we partner with"
                title="The right partner for the right mandate."
                description="Partnerships work when expectations are explicit. We are interested in partners who can support a defined role, sector or region — not in volume arrangements where quality is unclear."
              />
              <div className="mt-7 rounded-lg border border-line bg-sky-pale p-5">
                <p className="flex items-center gap-2 text-[0.82rem] font-semibold text-navy">
                  <Icon name="ShieldCheck" size={15} className="text-brand-700" />
                  What we will not ask of a partner
                </p>
                <ul className="mt-3 space-y-2">
                  {[
                    "Payment to receive a mandate or a job description",
                    "Candidate data shared without a lawful basis and consent",
                    "Work on a role without written terms",
                    "Representation of our brand without approval",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2 text-[0.81rem] leading-relaxed text-ink-soft">
                      <Icon name="X" size={13} className="mt-0.5 shrink-0 text-danger" strokeWidth={2.5} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {partnerProfiles.map((profile, index) => (
                <Reveal key={profile.title} delay={index * 50}>
                  <div className="h-full rounded-lg border border-line bg-white p-5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-soft text-brand-700 ring-1 ring-brand-100">
                      <Icon name={profile.icon} size={18} />
                    </span>
                    <h3 className="mt-4 text-[0.93rem] font-semibold text-navy">{profile.title}</h3>
                    <p className="mt-1.5 text-[0.82rem] leading-relaxed text-ink-soft">{profile.text}</p>
                  </div>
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
              eyebrow="How it works"
              title="Four steps, with the terms agreed before work starts."
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {partnerSteps.map((step, index) => (
              <Reveal key={step.step} delay={index * 50}>
                <div className="relative h-full rounded-lg border border-line bg-white p-5">
                  <span className="font-display text-[0.68rem] font-bold tracking-[0.14em] text-brand-600">
                    {step.step}
                  </span>
                  <h3 className="mt-2.5 text-[0.9rem] font-semibold text-navy">{step.title}</h3>
                  <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal>
              <SectionHeading
                eyebrow="What partners can expect"
                title="Structure, not a forwarded job description."
                description="A partnership is only sustainable if both sides can deliver. These are the commitments we make to partners we work with."
              />
              <div className="mt-7 flex flex-wrap gap-2">
                {partnerTypes.map((type) => (
                  <span
                    key={type}
                    className="rounded-full border border-line bg-sky-pale px-3 py-1.5 text-[0.76rem] font-medium text-ink-soft"
                  >
                    {type}
                  </span>
                ))}
              </div>
              <div className="mt-7 rounded-lg border border-dashed border-amber-300 bg-amber-50/70 p-4">
                <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-amber-900">
                  <Icon name="Info" size={14} />
                  About commercial terms
                </p>
                <p className="mt-1.5 text-[0.75rem] leading-relaxed text-amber-800">
                  No commission, fee percentage or payment schedule is promised on this website.
                  Commercial terms are discussed after an introductory conversation and documented in a
                  signed agreement before any mandate is shared.
                </p>
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {partnerBenefits.map((benefit, index) => (
                <Reveal key={benefit.title} delay={index * 50}>
                  <div className="h-full rounded-lg border border-line bg-white p-5">
                    <span className="flex h-9 w-9 items-center justify-center rounded-md bg-navy text-white">
                      <Icon name={benefit.icon} size={17} />
                    </span>
                    <h3 className="mt-3.5 text-[0.9rem] font-semibold text-navy">{benefit.title}</h3>
                    <p className="mt-1.5 text-[0.81rem] leading-relaxed text-ink-soft">{benefit.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="soft" id="register">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <Reveal>
                <Eyebrow>Register interest</Eyebrow>
                <h2 className="mt-4 font-display text-display-md font-bold text-navy">
                  Tell us how you work.
                </h2>
                <p className="mt-4 text-[0.96rem] leading-relaxed text-ink-soft">
                  Share your recruitment experience, the sectors and regions you cover, and how you
                  prefer to work. If there is a fit, we will arrange an introductory conversation.
                </p>
              </Reveal>

              <Reveal delay={60}>
                <div className="mt-7 space-y-4">
                  {[
                    {
                      title: "Reviewed personally",
                      text: "Partnership enquiries are read by the team that manages partner relationships.",
                    },
                    {
                      title: "No obligation",
                      text: "Submitting this form does not create a partnership or commit either side commercially.",
                    },
                    {
                      title: "Confidential",
                      text: "Your details are used only to assess and respond to this enquiry.",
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
              </Reveal>
            </div>

            <Reveal delay={80}>
              <div className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-7">
                <div className="mb-5 border-b border-line pb-4">
                  <h2 className="font-display text-[1.1rem] font-semibold text-navy">
                    Partnership enquiry
                  </h2>
                  <p className="mt-1 text-[0.8rem] text-ink-muted">
                    Fields marked <span className="text-danger">*</span> are required.
                  </p>
                </div>
                <PartnershipForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="white" spacing="compact">
        <Container size="narrow">
          <Reveal>
            <SectionHeading eyebrow="Partner FAQs" title="Before you register." align="center" />
          </Reveal>
          <Reveal delay={60}>
            <Accordion items={partnerFaqs} className="mt-8" />
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Partnership"
        title="A good partnership starts with an honest conversation."
        description="Tell us what you can support and where you work. If we cannot offer a suitable mandate, we will say so rather than keep the conversation open."
        primary={{ href: "#register", label: "Register your interest" }}
        secondary={{ href: "/contact", label: "Contact the team" }}
      />
    </>
  );
}
