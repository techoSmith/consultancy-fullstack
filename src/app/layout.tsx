import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Consultancy Solutions | IT & Non-IT Recruitment and Staffing in India",
    template: "%s | Consultancy Solutions",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "IT recruitment consultancy in India",
    "non-IT recruitment services",
    "staffing solutions India",
    "executive search consultancy",
    "HR consultancy services",
    "talent acquisition solutions",
    "recruitment process outsourcing",
    "campus recruitment India",
  ],
  authors: [{ name: site.legalName }],
  creator: site.legalName,
  publisher: site.legalName,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.name,
    title: "Consultancy Solutions | IT & Non-IT Recruitment and Staffing in India",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Consultancy Solutions | Recruitment, Staffing and Talent Acquisition",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "business",
};

export const viewport: Viewport = {
  themeColor: "#102B46",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  description: site.description,
  areaServed: { "@type": "Country", name: "India" },
  knowsAbout: [
    "IT recruitment",
    "Non-IT recruitment",
    "Executive search",
    "Permanent staffing",
    "Contract staffing",
    "Talent acquisition",
    "Recruitment process outsourcing",
  ],
  ...(site.contactReady.email ? { email: site.contact.email } : {}),
  ...(site.contactReady.phone ? { telephone: site.contact.phone } : {}),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  potentialAction: {
    "@type": "SearchAction",
    target: `${site.url}/jobs?q={search_term_string}`,
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${display.variable}`}>
      <body className="min-h-screen bg-white">
        {children}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify([organizationSchema, websiteSchema]) }}
        />
        <link rel="preconnect" href="https://images.unsplash.com" />
      </body>
    </html>
  );
}
