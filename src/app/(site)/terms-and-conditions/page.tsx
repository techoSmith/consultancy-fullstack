import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal/legal-page";
import { getLegalDocument } from "@/lib/content/legal";

const doc = getLegalDocument("terms-and-conditions");

export const metadata: Metadata = {
  title: doc?.title ?? "Terms & Conditions",
  description: doc?.metaDescription,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function TermsPage() {
  if (!doc) notFound();
  return <LegalPage doc={doc} />;
}
