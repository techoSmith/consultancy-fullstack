import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  const name = process.env.SEED_ADMIN_NAME?.trim() || "Consultancy Administrator";

  if (!email || !password) {
    throw new Error(
      "SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD must be set in .env before running the seed script.",
    );
  }

  if (password.length < 10) {
    throw new Error("SEED_ADMIN_PASSWORD must be at least 10 characters.");
  }

  const existing = await prisma.user.findUnique({ where: { email } });

  if (existing) {
    console.log(`• Administrator already exists: ${email} (password unchanged)`);
  } else {
    await prisma.user.create({
      data: {
        email,
        name,
        role: "ADMIN",
        passwordHash: await bcrypt.hash(password, 12),
      },
    });
    console.log(`✓ Administrator created: ${email}`);
  }

  // Default editable content values. These can be changed from the admin area.
  const defaults: Record<string, string> = {
    "announcement.text":
      "Recruitment and workforce solutions across India — IT, Non-IT and leadership hiring.",
    "announcement.linkLabel": "Share a hiring requirement",
    "announcement.linkHref": "/employers#enquiry",
    "announcement.enabled": "false",
  };

  for (const [key, value] of Object.entries(defaults)) {
    await prisma.siteSetting.upsert({
      where: { key },
      create: { key, value },
      update: {},
    });
  }

  // Draft roles for demonstrating the admin workflow. These are never visible
  // on the public jobs page until an administrator publishes them.
  const draftJobs = [
    {
      slug: "senior-backend-engineer-draft",
      title: "Senior Backend Engineer",
      industry: "Information Technology",
      location: "Bengaluru / Hybrid",
      employmentType: "Full-time",
      workMode: "Hybrid",
      experienceMin: 5,
      experienceMax: 9,
      summary:
        "Draft example role used to demonstrate job management. Review and publish only when a verified requirement exists.",
      description:
        "This is a draft record created by the seed script to demonstrate the job management workflow. Replace the content with a verified client requirement before publishing. No candidate applications should be solicited until the role is confirmed.",
      responsibilities:
        "Design and maintain backend services\nCollaborate with product and platform teams\nImprove reliability and observability",
      skills: "Java or Node.js\nRelational databases\nDistributed systems",
      status: "DRAFT",
    },
    {
      slug: "hr-business-partner-draft",
      title: "HR Business Partner",
      industry: "Manufacturing",
      location: "Pune",
      employmentType: "Full-time",
      workMode: "On-site",
      experienceMin: 6,
      experienceMax: 10,
      summary:
        "Draft example role for HR leadership hiring. Publish only after the mandate is confirmed.",
      description:
        "Draft record created by the seed script to demonstrate job management. Replace this description with verified details from the hiring team before publishing the role publicly.",
      responsibilities:
        "Partner with plant leadership on workforce planning\nDrive performance and engagement cycles\nSupport industrial relations",
      skills: "HR business partnering\nWorkforce planning\nEmployee relations",
      status: "DRAFT",
    },
    {
      slug: "branch-operations-manager-draft",
      title: "Branch Operations Manager",
      industry: "Banking & Financial Services",
      location: "Hyderabad",
      employmentType: "Full-time",
      workMode: "On-site",
      experienceMin: 4,
      experienceMax: 8,
      summary:
        "Draft example role for branch operations hiring. Not visible publicly until published.",
      description:
        "Draft record created by the seed script to demonstrate the job management workflow. Update with verified requirements and client information before publishing, and confirm disclosure permissions for the client name.",
      responsibilities:
        "Manage day-to-day branch operations\nEnsure process and compliance adherence\nLead and develop branch staff",
      skills: "Branch operations\nCompliance\nTeam leadership",
      status: "DRAFT",
    },
  ];

  for (const job of draftJobs) {
    await prisma.job.upsert({
      where: { slug: job.slug },
      create: job,
      update: {},
    });
  }

  console.log(`✓ ${draftJobs.length} draft roles ensured (not published)`);
  console.log("✓ Site content defaults ensured");
  console.log("\nSetup complete. Start the site with `npm run dev`.\n");
}

main()
  .catch((error) => {
    console.error("Seed failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
