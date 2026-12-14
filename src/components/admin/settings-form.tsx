"use client";

import { useActionState } from "react";
import { saveSettingsAction } from "@/app/admin/actions";
import { Field, Input, Textarea } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { services } from "@/lib/content/services";
import type { ActionState } from "@/lib/admin";

const initialState: ActionState = {};

export type SettingsValues = {
  announcementText: string;
  announcementLinkLabel: string;
  announcementLinkHref: string;
  announcementEnabled: boolean;
  serviceOverrides: Record<string, { summary: string; overview: string }>;
};

export function SettingsForm({ values }: { values: SettingsValues }) {
  const [state, formAction, pending] = useActionState(saveSettingsAction, initialState);

  return (
    <form action={formAction} className="space-y-6">
      {state.error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[0.82rem] text-rose-900"
        >
          <Icon name="AlertCircle" size={15} className="mt-0.5 shrink-0" />
          {state.error}
        </div>
      )}

      {state.success && (
        <div
          role="status"
          className="flex items-start gap-2 rounded-md border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-[0.82rem] text-emerald-900"
        >
          <Icon name="CheckCircle2" size={15} className="mt-0.5 shrink-0" />
          {state.success}
        </div>
      )}

      <fieldset className="space-y-4">
        <legend className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Announcement bar
        </legend>

        <Field
          label="Announcement text"
          htmlFor="announcement.text"
          hint="Shown in the dark bar above the navigation on every page."
        >
          <Textarea
            id="announcement.text"
            name="announcement.text"
            rows={2}
            maxLength={240}
            defaultValue={values.announcementText}
          />
        </Field>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Link label" htmlFor="announcement.linkLabel">
            <Input
              id="announcement.linkLabel"
              name="announcement.linkLabel"
              maxLength={80}
              defaultValue={values.announcementLinkLabel}
            />
          </Field>
          <Field label="Link address" htmlFor="announcement.linkHref" hint="Internal path, e.g. /employers#enquiry">
            <Input
              id="announcement.linkHref"
              name="announcement.linkHref"
              maxLength={200}
              defaultValue={values.announcementLinkHref}
            />
          </Field>
        </div>

        <label className="flex items-center gap-2 text-[0.8rem] font-medium text-navy">
          <input
            type="checkbox"
            name="announcement.enabled"
            defaultChecked={values.announcementEnabled}
            className="h-4 w-4 rounded border-line text-brand-600 accent-brand-600 focus:ring-2 focus:ring-brand-500/30"
          />
          Show the announcement bar
        </label>
      </fieldset>

      <fieldset className="space-y-3 border-t border-slate-200 pt-6">
        <legend className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Service copy overrides
        </legend>
        <p className="text-[0.79rem] leading-relaxed text-ink-muted">
          The service pages use the copy written in the content files. Override the summary or overview
          here when a change is needed without a code edit. Clearing a field restores the original copy.
        </p>

        <div className="divide-y divide-slate-100 rounded-lg border border-slate-200">
          {services.map((service) => (
            <details key={service.slug} className="group">
              <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 text-[0.84rem] font-semibold text-navy hover:bg-slate-50">
                <span>{service.title}</span>
                <Icon
                  name="ChevronDown"
                  size={15}
                  className="text-ink-muted transition-transform group-open:rotate-180"
                />
              </summary>
              <div className="space-y-4 border-t border-slate-100 px-4 py-4">
                <Field
                  label="Summary override"
                  htmlFor={`service:${service.slug}:summary`}
                  hint="Leave empty to use the original summary."
                >
                  <Textarea
                    id={`service:${service.slug}:summary`}
                    name={`service:${service.slug}:summary`}
                    rows={2}
                    maxLength={400}
                    defaultValue={values.serviceOverrides[service.slug]?.summary ?? ""}
                  />
                </Field>
                <Field
                  label="Overview override"
                  htmlFor={`service:${service.slug}:overview`}
                  hint="Leave empty to use the original overview."
                >
                  <Textarea
                    id={`service:${service.slug}:overview`}
                    name={`service:${service.slug}:overview`}
                    rows={4}
                    maxLength={4000}
                    defaultValue={values.serviceOverrides[service.slug]?.overview ?? ""}
                  />
                </Field>
              </div>
            </details>
          ))}
        </div>
      </fieldset>

      <div className="flex items-center justify-end border-t border-slate-200 pt-5">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-brand-600 px-5 text-[0.84rem] font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending && <Icon name="Loader2" size={15} className="animate-spin" />}
          {pending ? "Saving…" : "Save settings"}
        </button>
      </div>
    </form>
  );
}
