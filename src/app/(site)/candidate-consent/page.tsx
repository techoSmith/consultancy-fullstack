import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal/legal-page";
import { getLegalDocument } from "@/lib/content/legal";

const doc = getLegalDocument("candidate-consent");

export const metadata: Metadata = {
  title: doc?.title ?? "Candidate Data Consent",
  description: doc?.metaDescription,
  alternates: { canonical: "/candidate-consent" },
};

export default function CandidateConsentPage() {
  if (!doc) notFound();
  return <LegalPage doc={doc} />;
}
