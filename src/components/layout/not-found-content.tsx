import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container } from "@/components/ui/section";

export function NotFoundContent() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid-lines opacity-40 [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      />
      <Container className="relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sky-soft text-brand-700 ring-1 ring-brand-100">
          <Icon name="Search" size={24} />
        </span>
        <p className="mt-6 font-display text-[0.72rem] font-bold uppercase tracking-[0.22em] text-brand-700">
          404 — Page not found
        </p>
        <h1 className="mt-3 max-w-2xl font-display text-display-lg font-bold text-navy">
          We could not find that page.
        </h1>
        <p className="mt-4 max-w-xl text-[0.96rem] leading-relaxed text-ink-soft">
          The link may be out of date, or the role or page may have been moved. The routes below cover
          most of what people are looking for.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/" size="lg">
            Back to home
            <Icon name="ArrowRight" size={16} />
          </ButtonLink>
          <ButtonLink href="/jobs" variant="outline" size="lg">
            View current openings
          </ButtonLink>
        </div>

        <div className="mt-12 grid w-full max-w-3xl gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/services", label: "Services", icon: "Layers" },
            { href: "/industries", label: "Industries", icon: "Factory" },
            { href: "/candidates", label: "For candidates", icon: "UserRound" },
            { href: "/contact", label: "Contact us", icon: "Mail" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group flex items-center gap-2.5 bg-white px-4 py-4 transition-colors hover:bg-sky-pale"
            >
              <Icon name={item.icon} size={16} className="text-brand-600" />
              <span className="text-[0.84rem] font-semibold text-navy group-hover:text-brand-700">
                {item.label}
              </span>
              <Icon
                name="ArrowRight"
                size={14}
                className="ml-auto text-ink-muted transition-transform group-hover:translate-x-0.5"
              />
            </Link>
          ))}
        </div>

        <p className="mt-8 text-[0.8rem] text-ink-muted">
          Found a broken link?{" "}
          <Link href="/contact" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
            Tell us about it
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
