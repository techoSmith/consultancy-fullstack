/**
 * Housekeeping utility — removes demo/test submissions while keeping the
 * administrator account, job postings and site settings intact.
 *
 * Usage:
 *   npx tsx scripts/clear-demo-data.ts --yes
 *
 * Without `--yes` the script only lists what would be deleted.
 */
import { PrismaClient } from "@prisma/client";
import { unlink } from "node:fs/promises";
import path from "node:path";

const prisma = new PrismaClient();

const storageRoot = path.resolve(process.cwd(), process.env.STORAGE_DIR || "storage/uploads");

/** Removes the physical copy of a stored file, ignoring missing files. */
async function removeFile(storedName: string) {
  try {
    await unlink(path.join(storageRoot, path.basename(storedName)));
  } catch {
    // Already removed from disk — continue with the metadata cleanup.
  }
}

async function main() {
  const confirmed = process.argv.includes("--yes");

  const [candidates, applications, enquiries, partnerships, messages, emails, files] =
    await Promise.all([
      prisma.candidate.count(),
      prisma.application.count(),
      prisma.employerEnquiry.count(),
      prisma.partnership.count(),
      prisma.contactMessage.count(),
      prisma.emailOutbox.count(),
      prisma.storedFile.count(),
    ]);

  console.log("Records currently stored:");
  console.log(`  candidates       : ${candidates}`);
  console.log(`  applications     : ${applications}`);
  console.log(`  employer enquiries: ${enquiries}`);
  console.log(`  partnerships     : ${partnerships}`);
  console.log(`  contact messages : ${messages}`);
  console.log(`  email outbox rows: ${emails}`);
  console.log(`  stored files     : ${files}`);

  if (!confirmed) {
    console.log("\nNothing was deleted. Re-run with --yes to clear these records.");
    return;
  }

  const storedFiles = await prisma.storedFile.findMany({ select: { id: true, storedName: true } });

  await prisma.application.deleteMany();
  await prisma.candidate.deleteMany();
  await prisma.employerEnquiry.deleteMany();
  await prisma.partnership.deleteMany();
  await prisma.contactMessage.deleteMany();
  await prisma.emailOutbox.deleteMany();
  await prisma.storedFile.deleteMany();

  for (const file of storedFiles) {
    await removeFile(file.storedName);
  }

  console.log("\nDemo submissions cleared. Jobs, settings, users and sessions were left untouched.");
}

main()
  .catch((error) => {
    console.error("Cleanup failed:", error instanceof Error ? error.message : error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
