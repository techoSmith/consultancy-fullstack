import { mkdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { prisma } from "@/lib/prisma";

const ALLOWED_TYPES: Record<string, string> = {
  "application/pdf": ".pdf",
  "application/msword": ".doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx",
};

const ALLOWED_EXTENSIONS = new Set([".pdf", ".doc", ".docx"]);

export const MAX_RESUME_BYTES =
  Math.max(1, Number(process.env.MAX_RESUME_MB) || 5) * 1024 * 1024;

export function storageRoot() {
  return path.resolve(process.cwd(), process.env.STORAGE_DIR || "storage/uploads");
}

export type SaveResult =
  | { ok: true; file: { id: string; originalName: string; size: number; mimeType: string } }
  | { ok: false; error: string };

function hasValidSignature(buffer: Buffer, extension: string) {
  if (extension === ".pdf") {
    return buffer.subarray(0, 5).toString("latin1") === "%PDF-";
  }
  if (extension === ".docx") {
    // DOCX is a ZIP container.
    return buffer[0] === 0x50 && buffer[1] === 0x4b;
  }
  if (extension === ".doc") {
    // Legacy Word compound file.
    return (
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }
  return false;
}

export async function saveResume(file: File): Promise<SaveResult> {
  if (!file || typeof file === "string" || file.size === 0) {
    return { ok: false, error: "Please attach your resume." };
  }

  if (file.size > MAX_RESUME_BYTES) {
    const mb = Math.round(MAX_RESUME_BYTES / (1024 * 1024));
    return { ok: false, error: `The file is too large. Maximum size is ${mb} MB.` };
  }

  const extension = path.extname(file.name || "").toLowerCase();
  const mime = (file.type || "").toLowerCase();

  if (!ALLOWED_EXTENSIONS.has(extension)) {
    return { ok: false, error: "Only PDF, DOC and DOCX files are accepted." };
  }

  if (mime && !ALLOWED_TYPES[mime]) {
    return { ok: false, error: "The file type does not match an accepted resume format." };
  }

  const buffer = Buffer.from(await file.arrayBuffer());

  if (!hasValidSignature(buffer, extension)) {
    return {
      ok: false,
      error: "The file does not appear to be a valid PDF or Word document.",
    };
  }

  const storedName = `${randomUUID()}${extension}`;
  const directory = storageRoot();

  try {
    await mkdir(directory, { recursive: true });
    await writeFile(path.join(directory, storedName), buffer, { mode: 0o600 });
  } catch {
    return { ok: false, error: "The file could not be stored. Please try again." };
  }

  const record = await prisma.storedFile.create({
    data: {
      originalName: path.basename(file.name).slice(0, 200),
      storedName,
      mimeType: ALLOWED_TYPES[mime] ? mime : extension === ".pdf" ? "application/pdf" : "application/octet-stream",
      size: buffer.length,
      kind: "RESUME",
    },
  });

  return {
    ok: true,
    file: {
      id: record.id,
      originalName: record.originalName,
      size: record.size,
      mimeType: record.mimeType,
    },
  };
}

export async function readStoredFile(id: string) {
  const record = await prisma.storedFile.findUnique({ where: { id } });
  if (!record) return null;

  const safeName = path.basename(record.storedName);
  try {
    const buffer = await readFile(path.join(storageRoot(), safeName));
    return { record, buffer };
  } catch {
    return null;
  }
}

export async function deleteStoredFile(id: string) {
  const record = await prisma.storedFile.findUnique({ where: { id } });
  if (!record) return;
  try {
    await unlink(path.join(storageRoot(), path.basename(record.storedName)));
  } catch {
    // File already removed from disk — continue with metadata cleanup.
  }
  await prisma.storedFile.delete({ where: { id } }).catch(() => undefined);
}
