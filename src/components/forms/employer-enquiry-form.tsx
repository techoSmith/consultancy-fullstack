"use client";

import { useRef } from "react";
import { Field, FormStatus, Input, Select, SubmitButton, Textarea } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Honeypot, useLeadForm } from "@/components/forms/use-form";
import { industries } from "@/lib/content/industries";

const employmentOptions = [
  "Full-time",
  "Contract",
  "Temporary",
  "Internship",
  "Campus / fresher intake",
  "Not sure yet",
];

export function EmployerEnquiryForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const { state, submitJson, reset } = useLeadForm();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    const ok = await submitJson("/api/employer-enquiries", payload as Record<string, unknown>);
    if (ok) formRef.current?.reset();
  }

  if (state.status === "success") {
    return (
      <div className="space-y-4">
        <FormStatus
          state="success"
          title="Hiring requirement received"
          message="Your requirement has been recorded. A consultant will review the details and respond using the contact information you provided. If the requirement is urgent, you can also call us directly."
          reference={state.reference}
        />
        <button
          type="button"
          onClick={reset}
          className="text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
        >
          Submit another requirement
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="relative space-y-5" noValidate>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Company name" htmlFor="companyName" required>
          <Input
            id="companyName"
            name="companyName"
            placeholder="Registered company name"
            autoComplete="organization"
            required
            maxLength={160}
          />
        </Field>
        <Field label="Contact person" htmlFor="contactPerson" required>
          <Input
            id="contactPerson"
            name="contactPerson"
            placeholder="Your full name"
            autoComplete="name"
            required
            maxLength={120}
          />
        </Field>
        <Field label="Business email" htmlFor="email" required>
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="you@company.com"
            autoComplete="email"
            required
            maxLength={180}
          />
        </Field>
        <Field label="Phone number" htmlFor="phone" required hint="Include country or STD code.">
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 XXXXX XXXXX"
            autoComplete="tel"
            required
            maxLength={20}
          />
        </Field>
        <Field label="Industry" htmlFor="industry" required>
          <Select id="industry" name="industry" defaultValue="" required>
            <option value="" disabled>
              Select industry
            </option>
            {industries.map((industry) => (
              <option key={industry.slug} value={industry.name}>
                {industry.name}
              </option>
            ))}
            <option value="Other">Other</option>
          </Select>
        </Field>
        <Field label="Employment type" htmlFor="employmentType">
          <Select id="employmentType" name="employmentType" defaultValue="">
            <option value="">Select type</option>
            {employmentOptions.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </Field>
      </div>

      <Field
        label="Hiring requirements"
        htmlFor="hiringRequirements"
        required
        hint="Roles, skills, locations and any non-negotiables. A formal job description is not required at this stage."
      >
        <Textarea
          id="hiringRequirements"
          name="hiringRequirements"
          rows={5}
          required
          maxLength={2000}
          placeholder="Example: Two senior backend engineers in Bengaluru with Java and cloud experience, joining within 45 days."
        />
      </Field>

      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Number of positions" htmlFor="positions" hint="An approximate number is fine.">
          <Input id="positions" name="positions" placeholder="e.g. 2–5" maxLength={60} />
        </Field>
        <Field label="Additional message" htmlFor="message" hint="Timeline, budget context or anything else useful.">
          <Input id="message" name="message" placeholder="Optional" maxLength={2000} />
        </Field>
      </div>

      {state.status === "error" && (
        <FormStatus
          state="error"
          title="Submission not completed"
          message={state.message}
        />
      )}

      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-muted">
          <Icon name="Lock" size={13} className="mt-0.5 shrink-0" />
          Your information is used only to respond to this enquiry. See our{" "}
          <a href="/privacy-policy" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
            Privacy Policy
          </a>
          .
        </p>
        <SubmitButton loading={state.status === "submitting"} loadingText="Submitting requirement…">
          Submit Hiring Requirement
        </SubmitButton>
      </div>
    </form>
  );
}
