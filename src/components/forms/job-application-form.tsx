"use client";

import { useRef, useState } from "react";
import { Checkbox, Field, FileField, FormStatus, Input, Select, SubmitButton, Textarea } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Honeypot, useLeadForm } from "@/components/forms/use-form";
import { experienceOptions } from "@/lib/site";

const ALLOWED = [".pdf", ".doc", ".docx"];
const MAX_BYTES = 5 * 1024 * 1024;

export function JobApplicationForm({ jobId, jobTitle }: { jobId: string; jobTitle: string }) {
  const formRef = useRef<HTMLFormElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [consent, setConsent] = useState(false);
  const [fileError, setFileError] = useState<string | undefined>();
  const { state, submitFormData, reset } = useLeadForm();

  function handleFile(next: File | null) {
    setFileError(undefined);
    if (!next) {
      setFile(null);
      return;
    }
    const extension = next.name.slice(next.name.lastIndexOf(".")).toLowerCase();
    if (!ALLOWED.includes(extension)) {
      setFileError("Only PDF, DOC and DOCX files are accepted.");
      setFile(null);
      return;
    }
    if (next.size > MAX_BYTES) {
      setFileError("The file is larger than 5 MB. Please upload a smaller version.");
      setFile(null);
      return;
    }
    setFile(next);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!file) {
      setFileError("Please attach your resume to apply for this role.");
      return;
    }
    if (!consent) return;

    const form = event.currentTarget;
    const formData = new FormData(form);
    formData.set("jobId", jobId);
    const ok = await submitFormData("/api/applications", formData);
    if (ok) {
      form.reset();
      setFile(null);
      setConsent(false);
    }
  }

  if (state.status === "success") {
    return (
      <div className="space-y-4">
        <FormStatus
          state="success"
          title="Application submitted"
          message={`Your application for ${jobTitle} has been received. Every application is reviewed by a consultant, and you will be contacted if your profile is shortlisted for the next stage.`}
          reference={state.reference}
        />
        <button
          type="button"
          onClick={reset}
          className="text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
        >
          Apply for another role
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
        <Field label="Current location" htmlFor="location">
          <Input id="location" name="location" placeholder="City, State" maxLength={120} />
        </Field>
        <Field label="Total experience" htmlFor="experience">
          <Select id="experience" name="experience" defaultValue="">
            <option value="">Select experience</option>
            {experienceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Notice period / availability" htmlFor="coverNote" hint="Optional — included with your application.">
          <Input id="coverNote" name="coverNote" placeholder="e.g. 30 days" maxLength={2000} />
        </Field>
      </div>

      <FileField
        id="resume"
        name="resume"
        accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        file={file}
        onChange={handleFile}
        required
        error={fileError}
        hint="Maximum 5 MB. Stored privately and shared only in connection with your application."
      />

      <Checkbox
        name="consent"
        checked={consent}
        onChange={setConsent}
        required
        label={
          <>
            I consent to Consultancy Solutions processing my application and sharing my profile with the hiring
            organisation for this role. I have read the{" "}
            <a href="/candidate-consent" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
              candidate data consent
            </a>
            .
          </>
        }
      />

      {state.status === "error" && (
        <FormStatus state="error" title="Application not submitted" message={state.message} />
      )}

      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-muted">
          <Icon name="ShieldCheck" size={13} className="mt-0.5 shrink-0" />
          Consultancy Solutions never charges candidates for applying or placement.
        </p>
        <SubmitButton loading={state.status === "submitting"} loadingText="Submitting application…">
          Submit Application
        </SubmitButton>
      </div>
    </form>
  );
}
