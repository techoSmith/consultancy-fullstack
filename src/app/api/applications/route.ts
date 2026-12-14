import { prisma } from "@/lib/prisma";
import { applicationSchema, formDataToObject } from "@/lib/validation";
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
  if (!isSameOrigin(request)) return jsonError("This request could not be verified.", 403);

  const ip = hashIp(getClientIp(request)) ?? "unknown";
  const limited = rateLimit(`apply:${ip}`, RATE_LIMITS.upload.limit, RATE_LIMITS.upload.windowMs);
  if (!limited.allowed) return tooManyRequests(limited.retryAfterSeconds);

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return jsonError("The form could not be read. Please try again.", 400);
  }

  const jobId = String(formData.get("jobId") ?? "");
  if (!jobId) return jsonError("The role could not be identified.", 400);

  const job = await prisma.job.findUnique({ where: { id: jobId } });
  if (!job || job.status !== "PUBLISHED") {
    return jsonError("This role is no longer accepting applications.", 410);
  }

  if (job.closesAt && job.closesAt < new Date()) {
    return jsonError("The application window for this role has closed.", 410);
  }

  const parsed = applicationSchema.safeParse(formDataToObject(formData));
  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message ?? "Please check the form.", 422);
  }

  const data = parsed.data;
  if (looksLikeSpam(data.website, data.startedAt)) {
    return jsonError("This submission could not be verified.", 400);
  }

  const recent = await prisma.application.findFirst({
    where: {
      jobId,
      email: data.email.toLowerCase(),
      createdAt: { gt: new Date(Date.now() - 1000 * 60 * 60 * 24) },
    },
    select: { id: true },
  });

  if (recent) {
    return jsonError(
      "An application from this email address has already been received for this role in the last 24 hours.",
      409,
    );
  }

  const file = formData.get("resume");
  if (!(file instanceof File)) {
    return jsonError("Please attach your resume in PDF, DOC or DOCX format.", 422);
  }

  const saved = await saveResume(file);
  if (!saved.ok) return jsonError(saved.error, 422);

  try {
    const application = await prisma.application.create({
      data: {
        jobId,
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        location: data.location || null,
        experience: data.experience || null,
        coverNote: data.coverNote || null,
        resumeId: saved.file.id,
      },
    });

    await notifyTeam(
      `New application — ${job.title}`,
      [
        `Role: ${job.title} (${job.location})`,
        `Candidate: ${application.fullName}`,
        `Email: ${application.email}`,
        `Phone: ${application.phone}`,
        `Location: ${application.location ?? "Not provided"}`,
        `Experience: ${application.experience ?? "Not provided"}`,
        `Note: ${application.coverNote ?? "—"}`,
        `Resume: ${saved.file.originalName}`,
        "",
        `Reference: ${reference(application.id)}`,
      ],
      application.email,
    );

    return jsonOk({ reference: reference(application.id) }, 201);
  } catch {
    await deleteStoredFile(saved.file.id);
    return jsonError("Your application could not be saved. Please try again.", 500);
  }
}
