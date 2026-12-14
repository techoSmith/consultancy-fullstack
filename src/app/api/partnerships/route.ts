import { prisma } from "@/lib/prisma";
import { partnershipSchema } from "@/lib/validation";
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
import { reference } from "@/lib/utils";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("This request could not be verified.", 403);

  const ip = hashIp(getClientIp(request)) ?? "unknown";
  const limited = rateLimit(`partner:${ip}`, RATE_LIMITS.form.limit, RATE_LIMITS.form.windowMs);
  if (!limited.allowed) return tooManyRequests(limited.retryAfterSeconds);

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return jsonError("Invalid request body.", 400);
  }

  const parsed = partnershipSchema.safeParse(payload);
  if (!parsed.success) {
    return jsonError(parsed.error.issues[0]?.message ?? "Please check the form.", 422);
  }

  const data = parsed.data;
  if (looksLikeSpam(data.website, data.startedAt)) {
    return jsonError("This submission could not be verified.", 400);
  }

  try {
    const record = await prisma.partnership.create({
      data: {
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone,
        partnerType: data.partnerType,
        organisation: data.organisation || null,
        experience: data.experience || null,
        message: data.message || null,
      },
    });

    await notifyTeam(
      `New partnership enquiry — ${record.fullName}`,
      [
        `Name: ${record.fullName}`,
        `Email: ${record.email}`,
        `Phone: ${record.phone}`,
        `Type: ${record.partnerType}`,
        `Organisation: ${record.organisation ?? "Not provided"}`,
        `Experience: ${record.experience ?? "Not provided"}`,
        "",
        "Notes:",
        record.message ?? "—",
        "",
        `Reference: ${reference(record.id)}`,
      ],
      record.email,
    );

    return jsonOk({ reference: reference(record.id) }, 201);
  } catch {
    return jsonError("Your enquiry could not be saved. Please try again shortly.", 500);
  }
}
