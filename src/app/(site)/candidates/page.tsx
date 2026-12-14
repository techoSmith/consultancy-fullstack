import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { CandidateForm } from "@/components/forms/candidate-form";
import { Accordion } from "@/components/ui/accordion";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { candidateFaqs, candidateJourney } from "@/lib/content/general";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Find Jobs & Submit Your Resume",
  description:
    "Register your profile with Consultancy Solutions. Submit your resume securely for IT and Non-IT roles across India. No fees for candidates at any stage.",
  alternates: { canonical: "/candidates" },
};

const guidance = [
  {
    title: "Write a role-specific resume",
    icon: "FileText",
    points: [
      "Lead with what you achieved, not only what you were responsible for.",
      "Mirror the language of the role where it honestly applies to your work.",
      "Keep the last five years detailed; summarise older experience.",
    ],
  },
  {
    title: "Prepare for the conversation",
    icon: "MessagesSquare",
    points: [
      "Know the role, the team structure and why the position is open.",
      "Prepare two or three examples with a clear situation, action and outcome.",
      "Be ready to discuss compensation expectations with a reasoned range.",
    ],
  },
  {
    title: "Evaluate the offer properly",
    icon: "ClipboardCheck",
    points: [
      "Compare the full package, not only the fixed salary.",
      "Ask about reporting line, team size and the first 90 days.",
      "Confirm notice period, joining date and documentation in writing.",
    ],
  },
];

export default async function CandidatesPage() {
  const publishedJobs = await prisma.job
    .count({ where: { status: "PUBLISHED" } })
    .catch(() => 0);

  return (
    <>
      <PageHeader
        eyebrow="For candidates"
        title="A recruitment process that treats you like a professional."
        description="Register your profile, apply to a live opening, or simply start a conversation about what you want next. We never charge candidates for registration or placement."
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "For Candidates" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#register" variant="light" size="md">
            Submit your resume
            <Icon name="ArrowRight" size={15} />
          </ButtonLink>
          <ButtonLink href="/jobs" variant="outline-light" size="md">
            {publishedJobs > 0 ? `View ${publishedJobs} open ${publishedJobs === 1 ? "role" : "roles"}` : "View current openings"}
          </ButtonLink>
        </div>
      </PageHeader>

      <Section tone="white" spacing="compact">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="How it works"
              title="Five steps from registration to joining."
              align="center"
            />
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {candidateJourney.map((step, index) => (
              <Reveal key={step.step} delay={index * 50}>
                <div className="relative h-full rounded-lg border border-line bg-white p-4">
                  <span className="font-display text-[0.68rem] font-bold tracking-[0.12em] text-brand-600">
                    {step.step}
                  </span>
                  <h3 className="mt-2 text-[0.88rem] font-semibold text-navy">{step.title}</h3>
                  <p className="mt-1.5 text-[0.78rem] leading-relaxed text-ink-muted">{step.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mt-5 text-center text-[0.78rem] text-ink-muted">
            Registration does not guarantee a placement. The hiring decision always rests with the
            employer.
          </p>
        </Container>
      </Section>

      <Section tone="soft" id="register">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
            <Reveal>
              <div className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-8">
                <Eyebrow>Candidate registration</Eyebrow>
                <h2 className="mt-3 font-display text-[1.55rem] font-bold text-navy">
                  Submit your profile and resume.
                </h2>
                <p className="mt-2 text-[0.88rem] leading-relaxed text-ink-soft">
                  Tell us what you do and what you are looking for. If your experience matches a current
                  or anticipated requirement, a consultant will contact you to discuss it.
                </p>
                <div className="mt-6">
                  <CandidateForm />
                </div>
              </div>
            </Reveal>

            <div className="space-y-5">
              <Reveal delay={60}>
                <div className="rounded-lg border border-line bg-white p-5">
                  <p className="flex items-center gap-2 text-[0.8rem] font-semibold text-navy">
                    <Icon name="Lock" size={15} className="text-brand-700" />
                    How your resume is stored
                  </p>
                  <ul className="mt-3 space-y-2">
                    {[
                      "Stored in a private location, not a public website folder",
                      "Accessible only to authorised team members",
                      "Download access is logged for accountability",
                      "Deleted on request, subject to legal obligations",
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-ink-soft">
                        <Icon name="Check" size={13} className="mt-0.5 shrink-0 text-brand-600" strokeWidth={2.5} />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <Link href="/candidate-consent" className="link-underline mt-3 text-[0.78rem]">
                    Read the consent details
                    <Icon name="ArrowRight" size={12} />
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={100}>
                <div className="rounded-lg border border-line bg-navy p-5 text-white">
                  <p className="flex items-center gap-2 text-[0.8rem] font-semibold">
                    <Icon name="Briefcase" size={15} className="text-brand-300" />
                    Looking for a specific role?
                  </p>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-navy-200">
                    Browse live openings and apply directly. Each role shows the location, experience
                    and employment type before you apply.
                  </p>
                  <ButtonLink href="/jobs" variant="light" size="sm" className="mt-4 w-full">
                    View current openings
                  </ButtonLink>
                </div>
              </Reveal>

              <Reveal delay={140}>
                <div className="rounded-lg border border-dashed border-amber-300 bg-amber-50/70 p-4">
                  <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-amber-900">
                    <Icon name="ShieldAlert" size={15} />
                    Protect yourself from recruitment fraud
                  </p>
                  <p className="mt-1.5 text-[0.76rem] leading-relaxed text-amber-800">
                    Consultancy Solutions will never ask a candidate for a registration fee, security
                    deposit or payment for a job offer. If you receive such a request in our name,
                    report it through the contact page.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="white">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Career guidance"
              title="Practical preparation, not generic advice."
              description="A few things that consistently improve a candidate's outcome, based on the conversations we have with hiring teams."
            />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {guidance.map((item, index) => (
              <Reveal key={item.title} delay={index * 60}>
                <div className="h-full rounded-lg border border-line bg-white p-6">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-soft text-brand-700">
                    <Icon name={item.icon} size={18} />
                  </span>
                  <h3 className="mt-4 font-display text-[1rem] font-semibold text-navy">{item.title}</h3>
                  <ul className="mt-3 space-y-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-[0.82rem] leading-relaxed text-ink-soft">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand-400" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="pale" spacing="compact">
        <Container size="narrow">
          <Reveal>
            <SectionHeading eyebrow="Candidate FAQs" title="Questions candidates ask us." align="center" />
          </Reveal>
          <Reveal delay={60}>
            <Accordion items={candidateFaqs} className="mt-8" />
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Your next move"
        title="Not sure whether a role is right for you?"
        description="Ask before you apply. A short conversation can save you an application, an interview and a difficult decision later."
        primary={{ href: "/contact", label: "Ask a question" }}
        secondary={{ href: "/jobs", label: "Browse openings" }}
      />
    </>
  );
}
