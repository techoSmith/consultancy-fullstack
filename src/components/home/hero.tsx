import Image from "next/image";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container, Eyebrow } from "@/components/ui/section";
import { unsplash, photos } from "@/lib/images";

const hiringAreas = [
  "Technology & engineering",
  "Business & operations",
  "Leadership & specialist",
  "Volume & campus",
];

const assurances = [
  "No fees for candidates",
  "Structured screening",
  "Confidential handling",
];

export function HomeHero() {
  return (
    <section className="relative overflow-hidden border-b border-line bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-gradient-to-b from-sky-soft/80 to-white"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_75%)]"
      />

      <Container className="relative">
        <div className="grid items-center gap-12 py-14 md:py-20 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:py-24">
          <div>
            <Eyebrow>IT &amp; Non-IT recruitment · India</Eyebrow>

            <h1 className="mt-5 font-display text-display-xl font-bold text-navy">
              Connecting talent.
              <br />
              Empowering businesses.
              <br />
              <span className="relative inline-block">
                <span className="relative z-10 text-brand-700">Building the future.</span>
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1.5 z-0 h-3 bg-brand-100/80"
                />
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-[1.03rem] leading-relaxed text-ink-soft">
              Consultancy Solutions delivers reliable IT and Non-IT recruitment, staffing and workforce
              solutions to help organisations find the right people and achieve sustainable growth.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/employers#enquiry" size="lg">
                Hire Talent
                <Icon name="ArrowRight" size={17} />
              </ButtonLink>
              <ButtonLink href="/services" variant="outline" size="lg">
                Explore Our Services
              </ButtonLink>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5">
              {assurances.map((item) => (
                <span key={item} className="flex items-center gap-2 text-[0.8rem] font-medium text-ink-soft">
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-brand-50 text-brand-700 ring-1 ring-brand-200">
                    <Icon name="Check" size={10} strokeWidth={3} />
                  </span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 hidden h-24 w-24 border-l-2 border-t-2 border-brand-200 md:block"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 hidden h-24 w-24 border-b-2 border-r-2 border-brand-200 md:block"
              />
              <div className="relative aspect-[5/5.4] overflow-hidden rounded-lg bg-navy-100 sm:aspect-[5/4.6] lg:aspect-[5/5.4]">
                <Image
                  src={unsplash(photos.hero, 1000)}
                  alt="A recruitment consultant speaking with a professional in a bright office"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 42vw"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-navy-950/5 to-transparent"
                />
                <div className="absolute inset-x-4 bottom-4 rounded-md border border-white/20 bg-navy-950/55 p-4 backdrop-blur-md">
                  <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-brand-200">
                    What we hire for
                  </p>
                  <ul className="mt-2.5 grid grid-cols-2 gap-x-3 gap-y-1.5">
                    {hiringAreas.map((area) => (
                      <li key={area} className="flex items-start gap-1.5 text-[0.76rem] text-white">
                        <Icon name="Check" size={11} className="mt-0.5 shrink-0 text-brand-300" strokeWidth={3} />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="absolute -left-2 top-6 hidden rounded-md border border-line bg-white px-3.5 py-2.5 shadow-card md:block lg:-left-6">
              <p className="flex items-center gap-2 text-[0.72rem] font-semibold text-navy">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                Accepting hiring conversations
              </p>
              <p className="mt-0.5 text-[0.66rem] text-ink-muted">Employers, candidates &amp; partners</p>
            </div>
          </div>
        </div>

        <div className="grid gap-px border-t border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: "UserCheck", title: "Permanent hiring", text: "Long-term roles across functions" },
            { icon: "FileClock", title: "Contract & temporary", text: "Project and seasonal workforce" },
            { icon: "Search", title: "Executive search", text: "Confidential senior mandates" },
            { icon: "Users", title: "Volume & campus", text: "Structured intake programmes" },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-3 bg-white px-1 py-5 sm:px-5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-brand-50 text-brand-700 ring-1 ring-brand-100">
                <Icon name={item.icon} size={17} />
              </span>
              <div>
                <p className="text-[0.86rem] font-semibold text-navy">{item.title}</p>
                <p className="mt-0.5 text-[0.76rem] text-ink-muted">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
