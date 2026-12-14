import { prisma } from "@/lib/prisma";

const MAX_ATTEMPTS = 3;

export function isEmailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function toHtml(body: string) {
  return `<div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#172B3A;white-space:pre-wrap">${escapeHtml(
    body,
  )}</div>`;
}

/**
 * Saves an email to the outbox and attempts delivery immediately.
 * Delivery is only marked SENT after the provider confirms acceptance.
 */
export async function queueEmail(input: {
  to: string;
  subject: string;
  body: string;
  replyTo?: string;
}) {
  const row = await prisma.emailOutbox.create({
    data: {
      to: input.to,
      subject: input.subject,
      body: input.body,
      status: "PENDING",
    },
  });

  return deliver(row.id, input.replyTo);
}

export async function deliver(id: string, replyTo?: string) {
  const row = await prisma.emailOutbox.findUnique({ where: { id } });
  if (!row) return { sent: false, reason: "not_found" as const };
  if (row.status === "SENT") return { sent: true, reason: "already_sent" as const };

  if (!isEmailConfigured()) {
    await prisma.emailOutbox.update({
      where: { id },
      data: {
        status: "PENDING",
        attempts: { increment: 1 },
        error:
          "Email provider not configured. Set RESEND_API_KEY and EMAIL_FROM to enable delivery.",
      },
    });
    return { sent: false, reason: "not_configured" as const };
  }

  if (row.attempts >= MAX_ATTEMPTS) {
    return { sent: false, reason: "max_attempts" as const };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.EMAIL_FROM,
        to: [row.to],
        subject: row.subject,
        text: row.body,
        html: toHtml(row.body),
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      await prisma.emailOutbox.update({
        where: { id },
        data: {
          status: "FAILED",
          attempts: { increment: 1 },
          error: `Provider responded ${response.status}: ${detail.slice(0, 400)}`,
        },
      });
      return { sent: false, reason: "provider_error" as const };
    }

    await prisma.emailOutbox.update({
      where: { id },
      data: { status: "SENT", attempts: { increment: 1 }, sentAt: new Date(), error: null },
    });

    return { sent: true, reason: "sent" as const };
  } catch (error) {
    await prisma.emailOutbox.update({
      where: { id },
      data: {
        status: "FAILED",
        attempts: { increment: 1 },
        error: error instanceof Error ? error.message.slice(0, 400) : "Unknown error",
      },
    });
    return { sent: false, reason: "network_error" as const };
  }
}

/**
 * Sends an internal notification. Returns `queued: false` when no internal
 * recipient is configured — the website never claims an email was sent when
 * it was not.
 */
export async function notifyTeam(subject: string, lines: string[], replyTo?: string) {
  const recipient =
    process.env.NOTIFY_EMAIL?.trim() ||
    process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
    "";

  if (!recipient) {
    return { queued: false, reason: "no_recipient" as const };
  }

  const result = await queueEmail({
    to: recipient,
    subject: `[Consultancy website] ${subject}`,
    body: lines.join("\n"),
    replyTo,
  });

  return { queued: true, ...result };
}

export async function pendingEmailCount() {
  return prisma.emailOutbox.count({ where: { status: "PENDING" } });
}
