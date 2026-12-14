/**
 * Central brand + contact configuration.
 *
 * Any field sourced from the environment is intentionally empty until the
 * company supplies verified information. The UI renders a clearly marked
 * placeholder instead of inventing a phone number, address or metric.
 */

const env = {
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ?? "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? "",
  address: process.env.NEXT_PUBLIC_CONTACT_ADDRESS?.trim() ?? "",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ?? "",
  hours: process.env.NEXT_PUBLIC_BUSINESS_HOURS?.trim() ?? "",
};

export const site = {
  name: "Consultancy Solutions",
  shortName: "Consultancy",
  legalName: "Consultancy Solutions",
  tagline: "Connecting talent. Empowering businesses.",
  description:
    "Consultancy Solutions is an IT and Non-IT recruitment, staffing and workforce consultancy working with organisations across India to hire the right people, at the right time.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  locale: "en_IN",
  contact: {
    phone: env.phone,
    email: env.email,
    address: env.address,
    whatsapp: env.whatsapp,
    hours: env.hours,
  },
  /** True when a real value is available for the given contact channel. */
  contactReady: {
    phone: Boolean(env.phone),
    email: Boolean(env.email),
    address: Boolean(env.address),
    whatsapp: Boolean(env.whatsapp),
    hours: Boolean(env.hours),
  },
  placeholderLabels: {
    phone: "+91 XXXXX XXXXX",
    email: "hello@yourdomain.com",
    address: "Registered office address to be added",
    hours: "Business hours to be added",
  },
  /** Sector framing used in the hero trust strip — capabilities, not claims. */
  specialisms: [
    "IT & technology hiring",
    "Non-IT & business roles",
    "Executive search",
    "Volume & campus hiring",
  ],
  social: {
    linkedin: "",
  },
} as const;

export type NavLink = {
  label: string;
  href: string;
  description?: string;
};

export type NavItem = {
  label: string;
  href: string;
  children?: NavLink[];
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Industries", href: "/industries" },
  { label: "Employers", href: "/employers" },
  { label: "Candidates", href: "/candidates" },
  { label: "Jobs", href: "/jobs" },
  { label: "Partner With Us", href: "/partner" },
  { label: "Contact", href: "/contact" },
];

export const employmentTypes = [
  "Full-time",
  "Contract",
  "Temporary",
  "Internship",
  "Any",
] as const;

export const workModes = ["On-site", "Hybrid", "Remote"] as const;

export const experienceBands = [
  { label: "Fresher (0 years)", value: "0" },
  { label: "1–3 years", value: "1-3" },
  { label: "3–6 years", value: "3-6" },
  { label: "6–10 years", value: "6-10" },
  { label: "10+ years", value: "10+" },
] as const;

export const qualificationOptions = [
  "Diploma",
  "Bachelor's degree",
  "Master's degree",
  "Professional certification",
  "Doctorate",
  "Other",
] as const;

export const experienceOptions = [
  "Fresher",
  "0–1 year",
  "1–3 years",
  "3–6 years",
  "6–10 years",
  "10+ years",
] as const;

export const partnerTypes = [
  "Independent recruiter",
  "Recruitment agency",
  "Freelance talent partner",
  "Business referral partner",
] as const;

export const leadStatuses = {
  enquiry: ["NEW", "CONTACTED", "QUALIFIED", "PROPOSAL", "WON", "CLOSED"],
  candidate: ["NEW", "REVIEWED", "SHORTLISTED", "TALENT_POOL", "ARCHIVED"],
  application: ["NEW", "REVIEWED", "SHORTLISTED", "REJECTED", "HIRED"],
  partnership: ["NEW", "REVIEWED", "APPROVED", "DECLINED"],
  contact: ["NEW", "IN_PROGRESS", "RESOLVED"],
} as const;

export const statusTone: Record<string, string> = {
  NEW: "bg-brand-50 text-brand-700 ring-brand-200",
  CONTACTED: "bg-amber-50 text-amber-700 ring-amber-200",
  QUALIFIED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  PROPOSAL: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  WON: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  CLOSED: "bg-slate-100 text-slate-600 ring-slate-200",
  REVIEWED: "bg-amber-50 text-amber-700 ring-amber-200",
  SHORTLISTED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  TALENT_POOL: "bg-indigo-50 text-indigo-700 ring-indigo-200",
  ARCHIVED: "bg-slate-100 text-slate-600 ring-slate-200",
  REJECTED: "bg-rose-50 text-rose-700 ring-rose-200",
  HIRED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  APPROVED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  DECLINED: "bg-rose-50 text-rose-700 ring-rose-200",
  IN_PROGRESS: "bg-amber-50 text-amber-700 ring-amber-200",
  RESOLVED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  DRAFT: "bg-slate-100 text-slate-600 ring-slate-200",
  PUBLISHED: "bg-emerald-50 text-emerald-700 ring-emerald-200",
};
