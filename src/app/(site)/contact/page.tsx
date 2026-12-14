import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHeader } from "@/components/layout/page-header";
import { ContactForm } from "@/components/forms/contact-form";
import { Badge, Placeholder } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { Container, Eyebrow, Section, SectionHeading } from "@/components/ui/section";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Consultancy Solutions about a hiring requirement, a job application, a partnership or a general question. Use the form or the contact details published on this page.",
  alternates: { canonical: "/contact" },
};

const routes = [
  {
    icon: "Building2",
    title: "Hiring or staffing",
    text: "Share a role, volume requirement or hiring plan. Include the location, experience level and timeline if you have them.",
    href: "/employers#enquiry",
    label: "Employer enquiry",
  },
  {
    icon: "UserRound",
    title: "Jobs and applications",
    text: "Apply to a live role or register your profile for future mandates. Attach your resume in PDF, DOC or DOCX format.",
    href: "/candidates#register",
    label: "Candidate registration",
  },
  {
    icon: "Handshake",
    title: "Partnerships",
    text: "Independent recruiters, agencies, freelance talent partners and referral partners can register interest here.",
    href: "/partner#register",
    label: "Partnership enquiry",
  },
];

export default function ContactPage() {
  const { contact, contactReady, placeholderLabels } = site;

  const channels = [
    {
      icon: "Mail",
      label: "Email",
      value: contactReady.email ? contact.email : placeholderLabels.email,
      ready: contactReady.email,
      href: contactReady.email ? `mailto:${contact.email}` : undefined,
      note: "Best for detailed requirements and documents.",
    },
    {
      icon: "Phone",
      label: "Phone",
      value: contactReady.phone ? contact.phone : placeholderLabels.phone,
      ready: contactReady.phone,
      href: contactReady.phone ? `tel:${contact.phone.replace(/[^\d+]/g, "")}` : undefined,
      note: "For time-sensitive or brief enquiries.",
    },
    {
      icon: "MapPin",
      label: "Office",
      value: contactReady.address ? contact.address : placeholderLabels.address,
      ready: contactReady.address,
      note: "Visits are by prior appointment only.",
    },
    {
      icon: "Clock",
      label: "Business hours",
      value: contactReady.hours ? contact.hours : placeholderLabels.hours,
      ready: contactReady.hours,
      note: "Enquiries received outside these hours are answered on the next working day.",
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Start a conversation."
        description="Whether you are hiring, looking for a role or exploring a partnership, use the form below or the contact details on this page. Everything you send is read by our team."
        breadcrumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]}
      />

      <Section tone="white">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:gap-14">
            <div>
              <Reveal>
                <SectionHeading
                  eyebrow="Get in touch"
                  title="Tell us what you need and we will route it to the right person."
                  description="Please choose the form that matches your enquiry where possible — it helps us respond with the right information rather than a generic reply."
                />
              </Reveal>

              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {channels.map((channel, index) => (
                  <Reveal key={channel.label} delay={index * 50}>
                    <div className="h-full rounded-lg border border-line bg-white p-4">
                      <p className="flex items-center gap-2 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ink-muted">
                        <Icon name={channel.icon} size={13} className="text-brand-600" />
                        {channel.label}
                      </p>
                      <p className="mt-2 break-words text-[0.88rem] font-semibold leading-snug text-navy">
                        {channel.href ? (
                          <a href={channel.href} className="hover:text-brand-700">
                            {channel.value}
                          </a>
                        ) : (
                          channel.value
                        )}
                      </p>
                      {!channel.ready && (
                        <div className="mt-1.5">
                          <Placeholder label="Awaiting verified detail" />
                        </div>
                      )}
                      <p className="mt-1.5 text-[0.74rem] leading-relaxed text-ink-muted">
                        {channel.note}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={80}>
                <div className="mt-6 rounded-lg border border-line bg-sky-pale p-5">
                  <p className="flex items-center gap-2 text-[0.82rem] font-semibold text-navy">
                    <Icon name="ShieldCheck" size={15} className="text-brand-700" />
                    Use the right channel
                  </p>
                  <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-soft">
                    Please do not send original documents or identity proofs by email before they are
                    requested as part of a formal process. We will tell you what is needed and why.
                  </p>
                  <p className="mt-3 text-[0.78rem] leading-relaxed text-ink-muted">
                    Consultancy Solutions does not charge candidates. If you receive a payment request in our
                    name, report it here and do not pay.
                  </p>
                </div>
              </Reveal>
            </div>

            <Reveal delay={70}>
              <div className="rounded-lg border border-line bg-white p-6 shadow-card sm:p-7">
                <div className="mb-5 border-b border-line pb-4">
                  <Eyebrow>General enquiry</Eyebrow>
                  <h2 className="mt-2 font-display text-[1.25rem] font-bold text-navy">
                    Send us a message
                  </h2>
                  <p className="mt-1 text-[0.82rem] text-ink-muted">
                    Fields marked <span className="text-danger">*</span> are required.
                  </p>
                </div>
                <ContactForm />
              </div>
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section tone="soft" spacing="compact">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Where to go"
              title="A more direct route for common enquiries."
              align="center"
            />
          </Reveal>
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {routes.map((route, index) => (
              <Reveal key={route.title} delay={index * 60}>
                <div className="flex h-full flex-col rounded-lg border border-line bg-white p-5">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md bg-sky-soft text-brand-700">
                    <Icon name={route.icon} size={18} />
                  </span>
                  <h3 className="mt-4 text-[0.95rem] font-semibold text-navy">{route.title}</h3>
                  <p className="mt-1.5 flex-1 text-[0.82rem] leading-relaxed text-ink-soft">
                    {route.text}
                  </p>
                  <Link href={route.href} className="link-underline mt-4 text-[0.8rem]">
                    {route.label}
                    <Icon name="ArrowRight" size={13} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section tone="white" spacing="compact">
        <Container>
          <Reveal>
            <div className="grid gap-6 rounded-lg border border-line bg-white p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
              <div>
                <p className="text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-brand-700">
                  Response expectations
                </p>
                <h2 className="mt-2 font-display text-[1.3rem] font-bold text-navy">
                  What happens after you send a message.
                </h2>
                <p className="mt-2 max-w-2xl text-[0.88rem] leading-relaxed text-ink-soft">
                  Your message is recorded in our enquiry queue and read by a member of the team. We aim
                  to respond within one working day. If your enquiry relates to a live role, the
                  consultant managing that role will reply directly.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Badge tone="brand">Recorded securely</Badge>
                <Badge tone="neutral">Read by a person</Badge>
                <Badge tone="success">No automated sales sequence</Badge>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>

      <CtaBand
        eyebrow="Not sure where to start?"
        title="Send the essentials. We will ask for the rest."
        description="A short description of your requirement or question is enough. We will come back with a clear next step."
        primary={{ href: "/employers#enquiry", label: "Hiring requirement" }}
        secondary={{ href: "/candidates#register", label: "Submit your resume" }}
      />
    </>
  );
}
