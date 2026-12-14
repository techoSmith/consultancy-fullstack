"use client";

import { useRef, useState } from "react";
import { Checkbox, Field, FileField, FormStatus, Input, Select, SubmitButton } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { Honeypot, useLeadForm } from "@/components/forms/use-form";
import { experienceOptions, qualificationOptions } from "@/lib/site";

const MAX_BYTES = 5 * 1024 * 1024;
const ALLOWED = [".pdf", ".doc", ".docx"];

export function CandidateForm({ variant = "full" }: { variant?: "full" | "compact" }) {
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
      setFileError("Please attach your resume to continue.");
      return;
    }
    if (!consent) {
      setFileError(undefined);
      return;
    }
    const form = event.currentTarget;
    const formData = new FormData(form);
    const ok = await submitFormData("/api/candidates", formData);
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
          title="Profile submitted"
          message="Your profile and resume have been stored securely. Our recruitment team reviews every submission and will contact you if your experience matches a current or anticipated requirement."
          reference={state.reference}
        />
        <p className="text-sm text-ink-muted">
          You can withdraw your consent at any time — see the candidate data consent page for details.
        </p>
        <button
          type="button"
          onClick={reset}
          className="text-sm font-semibold text-brand-700 underline decoration-brand-300 underline-offset-4 hover:text-brand-800"
        >
          Submit another profile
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
        <Field label="Phone number" htmlFor="phone" required hint="Include country or STD code.">
          <Input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" autoComplete="tel" required maxLength={20} />
        </Field>
        <Field label="Current location" htmlFor="location" required>
          <Input id="location" name="location" placeholder="City, State" required maxLength={120} />
        </Field>
        <Field label="Highest qualification" htmlFor="qualification" required>
          <Select id="qualification" name="qualification" defaultValue="" required>
            <option value="" disabled>
              Select qualification
            </option>
            {qualificationOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Total experience" htmlFor="experience" required>
          <Select id="experience" name="experience" defaultValue="" required>
            <option value="" disabled>
              Select experience
            </option>
            {experienceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </Select>
        </Field>
        <Field label="Preferred job role" htmlFor="preferredRole" required>
          <Input id="preferredRole" name="preferredRole" placeholder="e.g. Data Engineer" required maxLength={160} />
        </Field>
        <Field label="Preferred location" htmlFor="preferredLocation" required>
          <Input id="preferredLocation" name="preferredLocation" placeholder="e.g. Pune, Hyderabad, Remote" required maxLength={120} />
        </Field>
      </div>

      {variant === "full" && (
        <FileField
          id="resume"
          name="resume"
          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          file={file}
          onChange={handleFile}
          required
          error={fileError}
          hint="Maximum 5 MB. Your file is stored privately and is not publicly accessible."
        />
      )}

      <Checkbox
        name="consent"
        checked={consent}
        onChange={setConsent}
        required
        label={
          <>
            I consent to Consultancy Solutions storing my profile and resume, and contacting me about relevant
            opportunities. I have read the{" "}
            <a href="/candidate-consent" className="font-semibold text-brand-700 underline decoration-brand-300 underline-offset-2">
              candidate data consent
            </a>{" "}
            and{" "}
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

      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-start gap-2 text-[0.75rem] leading-relaxed text-ink-muted">
          <Icon name="ShieldCheck" size={13} className="mt-0.5 shrink-0" />
          We never charge candidates. Reports of payment requests should be sent to us immediately.
        </p>
        <SubmitButton loading={state.status === "submitting"} loadingText="Submitting profile…">
          Submit My Resume
        </SubmitButton>
      </div>
    </form>
  );
}
