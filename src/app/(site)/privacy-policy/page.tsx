import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal/legal-page";
import { getLegalDocument } from "@/lib/content/legal";

const doc = getLegalDocument("privacy-policy");

export const metadata: Metadata = {
  title: doc?.title ?? "Privacy Policy",
  description: doc?.metaDescription,
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  if (!doc) notFound();
  return <LegalPage doc={doc} />;
}
