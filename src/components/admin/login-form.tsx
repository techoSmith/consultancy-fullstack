"use client";

import { useActionState } from "react";
import { loginAction } from "@/app/admin/actions";
import { Icon } from "@/components/ui/icon";
import type { ActionState } from "@/lib/admin";

const initialState: ActionState = {};

export function LoginForm({ next }: { next?: string }) {
  const [state, formAction, pending] = useActionState(loginAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {next && <input type="hidden" name="next" value={next} />}

      {state.error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[0.82rem] text-rose-900"
        >
          <Icon name="AlertCircle" size={15} className="mt-0.5 shrink-0" />
          {state.error}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-[0.78rem] font-semibold text-navy">
          Email address
        </label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          required
          maxLength={180}
          placeholder="admin@yourdomain.com"
          className="h-11 w-full rounded-md border border-line bg-white px-3.5 text-[0.9rem] text-ink transition-colors placeholder:text-ink-muted/60 hover:border-navy-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-[0.78rem] font-semibold text-navy">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          maxLength={200}
          placeholder="••••••••••••"
          className="h-11 w-full rounded-md border border-line bg-white px-3.5 text-[0.9rem] text-ink transition-colors placeholder:text-ink-muted/60 hover:border-navy-200 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
        />
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-md bg-brand-600 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending && <Icon name="Loader2" size={15} className="animate-spin" />}
        {pending ? "Signing in…" : "Sign in"}
        {!pending && <Icon name="ArrowRight" size={15} />}
      </button>
    </form>
  );
}
