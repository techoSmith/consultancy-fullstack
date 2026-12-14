"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { logoutAction } from "@/app/admin/actions";
import { cn } from "@/lib/utils";

export type AdminUser = {
  name: string;
  email: string;
  role: string;
};

export type AdminCounts = {
  enquiries: number;
  candidates: number;
  applications: number;
  messages: number;
  partnerships: number;
  publishedJobs: number;
};

type NavItem = {
  href: string;
  label: string;
  icon: string;
  count?: number;
  adminOnly?: boolean;
};

export function AdminShell({
  user,
  counts,
  children,
}: {
  user: AdminUser;
  counts: AdminCounts;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const groups: { title: string; items: NavItem[] }[] = [
    {
      title: "Overview",
      items: [{ href: "/admin", label: "Dashboard", icon: "LayoutDashboard" }],
    },
    {
      title: "Pipeline",
      items: [
        { href: "/admin/enquiries", label: "Employer enquiries", icon: "Building2", count: counts.enquiries },
        { href: "/admin/partners", label: "Partnerships", icon: "Handshake", count: counts.partnerships },
        { href: "/admin/contacts", label: "Contact messages", icon: "Inbox", count: counts.messages },
      ],
    },
    {
      title: "Talent",
      items: [
        { href: "/admin/candidates", label: "Candidates", icon: "UserRound", count: counts.candidates },
        { href: "/admin/applications", label: "Applications", icon: "FileSignature", count: counts.applications },
        { href: "/admin/jobs", label: "Job postings", icon: "Briefcase" },
      ],
    },
    {
      title: "Content",
      items: [
        { href: "/admin/testimonials", label: "Testimonials", icon: "Quote" },
        { href: "/admin/settings", label: "Site content", icon: "Settings2" },
      ],
    },
    {
      title: "System",
      items: [
        { href: "/admin/emails", label: "Email outbox", icon: "MailOpen" },
        { href: "/admin/audit", label: "Audit log", icon: "ClipboardCheck", adminOnly: true },
      ],
    },
  ];

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname === href || pathname.startsWith(`${href}/`);

  const visibleGroups = groups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => !item.adminOnly || user.role === "ADMIN"),
    }))
    .filter((group) => group.items.length > 0);

  const navContent = (
    <nav aria-label="Admin sections" className="flex-1 space-y-6 overflow-y-auto px-3 py-4">
      {visibleGroups.map((group) => (
        <div key={group.title}>
          <p className="px-3 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-navy-400">
            {group.title}
          </p>
          <ul className="mt-2 space-y-0.5">
            {group.items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "flex items-center gap-2.5 rounded-md px-3 py-2 text-[0.83rem] font-medium transition-colors",
                    isActive(item.href)
                      ? "bg-brand-600 text-white"
                      : "text-navy-200 hover:bg-white/5 hover:text-white",
                  )}
                >
                  <Icon name={item.icon} size={16} className="shrink-0" />
                  <span className="flex-1 truncate">{item.label}</span>
                  {typeof item.count === "number" && item.count > 0 && (
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[0.62rem] font-bold tabular-nums",
                        isActive(item.href) ? "bg-white/20 text-white" : "bg-white/10 text-navy-100",
                      )}
                    >
                      {item.count}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </nav>
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <a
        href="#admin-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-navy focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to admin content
      </a>

      {/* Mobile bar */}
      <div className="sticky top-0 z-40 flex h-14 items-center gap-3 border-b border-navy-800 bg-navy px-4 lg:hidden">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-label={open ? "Close admin menu" : "Open admin menu"}
          className="flex h-9 w-9 items-center justify-center rounded-md border border-white/15 text-white"
        >
          <Icon name={open ? "X" : "Menu"} size={17} />
        </button>
        <span className="font-display text-[0.9rem] font-bold text-white">Admin</span>
        <Link href="/" className="ml-auto text-[0.75rem] font-semibold text-brand-200">
          View site
        </Link>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close admin menu"
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-navy-950/60"
          />
          <div className="relative flex h-full w-72 max-w-[85vw] flex-col bg-navy-950">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3.5">
              <Logo variant="light" />
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close admin menu"
                className="flex h-8 w-8 items-center justify-center rounded-md border border-white/15 text-white"
              >
                <Icon name="X" size={15} />
              </button>
            </div>
            {navContent}
          </div>
        </div>
      )}

      <div className="lg:flex">
        {/* Desktop sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r border-navy-800 bg-navy-950 lg:flex">
          <div className="border-b border-white/10 px-4 py-4">
            <Logo variant="light" />
            <p className="mt-2 text-[0.65rem] uppercase tracking-[0.16em] text-navy-400">
              Administration
            </p>
          </div>
          {navContent}
          <div className="border-t border-white/10 px-4 py-4">
            <p className="truncate text-[0.8rem] font-semibold text-white">{user.name}</p>
            <p className="truncate text-[0.7rem] text-navy-300">{user.email}</p>
            <div className="mt-3 flex items-center gap-2">
              <Link
                href="/"
                target="_blank"
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md border border-white/15 px-2 py-1.5 text-[0.72rem] font-semibold text-navy-100 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon name="ExternalLink" size={12} />
                View site
              </Link>
              <form action={logoutAction}>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1.5 rounded-md border border-white/15 px-2 py-1.5 text-[0.72rem] font-semibold text-navy-100 transition-colors hover:bg-white/10 hover:text-white"
                >
                  <Icon name="LogOut" size={12} />
                  Sign out
                </button>
              </form>
            </div>
          </div>
        </aside>

        <main id="admin-content" className="min-w-0 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
