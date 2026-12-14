import { prisma } from "@/lib/prisma";
import { candidateSchema, formDataToObject } from "@/lib/validation";
import {
  getClientIp,
  isSameOrigin,
  jsonError,
  jsonOk,
  looksLikeSpam,
  tooManyRequests,
} from "@/lib/http";
import { RATE_LIMITS, rateLimit } from "@/lib/rate-limit";
import { hashIp } from "@/lib/auth";
import { notifyTeam } from "@/lib/email";
import { deleteStoredFile, saveResume } from "@/lib/storage";
import { reference } from "@/lib/utils";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) {
    return jsonError("This request could not be verified.", 403);
  }

  const ip = hashIp(getClientIp(request)) ?? "unknown";
  const limited = rateLimit(`candidate:${ip}`, RATE_LIMITS.upload.limit, RATE_LIMITS.upload.windowMs);
  if (!limited.allowed) return tooManyRequests(limited.retryAfterSeconds);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonError("The form could not be read. Please try again.", 400);
  }

  const raw = formDataToObject(formData);
  const parsed = candidateSchema.safeParse(raw);

  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message ?? "Please check the form.", 422);
  }

  const data = parsed.data;

  if (looksLikeSpam(data.website, data.startedAt)) {
    return jsonError("This submission could not be verified.", 400);
  }

  const file = formData.get("resume");
  if (!(file instanceof File)) {
    return jsonError("Please attach your resume in PDF, DOC or DOCX format.", 422);
  }

  const saved = await saveResume(file);
  if (!saved.ok) {
    return jsonError(saved.error, 422);
  }

  try {
    const candidate = await prisma.candidate.create({
      data: {
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        location: data.location,
        qualification: data.qualification,
        experience: data.experience,
        preferredRole: data.preferredRole,
        preferredLocation: data.preferredLocation,
        consent: true,
        resumeId: saved.file.id,
      },
    });

    await notifyTeam(
      `New candidate registration — ${candidate.fullName}`,
      [
        `Name: ${candidate.fullName}`,
        `Email: ${candidate.email}`,
        `Phone: ${candidate.phone}`,
        `Location: ${candidate.location}`,
        `Qualification: ${candidate.qualification}`,
        `Experience: ${candidate.experience}`,
        `Preferred role: ${candidate.preferredRole}`,
        `Preferred location: ${candidate.preferredLocation}`,
        `Resume: ${saved.file.originalName} (${(saved.file.size / 1024).toFixed(0)} KB)`,
        "",
        `Reference: ${reference(candidate.id)}`,
        "Download the resume from the admin dashboard.",
      ],
      candidate.email,
    );

    return jsonOk(
      {
        reference: reference(candidate.id),
        fileName: saved.file.originalName,
      },
      201,
    );
  } catch {
    // Do not leave an orphaned resume behind if the record could not be saved.
    await deleteStoredFile(saved.file.id);
    return jsonError("Your profile could not be saved at this moment. Please try again.", 500);
  }
}
