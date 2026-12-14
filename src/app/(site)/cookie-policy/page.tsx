import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LegalPage } from "@/components/legal/legal-page";
import { getLegalDocument } from "@/lib/content/legal";

const doc = getLegalDocument("cookie-policy");

export const metadata: Metadata = {
  title: doc?.title ?? "Cookie Policy",
  description: doc?.metaDescription,
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  if (!doc) notFound();
  return <LegalPage doc={doc} />;
}
