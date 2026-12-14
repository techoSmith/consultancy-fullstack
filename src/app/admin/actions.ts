"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  createSession,
  destroySession,
  getSessionUser,
  hashIp,
  isAdmin,
  logAudit,
  verifyPassword,
} from "@/lib/auth";
import { deliver } from "@/lib/email";
import { RATE_LIMITS, rateLimit } from "@/lib/rate-limit";
import { jobSchema, loginSchema } from "@/lib/validation";
import { entityStatuses, type ActionState, type AdminEntity } from "@/lib/admin";
import { slugify } from "@/lib/utils";

function safeReturn(value: string | null | undefined, fallback = "/admin") {
  if (!value) return fallback;
  if (!value.startsWith("/")) return fallback;
  if (value.startsWith("//")) return fallback;
  return value;
}

function text(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

/* -------------------------------------------------------------------------- */
/* Authentication                                                             */
/* -------------------------------------------------------------------------- */

export async function loginAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const parsed = loginSchema.safeParse({
    email: text(formData, "email"),
    password: text(formData, "password"),
  });

  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check your details." };
  }

  const headerList = await headers();
  const ip =
    headerList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headerList.get("x-real-ip") ??
    "local";

  const limited = rateLimit(
    `admin-login:${ip}`,
    RATE_LIMITS.login.limit,
    RATE_LIMITS.login.windowMs,
  );

  if (!limited.allowed) {
    return {
      error: `Too many sign-in attempts. Please wait ${limited.retryAfterSeconds} seconds and try again.`,
    };
  }

  const email = parsed.data.email.toLowerCase();
  const user = await prisma.user.findUnique({ where: { email } });
  const passwordOk = user
    ? await verifyPassword(parsed.data.password, user.passwordHash)
    : false;

  if (!user || !user.isActive || !passwordOk) {
    await logAudit(user?.id ?? null, "LOGIN_FAILED", "User", user?.id ?? null, { email });
    return { error: "Those sign-in details are not recognised." };
  }

  await createSession(user.id, {
    userAgent: headerList.get("user-agent") ?? null,
    ipHash: hashIp(ip === "local" ? undefined : ip),
  });
  await logAudit(user.id, "LOGIN", "User", user.id);

  const next = safeReturn(text(formData, "next"), "/admin");
  redirect(next);
}

export async function logoutAction() {
  const user = await getSessionUser();
  if (user) await logAudit(user.id, "LOGOUT", "User", user.id);
  await destroySession();
  redirect("/admin/login");
}

/* -------------------------------------------------------------------------- */
/* Record status                                                              */
/* -------------------------------------------------------------------------- */

export async function updateStatusAction(formData: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");

  const entity = text(formData, "entity") as AdminEntity;
  const id = text(formData, "id");
  const status = text(formData, "status");
  const returnTo = safeReturn(text(formData, "returnTo"), "/admin");

  if (!id || !entityStatuses[entity]?.includes(status)) {
    redirect(returnTo);
    return;
  }

  switch (entity) {
    case "employerEnquiry":
      await prisma.employerEnquiry.update({ where: { id }, data: { status } });
      break;
    case "candidate":
      await prisma.candidate.update({ where: { id }, data: { status } });
      break;
    case "application":
      await prisma.application.update({ where: { id }, data: { status } });
      break;
    case "partnership":
      await prisma.partnership.update({ where: { id }, data: { status } });
      break;
    case "contactMessage":
      await prisma.contactMessage.update({ where: { id }, data: { status } });
      break;
    case "job":
      await prisma.job.update({
        where: { id },
        data: {
          status,
          publishedAt: status === "PUBLISHED" ? new Date() : null,
        },
      });
      break;
    case "testimonial":
      await prisma.testimonial.update({
        where: { id },
        data: { published: status === "PUBLISHED" },
      });
      break;
  }

  await logAudit(user.id, "STATUS_CHANGE", entity, id, { status });
  revalidatePath("/jobs");
  revalidatePath("/");
  redirect(`${returnTo}${returnTo.includes("?") ? "&" : "?"}notice=${encodeURIComponent("Status updated")}`);
}

/* -------------------------------------------------------------------------- */
/* Jobs                                                                       */
/* -------------------------------------------------------------------------- */

async function resolveSlug(desired: string, title: string, id?: string) {
  const base = slugify(desired || title) || "role";
  let candidate = base;
  let counter = 2;

  // eslint-disable-next-line no-constant-condition
  while (true) {
    const existing = await prisma.job.findUnique({ where: { slug: candidate } });
    if (!existing || existing.id === id) return candidate;
    candidate = `${base}-${counter}`;
    counter += 1;
    if (counter > 50) return `${base}-${Date.now().toString(36)}`;
  }
}

