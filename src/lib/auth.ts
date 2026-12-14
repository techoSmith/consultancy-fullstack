import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const SESSION_COOKIE = "consultancy_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 8; // 8 hours

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: string;
};

function sha256(value: string) {
  return createHash("sha256").update(value).digest("hex");
}

export function hashIp(ip: string | null | undefined) {
  if (!ip) return null;
  return sha256(`${ip}:${process.env.SESSION_SECRET ?? "local"}`).slice(0, 32);
}

export async function hashPassword(password: string) {
  return bcrypt.hash(password, 12);
}

export async function verifyPassword(password: string, hash: string) {
  try {
    return await bcrypt.compare(password, hash);
  } catch {
    return false;
  }
}

export function safeCompare(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export async function createSession(
  userId: string,
  meta: { userAgent?: string | null; ipHash?: string | null } = {},
) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);

  await prisma.session.create({
    data: {
      tokenHash: sha256(token),
      userId,
      userAgent: meta.userAgent?.slice(0, 255) ?? null,
      ipHash: meta.ipHash ?? null,
      expiresAt,
    },
  });

  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    expires: expiresAt,
  });

  // Opportunistic cleanup of stale sessions.
  await prisma.session
    .deleteMany({ where: { expiresAt: { lt: new Date(Date.now() - 1000 * 60 * 60 * 24) } } })
    .catch(() => undefined);

  return token;
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    await prisma.session.deleteMany({ where: { tokenHash: sha256(token) } }).catch(() => undefined);
  }
  jar.delete(SESSION_COOKIE);
}

export const getSessionUser = cache(async (): Promise<SessionUser | null> => {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const session = await prisma.session
    .findUnique({
      where: { tokenHash: sha256(token) },
      include: { user: true },
    })
    .catch(() => null);

  if (!session || session.expiresAt < new Date() || !session.user.isActive) {
    return null;
  }

  return {
    id: session.user.id,
    name: session.user.name,
    email: session.user.email,
    role: session.user.role,
  };
});

/** For server components and pages: redirects unauthenticated visitors. */
export async function requireAdminPage(nextPath = "/admin") {
  const user = await getSessionUser();
  if (!user) {
    redirect(`/admin/login?next=${encodeURIComponent(nextPath)}`);
  }
  return user;
}

/** For route handlers: returns null instead of redirecting. */
export async function requireAdminApi() {
  return getSessionUser();
}

export function isAdmin(user: SessionUser | null) {
  return user?.role === "ADMIN";
}

export async function logAudit(
  userId: string | null,
  action: string,
  entity?: string | null,
  entityId?: string | null,
  metadata?: Record<string, unknown>,
) {
  await prisma.auditLog
    .create({
      data: {
        userId,
        action,
        entity: entity ?? null,
        entityId: entityId ?? null,
        metadata: metadata ? JSON.stringify(metadata) : null,
      },
    })
    .catch(() => undefined);
}
