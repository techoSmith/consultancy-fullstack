"use client";

import { useRef, useState } from "react";
import { Checkbox, Field, FormStatus, Input, Select, SubmitButton, Textarea } from "@/components/ui/field";
import { Honeypot, useLeadForm } from "@/components/forms/use-form";
import { partnerTypes } from "@/lib/site";

export function PartnershipForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [acknowledged, setAcknowledged] = useState(false);
  const { state, submitJson, reset } = useLeadForm();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    const ok = await submitJson("/api/partnerships", payload as Record<string, unknown>);
    if (ok) formRef.current?.reset();
  }

  if (state.status === "success") {
    return (
      <div className="space-y-4">
        <FormStatus
          state="success"
          title="Partnership enquiry received"
          message="Thank you for your interest. We will review your details and arrange an introductory conversation if there is a fit with our current mandates. Commercial terms are only discussed and documented after that conversation."
          reference={state.reference}
        />
        <button
          type="button"
          onClick={reset}
          className="text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="relative space-y-5" noValidate>
      <Honeypot />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full name" htmlFor="fullName" required>
          <Input id="fullName" name="fullName" placeholder="Your full name" autoComplete="name" required maxLength={120} />
        </Field>
        <Field label="Email address" htmlFor="email" required>
          <Input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={180} />
        </Field>
        <Field label="Phone number" htmlFor="phone" required>
          <Input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" autoComplete="tel" required maxLength={20} />
        </Field>
        <Field label="Partnership type" htmlFor="partnerType" required>
          <Select id="partnerType" name="partnerType" defaultValue="" required>
            <option value="" disabled>
              Select partnership type
            </option>
            {partnerTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Organisation or practice name" htmlFor="organisation">
          <Input id="organisation" name="organisation" placeholder="Optional" maxLength={160} />
        </Field>
        <Field label="Recruitment experience" htmlFor="experience">
          <Select id="experience" name="experience" defaultValue="">
            <option value="">Select experience</option>
            <option value="Less than 2 years">Less than 2 years</option>
            <option value="2–5 years">2–5 years</option>
            <option value="5–10 years">5–10 years</option>
            <option value="10+ years">10+ years</option>
          </Select>
        </Field>
      </div>

      <Field
        label="Sectors, roles and regions you cover"
        htmlFor="message"
        hint="Tell us about the roles you can support and how you work."
      >
        <Textarea
          id="message"
          name="message"
          rows={4}
          maxLength={2000}
          placeholder="Example: Technology hiring in Pune and Bengaluru, mid to senior engineering roles, 6 years of agency experience."
        />
      </Field>

      <Checkbox
        name="acknowledge"
        checked={acknowledged}
        onChange={setAcknowledged}
        label={
          <>
            I understand that partnership terms, including any commercial arrangement, will be agreed in
            writing after an introductory conversation, and I agree to the{" "}
            <a href="/privacy-policy" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
              privacy policy
            </a>
            .
          </>
        }
      />

      {state.status === "error" && (
        <FormStatus state="error" title="Submission not completed" message={state.message} />
      )}

      <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
        <p className="text-[0.75rem] leading-relaxed text-ink-muted">
          No commission, fee or payment terms are promised on this website.
        </p>
        <SubmitButton loading={state.status === "submitting"} loadingText="Submitting…">
          Register Interest
        </SubmitButton>
      </div>
    </form>
  );
}
