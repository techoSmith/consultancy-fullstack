import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Section, SectionHeading, Container } from "@/components/ui/section";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { TestimonialSlider } from "@/components/home/testimonial-slider";
import { prisma } from "@/lib/prisma";
import { partnerTypes } from "@/lib/site";

export function PathwaysSection() {
  return (
    <Section tone="white">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Two ways to work with us"
            title="Whether you are hiring or looking, the process should feel clear."
            align="center"
          />
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="relative flex h-full flex-col overflow-hidden rounded-lg bg-navy p-7 text-white sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-brand-500/20 blur-2xl"
              />
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white/10 text-brand-200 ring-1 ring-white/15">
                <Icon name="Building2" size={20} />
              </span>
              <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-200">
                For employers
              </p>
              <h3 className="mt-2 font-display text-[1.5rem] font-bold text-white">
                Build the team you need, without the guesswork.
              </h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-navy-100">
                Share a role, a volume requirement or an entire hiring plan. We will tell you honestly
                what is achievable and how we would approach it.
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {[
                  "Permanent, contract and temporary hiring",
                  "Executive and specialist search",
                  "Volume, campus and multi-location drives",
                  "A single consultant accountable for delivery",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.86rem] text-navy-100">
                    <Icon name="Check" size={14} className="mt-0.5 shrink-0 text-brand-300" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/employers#enquiry" variant="light" size="md">
                  Hire Talent
                </ButtonLink>
                <ButtonLink href="/employers" variant="outline-light" size="md">
                  Employer overview
                </ButtonLink>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="flex h-full flex-col rounded-lg border border-line bg-sky-pale p-7 sm:p-9">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-white text-brand-700 ring-1 ring-line">
                <Icon name="UserRound" size={20} />
              </span>
              <p className="mt-6 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
                For candidates
              </p>
              <h3 className="mt-2 font-display text-[1.5rem] font-bold text-navy">
                Find a role that fits what you want next.
              </h3>
              <p className="mt-3 text-[0.9rem] leading-relaxed text-ink-soft">
                Register your profile even if nothing suitable is open today. We review every
                submission and contact you when your experience matches a requirement.
              </p>
              <ul className="mt-6 flex-1 space-y-2.5">
                {[
                  "No fees for registration or placement",
                  "Clear information about the role and client process",
                  "Support through interviews and the offer stage",
                  "Your resume stored privately with restricted access",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[0.86rem] text-ink-soft">
                    <Icon name="Check" size={14} className="mt-0.5 shrink-0 text-brand-600" strokeWidth={2.5} />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-7 flex flex-wrap gap-3">
                <ButtonLink href="/candidates#register" size="md">
                  Submit Your Resume
                </ButtonLink>
                <ButtonLink href="/jobs" variant="outline" size="md">
                  Browse jobs
                </ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

export async function TestimonialsSection() {
  const testimonials = await prisma.testimonial
    .findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
      take: 8,
      select: { id: true, quote: true, author: true, role: true, company: true },
    })
    .catch(() => []);

  return (
    <Section tone="navy">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <p className="flex items-center gap-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-brand-200">
              <span className="h-px w-7 bg-brand-300/70" aria-hidden="true" />
              Feedback
            </p>
            <h2 className="mt-4 font-display text-display-md font-bold text-white">
              What clients and candidates say.
            </h2>
            <p className="mt-4 text-[0.95rem] leading-relaxed text-navy-100">
              We publish feedback only after it has been given with permission and verified by the
              person quoted. Nothing on this page is invented.
            </p>
          </Reveal>

          <Reveal delay={80}>
            {testimonials.length > 0 ? (
              <TestimonialSlider items={testimonials} />
            ) : (
              <div className="rounded-lg border border-dashed border-white/25 bg-white/5 p-7">
                <Icon name="MessageSquare" size={26} className="text-brand-300" strokeWidth={1.5} />
                <p className="mt-4 font-display text-[1.1rem] font-semibold text-white">
                  Verified feedback will appear here.
                </p>
                <p className="mt-2 max-w-md text-[0.88rem] leading-relaxed text-navy-200">
                  We do not display sample or invented testimonials. As client and candidate feedback is
                  collected with written permission, it will be published in this section.
                </p>
                <p className="mt-5 text-[0.8rem] text-navy-300">
                  Worked with us?{" "}
                  <Link href="/contact" className="font-semibold text-brand-200 underline decoration-brand-400 underline-offset-4 hover:text-white">
                    Share your experience
                  </Link>
                  .
                </p>
              </div>
            )}
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

export function PartnerSection() {
  return (
    <Section tone="soft" spacing="compact">
      <Container>
        <div className="grid items-center gap-8 rounded-lg border border-line bg-white p-7 sm:p-9 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-brand-700">
              Partner with us
            </p>
            <h2 className="mt-2 font-display text-[1.45rem] font-bold text-navy">
              Work with us as a recruitment or referral partner.
            </h2>
            <p className="mt-2 max-w-2xl text-[0.9rem] leading-relaxed text-ink-soft">
              We collaborate with independent recruiters, agencies, freelance talent partners and
              business referral partners. Terms are documented in writing before any mandate is shared.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {partnerTypes.map((type) => (
                <span
                  key={type}
                  className="rounded-full border border-line bg-sky-pale px-3 py-1 text-[0.74rem] font-medium text-ink-soft"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
            <ButtonLink href="/partner" size="md">
              Partnership programme
            </ButtonLink>
            <ButtonLink href="/partner#register" variant="outline" size="md">
              Register interest
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
