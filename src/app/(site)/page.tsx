import type { Metadata } from "next";
import { HomeHero } from "@/components/home/hero";
import { AboutIntro, IndustriesSection, ProcessSection, ServicesSection, WhySection } from "@/components/home/sections";
import {
  PartnerSection,
  PathwaysSection,
  TestimonialsSection,
} from "@/components/home/sections-bottom";
import { JobsSection } from "@/components/home/jobs-section";
import { CtaBand } from "@/components/layout/page-header";
import { Icon } from "@/components/ui/icon";
import { Container } from "@/components/ui/section";

export const metadata: Metadata = {
  title: "Consultancy Solutions | IT & Non-IT Recruitment and Staffing in India",
  description:
    "Consultancy Solutions provides IT and Non-IT recruitment, staffing, executive search and workforce solutions across India. Submit a hiring requirement or your resume.",
  alternates: { canonical: "/" },
};

const trustPoints = [
  {
    icon: "ClipboardCheck",
    title: "Role clarity first",
    text: "We document the brief, the must-haves and the trade-offs before sourcing begins.",
  },
  {
    icon: "Lock",
    title: "Candidate privacy",
    text: "Resumes are stored privately and accessible only to authorised team members.",
  },
  {
    icon: "FileSignature",
    title: "Written terms",
    text: "Engagement terms, service levels and replacement commitments are agreed in writing.",
  },
];

export default function HomePage() {
  return (
    <>
      <HomeHero />

      <section className="border-b border-line bg-white">
        <Container>
          <div className="grid gap-6 py-8 sm:grid-cols-3 sm:gap-8">
            {trustPoints.map((point) => (
              <div key={point.title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-sky-soft text-brand-700">
                  <Icon name={point.icon} size={17} />
                </span>
                <div>
                  <p className="text-[0.85rem] font-semibold text-navy">{point.title}</p>
                  <p className="mt-0.5 text-[0.78rem] leading-relaxed text-ink-muted">{point.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <AboutIntro />
      <ServicesSection />
      <IndustriesSection />
      <WhySection />
      <ProcessSection />
      <PathwaysSection />
      <JobsSection />
      <TestimonialsSection />
      <PartnerSection />

      <CtaBand
        eyebrow="Start a conversation"
        title="Tell us who you need to hire — or what you want to do next."
        description="Share a hiring requirement, register your profile, or ask a question. We will respond with a clear next step rather than a sales pitch."
        primary={{ href: "/employers#enquiry", label: "Submit a hiring requirement" }}
        secondary={{ href: "/contact", label: "Contact us" }}
      />
    </>
  );
}
