import { prisma } from "@/lib/prisma";
import { contactSchema, parseJson } from "@/lib/validation";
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
  const limited = rateLimit(`contact:${ip}`, RATE_LIMITS.form.limit, RATE_LIMITS.form.windowMs);
  if (!limited.allowed) return tooManyRequests(limited.retryAfterSeconds);

  const parsed = await parseJson(request, contactSchema);
  if (!parsed.success) return jsonError(parsed.error, 422);

  const data = parsed.data;
  if (looksLikeSpam(data.website, data.startedAt)) {
    return jsonError("This submission could not be verified.", 400);
  }

  try {
    const record = await prisma.contactMessage.create({
      data: {
        fullName: data.fullName,
        email: data.email.toLowerCase(),
        phone: data.phone || null,
        company: data.company || null,
        subject: data.subject,
        message: data.message,
      },
    });

    await notifyTeam(
      `New contact message — ${record.subject}`,
      [
        `Name: ${record.fullName}`,
        `Email: ${record.email}`,
        `Phone: ${record.phone ?? "Not provided"}`,
        `Company: ${record.company ?? "Not provided"}`,
        `Subject: ${record.subject}`,
        "",
        record.message,
        "",
        `Reference: ${reference(record.id)}`,
      ],
      record.email,
    );

    return jsonOk({ reference: reference(record.id) }, 201);
  } catch {
    return jsonError("Your message could not be saved. Please try again shortly.", 500);
  }
}
