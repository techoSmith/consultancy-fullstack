import { prisma } from "@/lib/prisma";
import { employerEnquirySchema, parseJson } from "@/lib/validation";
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
  if (!isSameOrigin(request)) {
    return jsonError("This request could not be verified.", 403);
  }

  const ip = hashIp(getClientIp(request)) ?? "unknown";
  const limited = rateLimit(`employer:${ip}`, RATE_LIMITS.form.limit, RATE_LIMITS.form.windowMs);
  if (!limited.allowed) return tooManyRequests(limited.retryAfterSeconds);

  const parsed = await parseJson(request, employerEnquirySchema);
  if (!parsed.success) return jsonError(parsed.error, 422);

  const data = parsed.data;
  if (looksLikeSpam(data.website, data.startedAt)) {
    return jsonError("This submission could not be verified.", 400);
  }

  try {
    const record = await prisma.employerEnquiry.create({
      data: {
        companyName: data.companyName,
        contactPerson: data.contactPerson,
        email: data.email.toLowerCase(),
        phone: data.phone,
        industry: data.industry,
        hiringRequirements: data.hiringRequirements,
        positions: data.positions || null,
        employmentType: data.employmentType || null,
        message: data.message || null,
      },
    });

    await notifyTeam(
      `New employer enquiry — ${record.companyName}`,
      [
        `Company: ${record.companyName}`,
        `Contact: ${record.contactPerson}`,
        `Email: ${record.email}`,
        `Phone: ${record.phone}`,
        `Industry: ${record.industry}`,
        `Positions: ${record.positions ?? "Not specified"}`,
        `Employment type: ${record.employmentType ?? "Not specified"}`,
        "",
        "Hiring requirement:",
        record.hiringRequirements,
        ...(record.message ? ["", "Additional message:", record.message] : []),
        "",
        `Reference: ${reference(record.id)}`,
        "Manage this enquiry in the admin dashboard.",
      ],
      record.email,
    );

    return jsonOk({ reference: reference(record.id) }, 201);
  } catch {
    return jsonError(
      "Your requirement could not be saved at this moment. Please try again shortly.",
      500,
    );
  }
}
