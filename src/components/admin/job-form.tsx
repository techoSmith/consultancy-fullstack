"use client";

import { useActionState } from "react";
import { saveJobAction } from "@/app/admin/actions";
import { Field, Input, Select, Textarea } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { industries } from "@/lib/content/industries";
import { employmentTypes, workModes } from "@/lib/site";
import type { ActionState } from "@/lib/admin";

const initialState: ActionState = {};

export type JobFormValues = {
  id?: string;
  title: string;
  slug: string;
  clientName: string;
  discloseClient: boolean;
  industry: string;
  location: string;
  workMode: string;
  experienceMin: string;
  experienceMax: string;
  employmentType: string;
  salaryRange: string;
  summary: string;
  description: string;
  responsibilities: string;
  skills: string;
  status: string;
  featured: boolean;
  closesAt: string;
};

export function JobForm({ values }: { values: JobFormValues }) {
  const [state, formAction, pending] = useActionState(saveJobAction, initialState);

  return (
    <form action={formAction} className="space-y-6">
      {values.id && <input type="hidden" name="id" value={values.id} />}

      {state.error && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-md border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-[0.82rem] text-rose-900"
        >
          <Icon name="AlertCircle" size={15} className="mt-0.5 shrink-0" />
          {state.error}
        </div>
      )}

      <fieldset className="space-y-4">
        <legend className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Role
        </legend>

        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Job title" htmlFor="title" required className="sm:col-span-2">
            <Input id="title" name="title" required maxLength={160} defaultValue={values.title} placeholder="Senior Backend Engineer" />
          </Field>

          <Field
            label="URL slug"
            htmlFor="slug"
            hint="Leave empty to generate it from the title."
          >
            <Input id="slug" name="slug" maxLength={180} defaultValue={values.slug} placeholder="senior-backend-engineer" />
          </Field>

          <Field label="Industry" htmlFor="industry" required>
            <Input
              id="industry"
              name="industry"
              list="admin-industries"
              required
              maxLength={80}
              defaultValue={values.industry}
              placeholder="Information Technology"
            />
            <datalist id="admin-industries">
              {industries.map((industry) => (
                <option key={industry.slug} value={industry.name} />
              ))}
            </datalist>
          </Field>

          <Field label="Location" htmlFor="location" required>
            <Input id="location" name="location" required maxLength={120} defaultValue={values.location} placeholder="Bengaluru / Hybrid" />
          </Field>

          <Field label="Work mode" htmlFor="workMode" required>
            <Select id="workMode" name="workMode" defaultValue={values.workMode} required>
              {workModes.map((mode) => (
                <option key={mode} value={mode}>
                  {mode}
                </option>
              ))}
            </Select>
          </Field>

          <Field label="Employment type" htmlFor="employmentType" required>
            <Select id="employmentType" name="employmentType" defaultValue={values.employmentType} required>
              {employmentTypes
                .filter((type) => type !== "Any")
                .map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
            </Select>
          </Field>

          <Field label="Compensation range" htmlFor="salaryRange" hint="Leave empty if it should be discussed on application.">
            <Input id="salaryRange" name="salaryRange" maxLength={120} defaultValue={values.salaryRange} placeholder="₹18–24 LPA" />
          </Field>

          <Field label="Minimum experience (years)" htmlFor="experienceMin">
            <Input id="experienceMin" name="experienceMin" type="number" min={0} max={40} defaultValue={values.experienceMin} />
          </Field>

          <Field label="Maximum experience (years)" htmlFor="experienceMax">
            <Input id="experienceMax" name="experienceMax" type="number" min={0} max={40} defaultValue={values.experienceMax} />
          </Field>

          <Field label="Client name" htmlFor="clientName" hint="Only shown publicly when disclosure is enabled.">
            <Input id="clientName" name="clientName" maxLength={160} defaultValue={values.clientName} />
          </Field>

          <Field label="Closing date" htmlFor="closesAt" hint="Applications close after this date.">
            <Input id="closesAt" name="closesAt" type="date" defaultValue={values.closesAt} />
          </Field>
        </div>

        <div className="flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-[0.8rem] font-medium text-navy">
            <input
              type="checkbox"
              name="discloseClient"
              defaultChecked={values.discloseClient}
              className="h-4 w-4 rounded border-line text-brand-600 accent-brand-600 focus:ring-2 focus:ring-brand-500/30"
            />
            Disclose the client name publicly
          </label>
          <label className="flex items-center gap-2 text-[0.8rem] font-medium text-navy">
            <input
              type="checkbox"
              name="featured"
              defaultChecked={values.featured}
              className="h-4 w-4 rounded border-line text-brand-600 accent-brand-600 focus:ring-2 focus:ring-brand-500/30"
            />
            Feature this role
          </label>
        </div>
      </fieldset>

      <fieldset className="space-y-4 border-t border-slate-200 pt-6">
        <legend className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Content
        </legend>

        <Field
          label="Summary"
          htmlFor="summary"
          required
          hint="One or two sentences shown in listings and search results."
        >
          <Textarea id="summary" name="summary" rows={2} required maxLength={400} defaultValue={values.summary} />
        </Field>

        <Field
          label="Full description"
          htmlFor="description"
          required
          hint="Separate paragraphs with a blank line."
        >
          <Textarea id="description" name="description" rows={8} required maxLength={8000} defaultValue={values.description} />
        </Field>

        <Field
          label="Responsibilities"
          htmlFor="responsibilities"
          hint="One item per line."
        >
          <Textarea id="responsibilities" name="responsibilities" rows={6} maxLength={4000} defaultValue={values.responsibilities} />
        </Field>

        <Field label="Skills" htmlFor="skills" hint="One skill per line.">
          <Textarea id="skills" name="skills" rows={4} maxLength={2000} defaultValue={values.skills} />
        </Field>
      </fieldset>

      <fieldset className="space-y-4 border-t border-slate-200 pt-6">
        <legend className="text-[0.8rem] font-semibold uppercase tracking-[0.12em] text-ink-muted">
          Publication
        </legend>

        <Field
          label="Status"
          htmlFor="status"
          required
          hint="Draft roles are not visible on the website. Published roles appear on the jobs page immediately."
        >
          <Select id="status" name="status" defaultValue={values.status} required>
            <option value="DRAFT">Draft — not visible publicly</option>
            <option value="PUBLISHED">Published — visible and accepting applications</option>
            <option value="CLOSED">Closed — no longer accepting applications</option>
          </Select>
        </Field>
      </fieldset>

      <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-5">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-brand-600 px-5 text-[0.84rem] font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending && <Icon name="Loader2" size={15} className="animate-spin" />}
          {pending ? "Saving…" : values.id ? "Save changes" : "Create role"}
        </button>
      </div>
    </form>
  );
}
