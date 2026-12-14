"use client";

import { useRef } from "react";
import { Field, FormStatus, Input, SubmitButton, Textarea } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Honeypot, useLeadForm } from "@/components/forms/use-form";

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const { state, submitJson, reset } = useLeadForm();

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget).entries());
    const ok = await submitJson("/api/contact", payload as Record<string, unknown>);
    if (ok) formRef.current?.reset();
  }

  if (state.status === "success") {
    return (
      <div className="space-y-4">
        <FormStatus
          state="success"
          title="Message sent"
          message="Thank you for getting in touch. Your message is in our enquiry queue and a member of the team will respond using the details you provided."
          reference={state.reference}
        />
        <button
          type="button"
          onClick={reset}
          className="text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
        >
          Send another message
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
        <Field label="Phone number" htmlFor="phone">
          <Input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" autoComplete="tel" maxLength={20} />
        </Field>
        <Field label="Company name" htmlFor="company">
          <Input id="company" name="company" placeholder="Optional" autoComplete="organization" maxLength={160} />
        </Field>
      </div>

      <Field label="Subject" htmlFor="subject" required>
        <Input
          id="subject"
          name="subject"
          placeholder="e.g. Hiring requirement, candidate query, partnership"
          required
          maxLength={160}
        />
      </Field>

      <Field label="Message" htmlFor="message" required>
        <Textarea
          id="message"
          name="message"
          rows={5}
          required
          maxLength={3000}
          placeholder="Please share the details we need to respond usefully."
        />
      </Field>

      {state.status === "error" && (
        <FormStatus state="error" title="Message not sent" message={state.message} />
      )}

      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-muted">
          <Icon name="Lock" size={13} className="mt-0.5 shrink-0" />
          We use your details only to respond to this message.
        </p>
        <SubmitButton loading={state.status === "submitting"} loadingText="Sending…">
          Send Message
        </SubmitButton>
      </div>
    </form>
  );
}
