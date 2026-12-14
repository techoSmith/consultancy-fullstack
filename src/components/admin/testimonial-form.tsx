"use client";

import { useActionState } from "react";
import { saveTestimonialAction } from "@/app/admin/actions";
import { Field, Input, Textarea } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import type { ActionState } from "@/lib/admin";

const initialState: ActionState = {};

export function TestimonialForm() {
  const [state, formAction, pending] = useActionState(saveTestimonialAction, initialState);

  return (
    <form action={formAction} className="space-y-4">
      {state.error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[0.8rem] text-rose-900"
        >
          <Icon name="AlertCircle" size={15} className="mt-0.5 shrink-0" />
          {state.error}
        </div>
      )}

      <Field label="Quote" htmlFor="quote" required hint="Paste the feedback exactly as it was given.">
        <Textarea id="quote" name="quote" rows={4} required maxLength={1200} />
      </Field>

      <Field label="Name" htmlFor="author" required>
        <Input id="author" name="author" required maxLength={120} />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Role" htmlFor="role">
          <Input id="role" name="role" maxLength={120} />
        </Field>
        <Field label="Company" htmlFor="company">
          <Input id="company" name="company" maxLength={120} />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Display order" htmlFor="sortOrder" hint="Lower numbers appear first.">
          <Input id="sortOrder" name="sortOrder" type="number" defaultValue={0} />
        </Field>
        <label className="flex items-end gap-2 pb-2.5 text-[0.8rem] font-medium text-navy">
          <input
            type="checkbox"
            name="published"
            className="h-4 w-4 rounded border-line text-brand-600 accent-brand-600 focus:ring-2 focus:ring-brand-500/30"
          />
          Publish on the homepage
        </label>
      </div>

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-md bg-brand-600 px-5 text-[0.84rem] font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending && <Icon name="Loader2" size={15} className="animate-spin" />}
        {pending ? "Saving…" : "Save testimonial"}
      </button>
    </form>
  );
}
