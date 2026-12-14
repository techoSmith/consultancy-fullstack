"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Container } from "@/components/ui/section";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // The digest helps correlate the client error with the server log.
    console.error("Unhandled application error", error.digest ?? "");
  }, [error]);

  return (
    <section className="bg-white">
      <Container className="flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-rose-50 text-rose-600 ring-1 ring-rose-200">
          <Icon name="AlertCircle" size={24} />
        </span>
        <p className="mt-6 font-display text-[0.72rem] font-bold uppercase tracking-[0.22em] text-rose-600">
          Something went wrong
        </p>
        <h1 className="mt-3 max-w-2xl font-display text-display-lg font-bold text-navy">
          This page could not be loaded.
        </h1>
        <p className="mt-4 max-w-xl text-[0.96rem] leading-relaxed text-ink-soft">
          The error has been logged. You can try again, or use the links below to continue browsing. If
          the problem persists, please tell us what you were doing when it happened.
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button type="button" onClick={reset} size="lg">
            <Icon name="RefreshCw" size={16} />
            Try again
          </Button>
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-md border border-line px-6 text-[0.95rem] font-semibold text-navy transition-colors hover:bg-sky-pale"
          >
            Back to home
            <Icon name="ArrowRight" size={16} />
          </Link>
        </div>

        {error.digest && (
          <p className="mt-8 text-[0.75rem] text-ink-muted">
            Reference: <span className="font-mono">{error.digest}</span>
          </p>
        )}

        <p className="mt-6 text-[0.8rem] text-ink-muted">
          Need help now?{" "}
          <Link href="/contact" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
            Contact the team
          </Link>
          .
        </p>
      </Container>
    </section>
  );
}
