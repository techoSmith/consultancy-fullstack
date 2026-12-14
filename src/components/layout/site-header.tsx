"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { industries } from "@/lib/content/industries";
import { services } from "@/lib/content/services";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

type MenuKey = "services" | "industries";

const primaryLinks = [
  { href: "/about", label: "About" },
  { href: "/employers", label: "Employers" },
  { href: "/candidates", label: "Candidates" },
  { href: "/jobs", label: "Jobs" },
];

const secondaryLinks = [
  { href: "/partner", label: "Partner With Us" },
  { href: "/contact", label: "Contact" },
];

export type Announcement = {
  text: string;
  linkLabel: string;
  linkHref: string;
  enabled: boolean;
};

export function SiteHeader({ announcement }: { announcement: Announcement }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<MenuKey | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<MenuKey | null>(null);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setOpenMenu(null);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = original;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenu(null);
    };
    const onPointer = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenMenu(null);
      }
    };
    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, []);

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 140);
  };

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const dropdownItems =
    openMenu === "services"
      ? services.map((service) => ({
          href: `/services/${service.slug}`,
          label: service.title,
          meta: service.category,
          icon: service.icon,
        }))
      : industries.map((industry) => ({
          href: `/industries/${industry.slug}`,
          label: industry.name,
          meta: "Industry",
          icon: industry.icon,
        }));

  return (
    <header className="sticky top-0 z-50">
      {announcementVisible && announcement.enabled && (
        <div className="bg-navy-950 text-white">
          <div className="mx-auto flex h-9 max-w-content items-center justify-between gap-4 px-5 text-[0.72rem] sm:px-8">
            <p className="flex items-center gap-2 truncate">
              <span className="inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand-300" aria-hidden="true" />
              <span className="truncate text-navy-100">{announcement.text}</span>
            </p>
            <div className="flex items-center gap-3">
              <Link
                href={announcement.linkHref}
                className="hidden items-center gap-1 font-semibold text-white transition-colors hover:text-brand-200 sm:inline-flex"
              >
                {announcement.linkLabel}
                <Icon name="ArrowRight" size={13} />
              </Link>
              <button
                type="button"
                onClick={() => setAnnouncementVisible(false)}
                className="rounded p-1 text-navy-200 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-300"
                aria-label="Dismiss announcement"
              >
                <Icon name="X" size={13} />
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        className={cn(
          "border-b bg-white/95 backdrop-blur transition-shadow duration-300",
          scrolled ? "border-line shadow-header" : "border-transparent",
        )}
      >
        <div className="mx-auto flex h-[4.5rem] max-w-content items-center justify-between gap-6 px-5 sm:px-8 lg:h-[4.75rem]">
          <Logo />

          <nav
            ref={navRef}
            aria-label="Main navigation"
            className="hidden items-center gap-0.5 lg:flex xl:gap-1"
          >
            <NavLink href="/about" active={isActive("/about")}>
              About
            </NavLink>

            <Dropdown
              label="Services"
              href="/services"
              active={isActive("/services")}
              open={openMenu === "services"}
              onOpen={() => {
                cancelClose();
                setOpenMenu("services");
              }}
              onToggle={() => setOpenMenu(openMenu === "services" ? null : "services")}
              onScheduleClose={scheduleClose}
              onCancelClose={cancelClose}
              panelLabel="Services"
              panelWidth="wide"
              items={dropdownItems}
              footerHref="/services"
              footerLabel="View all services"
            />

            <Dropdown
              label="Industries"
              href="/industries"
              active={isActive("/industries")}
              open={openMenu === "industries"}
              onOpen={() => {
                cancelClose();
                setOpenMenu("industries");
              }}
              onToggle={() => setOpenMenu(openMenu === "industries" ? null : "industries")}
              onScheduleClose={scheduleClose}
              onCancelClose={cancelClose}
              panelLabel="Industries"
              panelWidth="default"
              items={dropdownItems}
              footerHref="/industries"
              footerLabel="View all industries"
            />

            {primaryLinks
              .filter((link) => link.href !== "/about")
              .map((link) => (
                <NavLink key={link.href} href={link.href} active={isActive(link.href)}>
                  {link.label}
                </NavLink>
              ))}

            <NavLink
              href="/partner"
              active={isActive("/partner")}
              className="hidden xl:inline-flex"
            >
              Partner
            </NavLink>
            <NavLink
              href="/contact"
              active={isActive("/contact")}
              className="hidden xl:inline-flex"
            >
              Contact
            </NavLink>
          </nav>

          <div className="flex items-center gap-2.5">
            <ButtonLink href="/employers#enquiry" size="sm" className="hidden sm:inline-flex">
              Hire Talent
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy transition-colors hover:bg-navy-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 lg:hidden"
            >
              <Icon name="Menu" size={20} />
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-navy-950/50 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
          >
            <div className="flex h-[4.5rem] items-center justify-between border-b border-line px-5">
              <Logo />
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy transition-colors hover:bg-navy-50"
              >
                <Icon name="X" size={20} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
              <ul className="space-y-1">
                <MobileLink href="/" active={pathname === "/"}>
                  Home
                </MobileLink>
                <MobileLink href="/about" active={isActive("/about")}>
                  About
                </MobileLink>

                <li>
                  <MobileDisclosure
                    label="Services"
                    open={mobileSection === "services"}
                    onToggle={() =>
                      setMobileSection(mobileSection === "services" ? null : "services")
                    }
                    items={services.map((service) => ({
                      href: `/services/${service.slug}`,
                      label: service.title,
                    }))}
                    allHref="/services"
                    allLabel="All services"
                  />
                </li>

                <li>
                  <MobileDisclosure
                    label="Industries"
                    open={mobileSection === "industries"}
                    onToggle={() =>
                      setMobileSection(mobileSection === "industries" ? null : "industries")
                    }
                    items={industries.map((industry) => ({
                      href: `/industries/${industry.slug}`,
                      label: industry.name,
                    }))}
                    allHref="/industries"
                    allLabel="All industries"
                  />
                </li>

                <MobileLink href="/employers" active={isActive("/employers")}>
                  For Employers
                </MobileLink>
                <MobileLink href="/candidates" active={isActive("/candidates")}>
                  For Candidates
                </MobileLink>
                <MobileLink href="/jobs" active={isActive("/jobs")}>
                  Jobs
                </MobileLink>
                <MobileLink href="/partner" active={isActive("/partner")}>
                  Partner With Us
                </MobileLink>
                <MobileLink href="/contact" active={isActive("/contact")}>
                  Contact
                </MobileLink>
              </ul>

              <div className="mt-7 space-y-3">
                <ButtonLink href="/employers#enquiry" className="w-full">
                  Hire Talent
                </ButtonLink>
                <ButtonLink href="/candidates#register" variant="outline" className="w-full">
                  Submit Your Resume
                </ButtonLink>
              </div>

              <div className="mt-8 space-y-2.5 border-t border-line pt-6 text-sm text-ink-soft">
                {site.contactReady.email ? (
                  <a href={`mailto:${site.contact.email}`} className="flex items-center gap-2 hover:text-brand-700">
                    <Icon name="Mail" size={16} className="text-brand-600" />
                    {site.contact.email}
                  </a>
                ) : (
                  <p className="flex items-center gap-2">
                    <Icon name="Mail" size={16} className="text-brand-600" />
                    {site.placeholderLabels.email}
                  </p>
                )}
                {site.contactReady.phone ? (
                  <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-brand-700">
                    <Icon name="Phone" size={16} className="text-brand-600" />
                    {site.contact.phone}
                  </a>
                ) : (
                  <p className="flex items-center gap-2">
                    <Icon name="Phone" size={16} className="text-brand-600" />
                    {site.placeholderLabels.phone}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

function NavLink({
  href,
  active,
  children,
  className,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "relative inline-flex items-center rounded px-2.5 py-2 text-[0.83rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 xl:px-3",
        active ? "text-brand-700" : "text-ink-soft hover:text-navy",
        className,
      )}
    >
      {children}
      {active && (
        <span className="absolute inset-x-2.5 -bottom-0.5 h-[2px] rounded-full bg-brand-600 xl:inset-x-3" aria-hidden="true" />
      )}
    </Link>
  );
}

function Dropdown({
  label,
  href,
  active,
  open,
  onOpen,
  onToggle,
  onScheduleClose,
  onCancelClose,
  items,
  panelLabel,
  panelWidth,
  footerHref,
  footerLabel,
}: {
  label: string;
  href: string;
  active: boolean;
  open: boolean;
  onOpen: () => void;
  onToggle: () => void;
  onScheduleClose: () => void;
  onCancelClose: () => void;
  items: { href: string; label: string; meta: string; icon: string }[];
  panelLabel: string;
  panelWidth: "default" | "wide";
  footerHref: string;
  footerLabel: string;
}) {
  return (
    <div
      className="relative"
      onMouseEnter={() => {
        onCancelClose();
        onOpen();
      }}
      onMouseLeave={onScheduleClose}
    >
      <div className="flex items-center">
        <Link
          href={href}
          aria-current={active ? "page" : undefined}
          className={cn(
            "inline-flex items-center rounded py-2 pl-2.5 pr-1 text-[0.83rem] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 xl:pl-3",
            active ? "text-brand-700" : "text-ink-soft hover:text-navy",
          )}
        >
          {label}
        </Link>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-haspopup="true"
          aria-label={`${open ? "Close" : "Open"} ${label} menu`}
          className="inline-flex h-8 w-5 items-center justify-center rounded text-ink-muted transition-colors hover:text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <Icon
            name="ChevronDown"
            size={14}
            className={cn("transition-transform duration-200", open && "rotate-180")}
          />
        </button>
      </div>

      {open && (
        <div
          className={cn(
            "absolute left-0 top-full z-50 pt-2",
            panelWidth === "wide" ? "w-[42rem]" : "w-[34rem]",
          )}
        >
          <div className="overflow-hidden rounded-lg border border-line bg-white shadow-lift">
            <div className="flex items-center justify-between border-b border-line bg-sky-pale px-4 py-2.5">
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-ink-muted">
                {panelLabel}
              </span>
              <span className="text-[0.65rem] font-medium text-ink-muted">
                {items.length} areas
              </span>
            </div>
            <ul className={cn("grid gap-0.5 p-2", panelWidth === "wide" ? "grid-cols-2" : "grid-cols-2")}>
              {items.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-start gap-2.5 rounded-md px-2.5 py-2 transition-colors hover:bg-sky-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
                  >
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded border border-line bg-white text-brand-600 transition-colors group-hover:border-brand-200 group-hover:bg-brand-50">
                      <Icon name={item.icon} size={14} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[0.82rem] font-medium leading-snug text-navy group-hover:text-brand-700">
                        {item.label}
                      </span>
                      <span className="block text-[0.68rem] text-ink-muted">{item.meta}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="border-t border-line bg-sky-pale px-4 py-2.5">
              <Link
                href={footerHref}
                className="inline-flex items-center gap-1.5 text-[0.78rem] font-semibold text-brand-700 hover:text-brand-800"
              >
                {footerLabel}
                <Icon name="ArrowRight" size={13} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MobileLink({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        aria-current={active ? "page" : undefined}
        className={cn(
          "flex items-center justify-between rounded-md px-3 py-3 text-[0.95rem] font-medium transition-colors",
          active ? "bg-brand-50 text-brand-700" : "text-ink hover:bg-navy-50",
        )}
      >
        {children}
        <Icon name="ChevronRight" size={15} className="text-ink-muted" />
      </Link>
    </li>
  );
}

function MobileDisclosure({
  label,
  open,
  onToggle,
  items,
  allHref,
  allLabel,
}: {
  label: string;
  open: boolean;
  onToggle: () => void;
  items: { href: string; label: string }[];
  allHref: string;
  allLabel: string;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-md px-3 py-3 text-[0.95rem] font-medium text-ink transition-colors hover:bg-navy-50"
      >
        {label}
        <Icon
          name="ChevronDown"
          size={16}
          className={cn("text-ink-muted transition-transform duration-200", open && "rotate-180")}
        />
      </button>
      {open && (
        <div className="mb-1 ml-3 border-l border-line pl-3">
          <Link
            href={allHref}
            className="block rounded-md px-2.5 py-2 text-[0.85rem] font-semibold text-brand-700 hover:bg-sky-soft"
          >
            {allLabel}
          </Link>
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block rounded-md px-2.5 py-2 text-[0.85rem] text-ink-soft hover:bg-sky-soft hover:text-navy"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
