import { z } from "zod";

const phone = z
  .string()
  .trim()
  .min(8, "Enter a contact number with at least 8 digits.")
  .max(20, "Contact number is too long.")
  .refine((value) => {
    const digits = value.replace(/\D/g, "");
    return digits.length >= 8 && digits.length <= 15;
  }, "Enter a valid phone number including country or STD code.");

const optionalPhone = z
  .string()
  .trim()
  .max(20)
  .optional()
  .or(z.literal(""))
  .refine(
    (value) => !value || value.replace(/\D/g, "").length >= 8,
    "Enter a valid phone number including country or STD code.",
  );

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name.")
  .max(120, "Name is too long.");

const email = z
  .string()
  .trim()
  .min(5, "Please enter your email address.")
  .max(180, "Email address is too long.")
  .email("Enter a valid email address.");

const longText = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, `${label} must be at least ${min} characters.`)
    .max(max, `${label} must be under ${max} characters.`);

const optionalText = (max: number) =>
  z.string().trim().max(max, `Please keep this under ${max} characters.`).optional();

export const employerEnquirySchema = z.object({
  companyName: z
    .string()
    .trim()
    .min(2, "Please enter your company name.")
    .max(160, "Company name is too long."),
  contactPerson: name,
  email,
  phone,
  industry: z.string().trim().min(1, "Please select your industry.").max(80),
  hiringRequirements: longText(10, 2000, "Hiring requirement"),
  positions: optionalText(60),
  employmentType: optionalText(60),
  message: optionalText(2000),
  startedAt: z.union([z.string(), z.number()]).optional(),
  website: z.string().optional(),
});

export const candidateSchema = z.object({
  fullName: name,
  email,
  phone,
  location: z
    .string()
    .trim()
    .min(2, "Please enter your current location.")
    .max(120),
  qualification: z.string().trim().min(1, "Please select your highest qualification."),
  experience: z.string().trim().min(1, "Please select your total experience."),
  preferredRole: z
    .string()
    .trim()
    .min(2, "Please enter the role you are looking for.")
    .max(160),
  preferredLocation: z
    .string()
    .trim()
    .min(2, "Please enter your preferred work location.")
    .max(120),
  consent: z
    .union([z.literal("true"), z.literal("on"), z.boolean()])
    .refine((value) => value === true || value === "true" || value === "on", {
      message: "Please accept the candidate data consent to continue.",
    }),
  startedAt: z.union([z.string(), z.number()]).optional(),
  website: z.string().optional(),
});

export const applicationSchema = z.object({
  fullName: name,
  email,
  phone,
  location: optionalText(120),
  experience: optionalText(60),
  coverNote: optionalText(2000),
  consent: z
    .union([z.literal("true"), z.literal("on"), z.boolean()])
    .refine((value) => value === true || value === "true" || value === "on", {
      message: "Please accept the candidate data consent to continue.",
    }),
  startedAt: z.union([z.string(), z.number()]).optional(),
  website: z.string().optional(),
});

export const partnershipSchema = z.object({
  fullName: name,
  email,
  phone,
  partnerType: z.string().trim().min(1, "Please select a partnership type."),
  organisation: optionalText(160),
  experience: optionalText(80),
  message: optionalText(2000),
  startedAt: z.union([z.string(), z.number()]).optional(),
  website: z.string().optional(),
});

export const contactSchema = z.object({
  fullName: name,
  email,
  phone: optionalPhone,
  company: optionalText(160),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(160, "Subject is too long."),
  message: longText(10, 3000, "Message"),
  startedAt: z.union([z.string(), z.number()]).optional(),
  website: z.string().optional(),
});

export const loginSchema = z.object({
  email,
  password: z.string().min(8, "Password must be at least 8 characters.").max(200),
});

export const jobSchema = z.object({
  title: z.string().trim().min(3, "Job title is required.").max(160),
  slug: z
    .string()
    .trim()
    .max(180)
    .regex(/^[a-z0-9-]*$/, "Slug can only contain lowercase letters, numbers and hyphens.")
    .optional(),
  clientName: optionalText(160),
  discloseClient: z.union([z.boolean(), z.string()]).optional(),
  industry: z.string().trim().min(1, "Select an industry."),
  location: z.string().trim().min(2, "Location is required.").max(120),
  workMode: z.string().trim().min(1, "Select a work mode."),
  experienceMin: z.union([z.string(), z.number(), z.null()]).optional(),
  experienceMax: z.union([z.string(), z.number(), z.null()]).optional(),
  employmentType: z.string().trim().min(1, "Select an employment type."),
  salaryRange: optionalText(120),
  summary: z.string().trim().min(20, "Add a short summary.").max(400),
  description: z.string().trim().min(40, "Add a job description.").max(8000),
  responsibilities: optionalText(4000),
  skills: optionalText(2000),
  status: z.enum(["DRAFT", "PUBLISHED", "CLOSED"]),
  featured: z.union([z.boolean(), z.string()]).optional(),
  closesAt: optionalText(40),
});

export type EmployerEnquiryInput = z.infer<typeof employerEnquirySchema>;
export type CandidateInput = z.infer<typeof candidateSchema>;
export type ApplicationInput = z.infer<typeof applicationSchema>;
export type PartnershipInput = z.infer<typeof partnershipSchema>;
export type ContactInput = z.infer<typeof contactSchema>;
export type JobInput = z.infer<typeof jobSchema>;

export function firstIssue(error: z.ZodError): string {
  return error.issues[0]?.message ?? "Please check the form and try again.";
}

/** Parses route-handler JSON with Zod and returns the first readable error. */
export async function parseJson<T extends z.ZodTypeAny>(request: Request, schema: T) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { success: false as const, error: "Invalid request body." };
  }
  const result = schema.safeParse(body);
  if (!result.success) {
    return { success: false as const, error: firstIssue(result.error) };
  }
  return { success: true as const, data: result.data as z.infer<T> };
}

/** Converts FormData into a plain object, ignoring File instances. */
export function formDataToObject(formData: FormData) {
  const result: Record<string, string> = {};
  for (const [key, value] of formData.entries()) {
    if (typeof value === "string") result[key] = value;
  }
  return result;
}