export async function saveJobAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");

  const id = text(formData, "id");
  const payload = {
    title: text(formData, "title"),
    slug: text(formData, "slug"),
    clientName: text(formData, "clientName"),
    discloseClient: formData.get("discloseClient") ? "on" : "",
    industry: text(formData, "industry"),
    location: text(formData, "location"),
    workMode: text(formData, "workMode"),
    experienceMin: text(formData, "experienceMin"),
    experienceMax: text(formData, "experienceMax"),
    employmentType: text(formData, "employmentType"),
    salaryRange: text(formData, "salaryRange"),
    summary: text(formData, "summary"),
    description: text(formData, "description"),
    responsibilities: text(formData, "responsibilities"),
    skills: text(formData, "skills"),
    status: text(formData, "status"),
    featured: formData.get("featured") ? "on" : "",
    closesAt: text(formData, "closesAt"),
  };

  const parsed = jobSchema.safeParse(payload);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "Please check the role details." };
  }

  const data = parsed.data;
  const slug = await resolveSlug(data.slug ?? "", data.title, id || undefined);

  const experienceMin = data.experienceMin ? Number(data.experienceMin) : null;
  const experienceMax = data.experienceMax ? Number(data.experienceMax) : null;

  if (
    experienceMin !== null &&
    experienceMax !== null &&
    Number.isFinite(experienceMin) &&
    Number.isFinite(experienceMax) &&
    experienceMin > experienceMax
  ) {
    return { error: "Minimum experience cannot be greater than the maximum." };
  }

  let closesAt: Date | null = null;
  if (data.closesAt) {
    const parsedDate = new Date(data.closesAt);
    if (Number.isNaN(parsedDate.getTime())) {
      return { error: "The closing date could not be read." };
    }
    closesAt = parsedDate;
  }

  const record = {
    title: data.title,
    slug,
    clientName: data.clientName || null,
    discloseClient: data.discloseClient === "on" || data.discloseClient === "true",
    industry: data.industry,
    location: data.location,
    workMode: data.workMode,
    experienceMin: Number.isFinite(experienceMin) ? experienceMin : null,
    experienceMax: Number.isFinite(experienceMax) ? experienceMax : null,
    employmentType: data.employmentType,
    salaryRange: data.salaryRange || null,
    summary: data.summary,
    description: data.description,
    responsibilities: data.responsibilities || "",
    skills: data.skills || "",
    status: data.status,
    featured: data.featured === "on" || data.featured === "true",
    closesAt,
  };

  try {
    if (id) {
      await prisma.job.update({
        where: { id },
        data: {
          ...record,
          publishedAt: record.status === "PUBLISHED" ? new Date() : undefined,
        },
      });
    } else {
      await prisma.job.create({
        data: {
          ...record,
          publishedAt: record.status === "PUBLISHED" ? new Date() : null,
        },
      });
    }
  } catch {
    return { error: "The role could not be saved. Please try again." };
  }

  await logAudit(user.id, id ? "JOB_UPDATE" : "JOB_CREATE", "Job", id || slug, {
    status: record.status,
  });

  revalidatePath("/jobs");
  revalidatePath("/");
  redirect(`/admin/jobs?notice=${encodeURIComponent(id ? "Role updated" : "Role created")}`);
}

export async function deleteJobAction(formData: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  if (!isAdmin(user)) {
    redirect("/admin/jobs?error=Only%20an%20administrator%20can%20delete%20roles");
    return;
  }

  const id = text(formData, "id");
  const returnTo = safeReturn(text(formData, "returnTo"), "/admin/jobs");
  if (!id) redirect(returnTo);

  const applications = await prisma.application.count({ where: { jobId: id } });
  if (applications > 0) {
    redirect(
      `${returnTo}?error=${encodeURIComponent(
        `This role has ${applications} application(s). Close it instead of deleting it so candidate records are kept.`,
      )}`,
    );
    return;
  }

  await prisma.job.delete({ where: { id } }).catch(() => undefined);
  await logAudit(user.id, "JOB_DELETE", "Job", id);
  revalidatePath("/jobs");
  redirect(`${returnTo}?notice=${encodeURIComponent("Role deleted")}`);
}

/* -------------------------------------------------------------------------- */
/* Testimonials                                                               */
/* -------------------------------------------------------------------------- */

