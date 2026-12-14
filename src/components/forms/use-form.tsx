"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type FormState = {
  status: "idle" | "submitting" | "success" | "error";
  message?: string;
  reference?: string;
};

export function useLeadForm() {
  const [state, setState] = useState<FormState>({ status: "idle" });
  const startedAt = useRef<number>(Date.now());

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const submitJson = useCallback(async (endpoint: string, payload: Record<string, unknown>) => {
    setState({ status: "submitting" });
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...payload,
          startedAt: startedAt.current,
        }),
      });

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; reference?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setState({
          status: "error",
          message:
            data?.error ??
            "We could not submit the form just now. Please try again, or contact us directly.",
        });
        return false;
      }

      setState({
        status: "success",
        message: "Your details have been received.",
        reference: data.reference,
      });
      return true;
    } catch {
      setState({
        status: "error",
        message:
          "A network error interrupted the submission. Please check your connection and try again.",
      });
      return false;
    }
  }, []);

  const submitFormData = useCallback(async (endpoint: string, formData: FormData) => {
    setState({ status: "submitting" });
    formData.set("startedAt", String(startedAt.current));
    try {
      const response = await fetch(endpoint, { method: "POST", body: formData });
      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; error?: string; reference?: string }
        | null;

      if (!response.ok || !data?.ok) {
        setState({
          status: "error",
          message:
            data?.error ??
            "We could not submit the form just now. Please try again, or contact us directly.",
        });
        return false;
      }

      setState({
        status: "success",
        message: "Your details have been received.",
        reference: data.reference,
      });
      return true;
    } catch {
      setState({
        status: "error",
        message:
          "A network error interrupted the submission. Please check your connection and try again.",
      });
      return false;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ status: "idle" });
    startedAt.current = Date.now();
  }, []);

  const fail = useCallback((message: string) => {
    setState({ status: "error", message });
  }, []);

  return { state, submitJson, submitFormData, reset, fail };
}

/** Honeypot + minimal styling for the hidden anti-spam field. */
export function Honeypot() {
  return (
    <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
      <label htmlFor="website-field">Leave this field empty</label>
      <input
        id="website-field"
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        defaultValue=""
      />
    </div>
  );
}
