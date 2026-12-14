import type { Metadata } from "next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";
import { Icon } from "@/components/ui/icon";
import { Logo } from "@/components/ui/logo";
import { getSessionUser } from "@/lib/auth";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admin sign in",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const user = await getSessionUser();
  if (user) redirect("/admin");

  const params = await searchParams;
  const rawNext = Array.isArray(params.next) ? params.next[0] : params.next;
  const next = rawNext && rawNext.startsWith("/admin") && !rawNext.startsWith("//") ? rawNext : "";

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-navy p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 78% 12%, #4a9bd6 0, transparent 45%), linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "auto, 64px 64px, 64px 64px",
          }}
        />
        <div className="relative">
          <Logo variant="light" />
        </div>
        <div className="relative max-w-md">
          <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-brand-200">
            Restricted area
          </p>
          <h1 className="mt-3 font-display text-[2rem] font-bold leading-tight text-white">
            Consultancy Solutions administration
          </h1>
          <p className="mt-4 text-[0.92rem] leading-relaxed text-navy-100">
            This area manages enquiries, candidates, applications, job postings and site content. Access
            is limited to authorised team members. There is no public registration.
          </p>
          <ul className="mt-7 space-y-2.5">
            {[
              "Session-based access with an automatic expiry",
              "Every status change is written to the audit log",
              "Candidate resumes are served only to signed-in staff",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-[0.85rem] text-navy-100">
                <Icon name="ShieldCheck" size={15} className="mt-0.5 shrink-0 text-brand-300" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <p className="relative text-[0.75rem] text-navy-300">
          © {new Date().getFullYear()} {site.legalName}. Authorised access only.
        </p>
      </div>

      <div className="flex items-center justify-center bg-slate-50 px-5 py-12 sm:px-8">
        <div className="w-full max-w-sm">
          <div className="lg:hidden">
            <Logo />
          </div>

          <h2 className="mt-6 font-display text-[1.4rem] font-bold text-navy lg:mt-0">Sign in</h2>
          <p className="mt-1.5 text-[0.83rem] text-ink-muted">
            Use the administrator account created during setup.
          </p>

          <div className="mt-6 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
            <LoginForm next={next} />
          </div>

          <div className="mt-5 rounded-md border border-dashed border-amber-300 bg-amber-50/70 p-4">
            <p className="flex items-center gap-2 text-[0.78rem] font-semibold text-amber-900">
              <Icon name="Lock" size={14} />
              Forgotten password
            </p>
            <p className="mt-1 text-[0.76rem] leading-relaxed text-amber-800">
              Password resets are performed by the site administrator. Contact the person who manages
              this deployment — there is no self-service reset on this website.
            </p>
          </div>

          <p className="mt-6 text-center text-[0.76rem] text-ink-muted">
            <Link href="/" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
              Return to the public website
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