export async function saveTestimonialAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");

  const id = text(formData, "id");
  const quote = text(formData, "quote");
  const author = text(formData, "author");
  const role = text(formData, "role");
  const company = text(formData, "company");
  const published = formData.get("published") ? "on" : "";
  const sortOrder = Number(text(formData, "sortOrder") || "0");

  if (quote.length < 20) {
    return { error: "The quote must be at least 20 characters." };
  }
  if (author.length < 2) {
    return { error: "Please enter the name of the person being quoted." };
  }

  const data = {
    quote,
    author,
    role: role || null,
    company: company || null,
    published: published === "on",
    sortOrder: Number.isFinite(sortOrder) ? sortOrder : 0,
  };

  try {
    if (id) {
      await prisma.testimonial.update({ where: { id }, data });
    } else {
      await prisma.testimonial.create({ data });
    }
  } catch {
    return { error: "The testimonial could not be saved." };
  }

  await logAudit(user.id, id ? "TESTIMONIAL_UPDATE" : "TESTIMONIAL_CREATE", "Testimonial", id || author);
  revalidatePath("/");
  redirect(`/admin/testimonials?notice=${encodeURIComponent("Testimonial saved")}`);
}

export async function deleteTestimonialAction(formData: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  if (!isAdmin(user)) {
    redirect("/admin/testimonials?error=Only%20an%20administrator%20can%20delete%20testimonials");
    return;
  }

  const id = text(formData, "id");
  const returnTo = safeReturn(text(formData, "returnTo"), "/admin/testimonials");
  if (!id) redirect(returnTo);

  await prisma.testimonial.delete({ where: { id } }).catch(() => undefined);
  await logAudit(user.id, "TESTIMONIAL_DELETE", "Testimonial", id);
  revalidatePath("/");
  redirect(`${returnTo}?notice=${encodeURIComponent("Testimonial deleted")}`);
}

/* -------------------------------------------------------------------------- */
/* Site content                                                               */
/* -------------------------------------------------------------------------- */

export async function saveSettingsAction(
  _prev: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");

  const keys = [
    "announcement.text",
    "announcement.linkLabel",
    "announcement.linkHref",
  ];

  try {
    for (const key of keys) {
      const value = text(formData, key);
      await prisma.siteSetting.upsert({
        where: { key },
        create: { key, value },
        update: { value },
      });
    }

    const enabled = formData.get("announcement.enabled") ? "true" : "false";
    await prisma.siteSetting.upsert({
      where: { key: "announcement.enabled" },
      create: { key: "announcement.enabled", value: enabled },
      update: { value: enabled },
    });

    // Service overrides arrive as `service:<slug>:<field>` entries.
    for (const [key, value] of formData.entries()) {
      if (typeof value !== "string") continue;
      if (!key.startsWith("service:")) continue;
      const [, slug, field] = key.split(":");
      if (!slug || (field !== "summary" && field !== "overview")) continue;

      const settingKey = `service.${slug}.${field}`;
      const trimmed = value.trim();
      if (trimmed) {
        await prisma.siteSetting.upsert({
          where: { key: settingKey },
          create: { key: settingKey, value: trimmed },
          update: { value: trimmed },
        });
      } else {
        await prisma.siteSetting.deleteMany({ where: { key: settingKey } });
      }
    }
  } catch {
    return { error: "The settings could not be saved. Please try again." };
  }

  await logAudit(user.id, "SETTINGS_UPDATE", "SiteSetting");
  revalidatePath("/", "layout");
  return { success: "Settings saved." };
}

/* -------------------------------------------------------------------------- */
/* Email outbox                                                               */
/* -------------------------------------------------------------------------- */

export async function resendEmailAction(formData: FormData) {
  const user = await getSessionUser();
  if (!user) redirect("/admin/login");
  if (!isAdmin(user)) {
    redirect("/admin/emails?error=Only%20an%20administrator%20can%20retry%20emails");
    return;
  }

  const id = text(formData, "id");
  const returnTo = safeReturn(text(formData, "returnTo"), "/admin/emails");
  if (!id) redirect(returnTo);

  const result = await deliver(id);
  await logAudit(user.id, "EMAIL_RETRY", "EmailOutbox", id, { sent: result.sent });

  const notice = result.sent
    ? "Email sent."
    : "The email is still queued. Check that the email provider is configured.";
  redirect(`${returnTo}?notice=${encodeURIComponent(notice)}`);
}
