# Consultancy Solutions — Corporate Website

Production-ready marketing and recruitment website for **Consultancy Solutions** (IT & Non-IT
recruitment, staffing and HR consultancy, India).

Built with **Next.js 15 (App Router) + TypeScript + Tailwind CSS**, backed by **SQLite via
Prisma**, with a secure, role-based administration area for enquiries, candidates, applications,
job postings and site content.

---

## Table of contents

1. [What is included](#what-is-included)
2. [Tech stack](#tech-stack)
3. [Requirements](#requirements)
4. [Local setup](#local-setup)
5. [Environment variables](#environment-variables)
6. [The administration area](#the-administration-area)
7. [Managing content](#managing-content)
8. [Email delivery](#email-delivery)
9. [Security model](#security-model)
10. [Deployment](#deployment)
11. [Project structure](#project-structure)
12. [Pre-launch checklist](#pre-launch-checklist)

---

## What is included

**Public site (21 routes)**

| Area | Routes |
| --- | --- |
| Core | `/`, `/about`, `/contact` |
| Services | `/services` + 12 detail pages (`/services/[slug]`) |
| Industries | `/industries` + 13 detail pages (`/industries/[slug]`) |
| Employers | `/employers` (with the hiring-requirement form) |
| Candidates | `/candidates` (with resume upload), `/jobs`, `/jobs/[slug]`, `/jobs/[slug]/apply` |
| Partners | `/partner` (with the partnership form) |
| Legal | `/privacy-policy`, `/terms-and-conditions`, `/cookie-policy`, `/candidate-consent` |
| Technical | `/sitemap.xml`, `/robots.txt`, custom `404` and error pages |

**Working forms** — employer enquiry, candidate registration (with resume upload), job application
(resume upload), partnership enquiry and general contact. Every form has client-side validation,
server-side Zod validation, a honeypot, a minimum completion time check, rate limiting, honeypot
protection, and honest loading / error / success states. Nothing claims to have been sent when it
was not.

**Job management** — roles live in the database with `DRAFT → PUBLISHED → CLOSED` states. Only
published roles appear on the public jobs page; drafts are invisible until an administrator
publishes them.

**Administration area** (`/admin`) — dashboard, employer enquiries, candidates, applications,
partnerships, contact messages, job CRUD, testimonials, site content, email outbox and audit log.

**SEO and accessibility** — per-page metadata, canonical URLs, Open Graph tags, `Organization`,
`WebSite`, `Service` and `JobPosting` structured data, `sitemap.xml`, `robots.txt`, semantic
landmarks, skip link, visible focus rings, `prefers-reduced-motion` support and mobile-first layouts.

---

## Tech stack

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15.5 (App Router, React 19, Server Actions) |
| Language | TypeScript 5.9 (strict) |
| Styling | Tailwind CSS 3.4 |
| Database | SQLite via Prisma 6.16 (switchable to PostgreSQL) |
| Validation | Zod 4 |
| Password hashing | bcryptjs |
| Icons | lucide-react |
| Email | Resend (optional; queued in-app when unset) |

---

## Requirements

- Node.js **18.18+** (developed and tested on Node 26)
- npm 9+
- No external services are required for local development

---

## Local setup

```bash
# 1. Install dependencies
npm install

# 2. Create your environment file
copy .env.example .env        # Windows
cp .env.example .env          # macOS / Linux

# 3. Set at least these two values in .env
#    DATABASE_URL="file:./dev.db"
#    SEED_ADMIN_EMAIL="admin@consultancysolutions.com"
#    SEED_ADMIN_PASSWORD="<a strong password of 10+ characters>"

# 4. Create the database, generate the client and seed the first administrator
npm run setup

# 5. Start the development server
npm run dev
```

The site is then available at <http://localhost:3000>.

`npm run setup` is equivalent to `prisma generate && prisma db push && tsx prisma/seed.ts` and is
idempotent — running it again will not overwrite an existing administrator password.

### Available scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server with hot reload |
| `npm run build` | Prisma client generation + production build |
| `npm run start` | Serve the production build |
| `npm run typecheck` | TypeScript validation without emitting files |
| `npm run lint` | ESLint via `next lint` |
| `npm run setup` | Generate client, push schema, seed administrator and sample content |
| `npm run db:push` | Apply the Prisma schema to the database |
| `npm run db:seed` | Seed the administrator and default content |
| `npm run db:studio` | Browse the database with Prisma Studio |

---

## Environment variables

Copy `.env.example` to `.env` and fill in real values. Every variable is documented in that file.

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Yes | `file:./dev.db` for SQLite, or a `postgresql://…` URL |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical public URL, used for metadata, sitemap and email links |
| `SESSION_SECRET` | Yes | Secret used to hash session tokens and IP addresses |
| `SEED_ADMIN_EMAIL` | For seeding | Email of the first administrator account |
| `SEED_ADMIN_NAME` | No | Display name for the administrator |
| `SEED_ADMIN_PASSWORD` | For seeding | Password of the first administrator (10+ characters) |
| `STORAGE_DIR` | No | Private directory for uploaded resumes (default `./storage/uploads`) |
| `MAX_RESUME_MB` | No | Maximum upload size in MB (default 5) |
| `RESEND_API_KEY` | No | Resend API key — required for email delivery |
| `EMAIL_FROM` | No | Sender address for transactional email |
| `NOTIFY_EMAIL` | No | Internal address that receives lead notifications |
| `NEXT_PUBLIC_CONTACT_PHONE` | No | Public phone number; empty renders a visible "placeholder" chip |
| `NEXT_PUBLIC_CONTACT_EMAIL` | No | Public email address; empty renders a visible "placeholder" chip |
| `NEXT_PUBLIC_CONTACT_ADDRESS` | No | Registered office address; empty renders a visible "placeholder" chip |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | No | WhatsApp number in international format, no `+` or spaces |
| `NEXT_PUBLIC_BUSINESS_HOURS` | No | Business hours shown on the contact page |

> **Contact details are deliberately not invented.** Until a real value is supplied for each channel,
> the website shows a marked placeholder chip instead of a fabricated phone number or address.

---

## The administration area

The admin area lives at **`/admin`** and is never linked from the public site. It is excluded from
`sitemap.xml`, disallowed in `robots.txt`, and sends an `X-Robots-Tag: noindex, nofollow` header.

1. Open `/admin` — you will be redirected to `/admin/login`.
2. Sign in with the administrator account created by `npm run setup`
   (`SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD`).
3. Change the password in the environment file and re-seed, or create additional users directly in
   the database with the `User` table (`role` is `ADMIN` or `EDITOR`).

### What each screen does

| Screen | Route | Notes |
| --- | --- | --- |
| Dashboard | `/admin` | Counts, latest records, email provider status |
| Employer enquiries | `/admin/enquiries` | Search, filter, update status, read the full requirement |
| Candidates | `/admin/candidates` | Profiles, resume download, status management |
| Applications | `/admin/applications` | Applications per role, resume download, status management |
| Partnerships | `/admin/partners` | Partner registrations and status management |
| Contact messages | `/admin/contacts` | General enquiries and status management |
| Job postings | `/admin/jobs` | Create, publish, close and delete roles |
| Testimonials | `/admin/testimonials` | Publish feedback that has been given with permission |
| Site content | `/admin/settings` | Announcement bar and per-service copy overrides |
| Email outbox | `/admin/emails` | Every notification the site generated, with retry |
| Audit log | `/admin/audit` | Sign-ins, status changes and file downloads (administrators only) |

### Job lifecycle

1. **Create** a role at `/admin/jobs/new` — it is saved as `DRAFT` and is **not** visible publicly.
2. **Publish** it by setting the status to `PUBLISHED` (either on the list or in the editor). The
   role appears immediately on `/jobs` and accepts applications.
3. **Close** it by setting the status to `CLOSED`. It stays visible as a closed role but no longer
   accepts applications, and existing applications are preserved.
4. **Delete** is restricted to administrators and is refused while the role still has applications.

### Roles and permissions

| Role | Permissions |
| --- | --- |
| `ADMIN` | Everything, including deleting roles and testimonials, retrying email and reading the audit log |
| `EDITOR` | Everything except the destructive actions above |

---

## Managing content

Most copy lives in plain TypeScript files so it can be reviewed and version-controlled:

| Content | File |
| --- | --- |
| Service pages (12) | `src/lib/content/services.ts` |
| Industry pages (13) | `src/lib/content/industries.ts` |
| Values, process, FAQs | `src/lib/content/general.ts` |
| Legal documents (4) | `src/lib/content/legal.ts` |
| Navigation, contact placeholders, select options | `src/lib/site.ts` |
| Brand colours and fonts | `tailwind.config.ts`, `src/app/globals.css` |

The announcement bar and the service summary/overview copy can also be edited **without a code
change** from `/admin/settings`; those values are stored in the `SiteSetting` table and override the
bundled defaults.

### Photography

Images are referenced from the Unsplash CDN through `src/lib/images.ts`. Replace them with licensed
company photography in `/public/media` before launch if you prefer fully self-hosted assets.

---

## Email delivery

Email is **opt-in and honest**. The site never reports that a message was sent unless the provider
accepted it.

- Without `RESEND_API_KEY` and `EMAIL_FROM`, notifications are **not sent** and no email is
  recorded; the dashboard shows a banner explaining that delivery is not configured.
- With the provider configured, every message is written to the `EmailOutbox` table first and then
  handed to Resend. The row is marked `SENT` only after the provider accepts it, `FAILED` on a
  provider error, and stays `PENDING` with the error text when the provider is missing.
- Pending messages can be retried from `/admin/emails`.
- If `NOTIFY_EMAIL` is not set, internal notifications are skipped entirely (there is no safe
  default recipient).

---

## Security model

| Concern | Implementation |
| --- | --- |
| Admin access | Opaque random session token, stored **hashed** (SHA-256) in the database; HttpOnly, SameSite=Lax cookie; 8-hour expiry; `Secure` in production |
| Route protection | `src/middleware.ts` blocks `/admin/*` without a session cookie; every admin page and route handler additionally validates the session against the database |
| Passwords | bcrypt with cost factor 12 |
| Brute force | Login attempts are rate limited per IP (8 attempts / 15 minutes) |
| Resume files | Stored **outside** `/public` in `STORAGE_DIR`, served only by the authenticated route `/api/admin/files/[id]`, with every download written to the audit log |
| Upload validation | Extension + MIME allow-list, 5 MB limit, magic-byte signature check (PDF / DOC / DOCX), unique stored filename, `0o600` permissions |
| Spam protection | Hidden honeypot field, minimum form completion time, per-IP rate limits, same-origin checks |
| Input validation | Every API route parses input with Zod and returns the first readable error |
| Errors | Database failures never leak internals; the UI shows a generic message and asks the user to retry |
| Headers | `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` (see `next.config.ts`) |
| Audit trail | Sign-ins, sign-outs, failed logins, status changes, content edits and file downloads are recorded |

---

## Deployment

### 1. Build and run

```bash
npm ci
npm run build
npm run start
```

### 2. Environment variables in your host

Set every variable from the [table above](#environment-variables). `NEXT_PUBLIC_SITE_URL` must be the
public HTTPS URL — it is used for canonical links, the sitemap and Open Graph tags.

### 3. Database

**SQLite (default)** — set `DATABASE_URL="file:./data/consultancy.db"` and make sure the directory is
on a **persistent volume**. The file lives outside the deployment bundle, so a redeploy will not
lose data as long as the volume is attached.

```bash
npx prisma db push      # first deploy
```

**PostgreSQL (recommended for multi-instance deployments)** — change `provider = "postgresql"` in
`prisma/schema.prisma`, set a `postgresql://` `DATABASE_URL`, then use `prisma migrate deploy`
instead of `db push` so schema changes are versioned.

### 4. Storage

`STORAGE_DIR` must point at a persistent volume as well. Uploaded resumes are private and are not
served by the web server directly.

### 5. Health check

`GET /` returning `200` is a sufficient health check.

---

## Project structure

```
prisma/
  schema.prisma          # data model (SQLite)
  seed.ts                # administrator, default content, sample draft roles
scripts/                 # one-off maintenance scripts
src/
  app/
    (site)/              # public site (route group, owns the header/footer)
      page.tsx  about/  services/  industries/  employers/  candidates/
      jobs/  partner/  contact/  privacy-policy/  terms-and-conditions/
      cookie-policy/  candidate-consent/
      layout.tsx  not-found.tsx  error.tsx  loading.tsx
    admin/
      login/             # sign-in
      (dashboard)/       # protected screens (route group)
    api/
      applications/  candidates/  contact/  employer-enquiries/  partnerships/
      admin/files/[id]/  # authenticated resume download
    layout.tsx           # root layout (fonts, metadata, structured data)
    sitemap.ts  robots.ts
  components/
    ui/       # buttons, fields, sections, icons, badges
    layout/   # header, footer, page header, WhatsApp button
    forms/    # public form components and the shared form hook
    home/     # homepage sections
    jobs/     # job card
    legal/    # legal document renderer
    admin/    # admin shell, tables, forms and controls
  lib/
    auth.ts  prisma.ts  storage.ts  email.ts  rate-limit.ts  http.ts
    validation.ts  settings.ts  site.ts  utils.ts  images.ts  jobs.ts  admin.ts
    content/ # services, industries, general copy, legal documents
  middleware.ts
```

---

## Pre-launch checklist

Nothing on this website is fabricated. The following items are deliberately shown as placeholders and
must be replaced with verified company information before launch:

- [ ] Contact phone, email, registered address and business hours (`NEXT_PUBLIC_CONTACT_*`)
- [ ] WhatsApp number (`NEXT_PUBLIC_WHATSAPP_NUMBER`)
- [ ] Legal entity details, jurisdiction and effective date in `src/lib/content/legal.ts`
- [ ] Legal review of the privacy policy, terms, cookie policy and candidate consent wording
- [ ] Leadership and team biographies on `/about` (currently a marked placeholder block)
- [ ] Real client logos, placement statistics and testimonials — **only** where permission and
      evidence exist; the homepage shows an explicit notice until then
- [ ] Photography replaced with licensed company imagery
- [ ] `RESEND_API_KEY` / `EMAIL_FROM` configured if email notifications are required
- [ ] Administrator password rotated from the seeded value
- [ ] `NEXT_PUBLIC_SITE_URL` set to the production HTTPS URL
- [ ] `SESSION_SECRET` replaced with a fresh random string

### Seed data note

`npm run setup` creates **three draft roles** that demonstrate the job-management workflow. They are
never visible on the public jobs page. Publish them only after replacing their content with verified
requirements, or delete them from `/admin/jobs`.
