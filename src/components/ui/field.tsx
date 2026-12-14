"use client";

import { useId, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";

const controlBase =
  "w-full rounded-md border bg-white text-[0.925rem] text-ink shadow-[inset_0_1px_1px_rgba(16,43,70,0.03)] transition-colors placeholder:text-ink-muted/60 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-slate-50";

function controlState(invalid?: boolean) {
  return invalid
    ? "border-danger/50 focus:border-danger focus:ring-danger/15"
    : "border-line hover:border-navy-200 focus:border-brand-500 focus:ring-brand-500/15";
}

export function Field({
  label,
  htmlFor,
  error,
  hint,
  required,
  children,
  className,
  hideLabel,
}: {
  label: string;
  htmlFor?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
  hideLabel?: boolean;
}) {
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className={cn(
          "text-[0.8rem] font-semibold text-navy",
          hideLabel && "sr-only",
        )}
      >
        {label}
        {required && (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="text-[0.75rem] leading-snug text-ink-muted">{hint}</p>}
      {error && (
        <p id={htmlFor ? `${htmlFor}-error` : undefined} className="flex items-start gap-1 text-[0.75rem] font-medium text-danger">
          <Icon name="AlertCircle" size={13} className="mt-px shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean };

export function Input({ className, invalid, ...props }: InputProps) {
  return (
    <input
      className={cn(controlBase, controlState(invalid), "h-11 px-3.5", className)}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid && props.id ? `${props.id}-error` : undefined}
      {...props}
    />
  );
}

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean };

export function Textarea({ className, invalid, rows = 5, ...props }: TextareaProps) {
  return (
    <textarea
      rows={rows}
      className={cn(controlBase, controlState(invalid), "min-h-[120px] px-3.5 py-2.5 leading-relaxed", className)}
      aria-invalid={invalid || undefined}
      aria-describedby={invalid && props.id ? `${props.id}-error` : undefined}
      {...props}
    />
  );
}

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean };

export function Select({ className, invalid, children, ...props }: SelectProps) {
  return (
    <div className="relative">
      <select
        className={cn(
          controlBase,
          controlState(invalid),
          "h-11 cursor-pointer appearance-none px-3.5 pr-10",
          className,
        )}
        aria-invalid={invalid || undefined}
        aria-describedby={invalid && props.id ? `${props.id}-error` : undefined}
        {...props}
      >
        {children}
      </select>
      <Icon
        name="ChevronDown"
        size={16}
        className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-ink-muted"
      />
    </div>
  );
}

export function Checkbox({
  label,
  description,
  checked,
  onChange,
  name,
  required,
  error,
  id,
}: {
  label: ReactNode;
  description?: ReactNode;
  checked: boolean;
  onChange: (checked: boolean) => void;
  name?: string;
  required?: boolean;
  error?: string;
  id?: string;
}) {
  const generated = useId();
  const inputId = id ?? generated;

  return (
    <div>
      <div className="flex items-start gap-3">
        <input
          id={inputId}
          name={name}
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className="mt-0.5 h-[18px] w-[18px] shrink-0 cursor-pointer rounded border-line text-brand-600 accent-brand-600 focus:ring-2 focus:ring-brand-500/30"
        />
        <label htmlFor={inputId} className="cursor-pointer text-[0.82rem] leading-relaxed text-ink-soft">
          {label}
        </label>
      </div>
      {description && <div className="mt-1.5 pl-[30px]">{description}</div>}
      {error && (
        <p id={`${inputId}-error`} className="mt-1.5 flex items-start gap-1 pl-[30px] text-[0.75rem] font-medium text-danger">
          <Icon name="AlertCircle" size={13} className="mt-px shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function FileField({
  id,
  name,
  accept,
  file,
  onChange,
  required,
  hint,
  error,
}: {
  id: string;
  name: string;
  accept: string;
  file: File | null;
  onChange: (file: File | null) => void;
  required?: boolean;
  hint?: string;
  error?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <span className="text-[0.8rem] font-semibold text-navy">
        Resume
        {required && (
          <span className="ml-0.5 text-danger" aria-hidden="true">
            *
          </span>
        )}
      </span>
      <label
        htmlFor={id}
        className={cn(
          "flex cursor-pointer items-center gap-3 rounded-md border border-dashed bg-sky-pale px-4 py-3.5 transition-colors hover:border-brand-300 hover:bg-sky-soft/60",
          error ? "border-danger/50" : "border-navy-200",
        )}
      >
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-white text-brand-600 ring-1 ring-line">
          <Icon name="Upload" size={17} />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block truncate text-[0.85rem] font-medium text-navy">
            {file ? file.name : "Choose a file to upload"}
          </span>
          <span className="block text-[0.72rem] text-ink-muted">
            {file
              ? `${(file.size / (1024 * 1024)).toFixed(2)} MB · PDF, DOC or DOCX`
              : "PDF, DOC or DOCX · up to 5 MB"}
          </span>
        </span>
        <span className="shrink-0 rounded border border-line bg-white px-2.5 py-1 text-[0.72rem] font-semibold text-navy">
          Browse
        </span>
        <input
          id={id}
          name={name}
          type="file"
          accept={accept}
          required={required}
          className="sr-only"
          onChange={(event) => onChange(event.target.files?.[0] ?? null)}
          aria-invalid={error ? true : undefined}
        />
      </label>
      {hint && !error && <p className="text-[0.75rem] text-ink-muted">{hint}</p>}
      {error && (
        <p className="flex items-start gap-1 text-[0.75rem] font-medium text-danger">
          <Icon name="AlertCircle" size={13} className="mt-px shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function FormStatus({
  state,
  title,
  message,
  reference,
}: {
  state: "success" | "error" | "info";
  title: string;
  message?: ReactNode;
  reference?: string;
}) {
  return (
    <div
      role={state === "error" ? "alert" : "status"}
      aria-live="polite"
      className={cn(
        "flex gap-3 rounded-md border p-4 text-sm",
        state === "success" && "border-emerald-200 bg-emerald-50 text-emerald-900",
        state === "error" && "border-rose-200 bg-rose-50 text-rose-900",
        state === "info" && "border-brand-200 bg-brand-50 text-brand-900",
      )}
    >
      <Icon
        name={state === "success" ? "CheckCircle2" : state === "error" ? "AlertCircle" : "Info"}
        size={18}
        className="mt-0.5 shrink-0"
      />
      <div>
        <p className="font-semibold">{title}</p>
        {message && <div className="mt-1 leading-relaxed opacity-90">{message}</div>}
        {reference && (
          <p className="mt-1.5 text-[0.75rem] font-medium opacity-80">
            Reference: <span className="font-mono">{reference}</span>
          </p>
        )}
      </div>
    </div>
  );
}

export function SubmitButton({
  loading,
  children,
  loadingText = "Submitting…",
  className,
  variant = "primary",
  size = "md",
}: {
  loading: boolean;
  children: ReactNode;
  loadingText?: string;
  className?: string;
  variant?: "primary" | "navy" | "light";
  size?: "md" | "lg";
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-70",
        variant === "primary" && "bg-brand-600 text-white hover:bg-brand-700",
        variant === "navy" && "bg-navy text-white hover:bg-navy-800",
        variant === "light" && "bg-white text-navy hover:bg-sky-soft",
        size === "md" && "h-11 px-5 text-sm",
        size === "lg" && "h-12 px-6 text-[0.95rem]",
        className,
      )}
    >
      {loading && <Icon name="Loader2" size={16} className="animate-spin" />}
      {loading ? loadingText : children}
      {!loading && <Icon name="ArrowRight" size={16} />}
    </button>
  );
}
