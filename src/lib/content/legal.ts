export type LegalSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDocument = {
  slug: string;
  title: string;
  metaDescription: string;
  status: string;
  intro: string;
  sections: LegalSection[];
};

const ENTITY = "Consultancy Solutions";
const CONTACT_REF =
  "the contact details published on our Contact page";

export const legalDocuments: LegalDocument[] = [
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    metaDescription:
      "How Consultancy Solutions collects, uses, stores and protects personal information submitted through this website.",
    status: "Draft prepared for legal review. Placeholder entity details must be completed before publication.",
    intro: `${ENTITY} respects the privacy of employers, candidates, partners and visitors. This policy explains what information we collect through this website, why we collect it, how it is stored and the choices available to you. It applies to this website and to enquiries and applications submitted through it.`,
    sections: [
      {
        heading: "Information we collect",
        paragraphs: [
          "We collect information you provide directly through our forms. The specific fields are shown on each form, and only fields marked as required must be completed.",
        ],
        bullets: [
          "Contact details: name, email address, phone number and company name.",
          "Hiring information: industry, roles, number of positions and employment type.",
          "Candidate information: location, qualification, experience, preferred role and preferred location.",
          "Documents: resumes or profiles you upload, in PDF, DOC or DOCX format.",
          "Correspondence: the content of messages you send through the site.",
        ],
      },
      {
        heading: "Why we use your information",
        paragraphs: [
          "We use the information you submit to respond to enquiries, evaluate applications, introduce candidates to prospective employers, administer partnership relationships and improve how this website works.",
          "We do not sell personal information. We do not share your details with third parties for their own marketing.",
        ],
      },
      {
        heading: "Legal basis and consent",
        paragraphs: [
          "Where you submit a resume or candidate profile, we rely on the consent you provide at the point of submission. You may withdraw that consent at any time by contacting us, after which we will stop using your profile for recruitment purposes.",
          "Where you submit a business enquiry, we process the information to take steps at your request before entering into a contract, and for our legitimate interest in responding to business correspondence.",
        ],
      },
      {
        heading: "How resumes and candidate data are stored",
        paragraphs: [
          "Uploaded resumes are stored in a private storage area that is not publicly accessible over the web. Access is restricted to authorised staff through an authenticated administration area, and downloads are logged.",
          "We apply file type and size validation at upload, generate a unique stored filename, and avoid placing candidate documents in public website folders.",
        ],
      },
      {
        heading: "How long we keep information",
        paragraphs: [
          "Candidate profiles are retained while they remain relevant to our recruitment activity, or until you ask us to delete them. Business enquiry records are retained for as long as needed to manage the relationship and to meet accounting or legal obligations.",
          "Retention periods will be finalised with the company's legal advisers. Where no period is specified, records are reviewed periodically and deleted when no longer required.",
        ],
      },
      {
        heading: "Who can access your information",
        paragraphs: [
          "Access is limited to authorised personnel and, where relevant, to a prospective employer for the specific role you are being considered for. Candidate details are shared with an employer only in connection with an active application or a role we have discussed with you.",
          "We may use service providers for hosting, email delivery and storage. These providers process data on our instructions and under confidentiality obligations.",
        ],
      },
      {
        heading: "Your rights",
        paragraphs: [
          `Subject to applicable law, you may request access to the personal information we hold about you, ask for corrections, request deletion, or withdraw consent. To exercise these rights, contact us using ${CONTACT_REF}. We may need to verify your identity before acting on a request.`,
        ],
      },
      {
        heading: "Security",
        paragraphs: [
          "We use access controls, encrypted connections, hashed passwords and restricted file storage. No system is completely secure, and we cannot guarantee absolute security. If we become aware of a breach affecting your personal information, we will take appropriate steps and notify affected individuals where required.",
        ],
      },
      {
        heading: "Cookies and analytics",
        paragraphs: [
          "This website uses only the cookies necessary for core functionality, such as maintaining an administrator session. If analytics or marketing cookies are introduced, this policy and the Cookie Policy will be updated and consent requested where required.",
        ],
      },
      {
        heading: "Changes and contact",
        paragraphs: [
          `We may update this policy as our services or legal obligations change. The current version will always be published on this page. Questions about this policy can be sent using ${CONTACT_REF}.`,
        ],
      },
    ],
  },
  {
    slug: "terms-and-conditions",
    title: "Terms & Conditions",
    metaDescription:
      "The terms governing use of the Consultancy Solutions website and the recruitment services described on it.",
    status: "Draft prepared for legal review. Commercial terms must be confirmed by the company before publication.",
    intro: `These terms govern your use of the ${ENTITY} website. By using this site, you agree to these terms. If you do not agree, please do not use the site. Separate written agreements govern recruitment engagements and take precedence over these website terms.`,
    sections: [
      {
        heading: "About this website",
        paragraphs: [
          "This website provides information about our recruitment, staffing, talent acquisition and HR consulting services, and allows employers, candidates and partners to submit enquiries and applications.",
          "Content is provided for general information. It does not constitute a job offer, a guarantee of placement, or professional advice on which you should rely without independent verification.",
        ],
      },
      {
        heading: "Use of the site",
        paragraphs: [
          "You agree to use this website lawfully and not to interfere with its operation or security.",
        ],
        bullets: [
          "Do not submit false, misleading or impersonating information.",
          "Do not upload files containing malware or content you do not have the right to share.",
          "Do not attempt to access restricted areas, other users' data or our systems without authorisation.",
          "Do not scrape, copy or republish site content for commercial purposes without permission.",
        ],
      },
      {
        heading: "Employer obligations",
        paragraphs: [
          "Employers submitting a hiring requirement confirm that the requirement is genuine and that they are authorised to recruit for the role. Employers are responsible for the accuracy of the role description, compensation information and selection criteria they provide.",
        ],
      },
      {
        heading: "Candidate obligations",
        paragraphs: [
          "Candidates confirm that the information and documents submitted are accurate, current and their own. Misrepresentation may result in withdrawal from consideration and removal from our talent pool.",
          "We do not charge candidates for registration or placement. Any request for payment made in our name should be reported immediately.",
        ],
      },
      {
        heading: "No guarantee of placement or hiring",
        paragraphs: [
          "Submitting a profile or a hiring requirement does not create an obligation to place a candidate or fill a role. Hiring decisions rest with the employer. We make no guarantee regarding the number, timing or outcome of applications.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The design, text, graphics and organisation of this website are owned by or licensed to the company and may not be reproduced without written permission. Third-party trademarks remain the property of their respective owners.",
        ],
      },
      {
        heading: "Third-party links",
        paragraphs: [
          "The site may link to external websites. We are not responsible for the content, accuracy or privacy practices of those sites.",
        ],
      },
      {
        heading: "Limitation of liability",
        paragraphs: [
          "To the extent permitted by law, we are not liable for indirect or consequential loss arising from use of this website or reliance on its content. Nothing in these terms limits liability that cannot be limited under applicable law.",
        ],
      },
      {
        heading: "Governing law",
        paragraphs: [
          "These terms are governed by the laws of India. Courts at the location of the company's registered office will have jurisdiction, subject to any mandatory provisions of applicable law.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [
          `For questions about these terms, contact us using ${CONTACT_REF}.`,
        ],
      },
    ],
  },
  {
    slug: "cookie-policy",
    title: "Cookie Policy",
    metaDescription:
      "The cookies used by the Consultancy Solutions website, what they do and how you can control them.",
    status: "Draft prepared for legal review.",
    intro:
      "This policy explains how cookies are used on this website. Cookies are small text files placed on your device that help a website function and remember information between visits.",
    sections: [
      {
        heading: "Cookies we use",
        paragraphs: [
          "This website is designed to use as few cookies as possible. The only cookies currently set are those required for administrative login and site security.",
        ],
        bullets: [
          "Session cookie (essential): set only when an authorised administrator signs in, so that the administration area can identify the session. It is HttpOnly and is removed when the session expires or on sign-out.",
          "Security cookies (essential): may be used to support form protection and abuse prevention.",
        ],
      },
      {
        heading: "What we do not use",
        paragraphs: [
          "We do not currently set advertising cookies, cross-site tracking cookies or third-party analytics cookies. If this changes, this policy will be updated and, where required by law, consent will be requested before non-essential cookies are set.",
        ],
      },
      {
        heading: "Managing cookies",
        paragraphs: [
          "You can block or delete cookies through your browser settings. Blocking essential cookies may prevent administrators from signing in, but it will not prevent you from browsing the public website or submitting enquiry forms.",
        ],
      },
      {
        heading: "Changes",
        paragraphs: [
          `We may update this policy if our use of cookies changes. Questions can be sent using ${CONTACT_REF}.`,
        ],
      },
    ],
  },
  {
    slug: "candidate-consent",
    title: "Candidate Data Consent",
    metaDescription:
      "How candidate consent is collected and how your resume and profile are used by Consultancy Solutions.",
    status: "Draft prepared for legal review. Consent wording must be approved before going live.",
    intro:
      "This page explains, in plain language, what you are agreeing to when you submit a resume or candidate profile to Consultancy Solutions.",
    sections: [
      {
        heading: "What you are consenting to",
        paragraphs: [
          "By completing the candidate registration or job application form and ticking the consent box, you agree that we may:",
        ],
        bullets: [
          "Store your profile and resume in our secure recruitment systems.",
          "Review your experience against current and anticipated client requirements.",
          "Contact you by email or phone about roles that may be relevant to you.",
          "Share your profile and resume with a prospective employer in connection with a specific role, after we have discussed it with you.",
        ],
      },
      {
        heading: "What we will not do",
        paragraphs: [
          "We will not sell your information, share it for unrelated marketing, or send your resume to employers for roles you have not been considered for without a legitimate recruitment purpose.",
          "We do not charge candidates for registration, submission or placement.",
        ],
      },
      {
        heading: "How long consent lasts",
        paragraphs: [
          "Your consent remains active while your profile is part of our talent pool, unless you withdraw it. We review candidate records periodically and remove profiles that are no longer current.",
        ],
      },
      {
        heading: "Withdrawing consent",
        paragraphs: [
          `You can withdraw consent at any time by contacting us using ${CONTACT_REF}. Once we receive your request, we will stop using your profile for recruitment and delete your resume from our storage, subject to any legal retention requirement. Withdrawal does not affect processing carried out before the request.`,
        ],
      },
      {
        heading: "Your responsibilities",
        paragraphs: [
          "Please keep your information accurate and let us know if your availability, contact details or preferred role changes. Do not upload documents that belong to another person or that you do not have permission to share.",
        ],
      },
      {
        heading: "Questions",
        paragraphs: [
          `If anything here is unclear, contact us before submitting your profile using ${CONTACT_REF}.`,
        ],
      },
    ],
  },
];

export function getLegalDocument(slug: string) {
  return legalDocuments.find((doc) => doc.slug === slug);
}

export const legalSlugs = legalDocuments.map((doc) => doc.slug);
