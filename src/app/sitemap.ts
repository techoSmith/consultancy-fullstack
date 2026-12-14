import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { services } from "@/lib/content/services";
import { industries } from "@/lib/content/industries";
import { legalSlugs } from "@/lib/content/legal";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const staticPaths: { path: string; priority: number; changeFrequency: "daily" | "weekly" | "monthly" | "yearly" }[] = [
    { path: "/", priority: 1, changeFrequency: "weekly" },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" },
    { path: "/services", priority: 0.9, changeFrequency: "monthly" },
    { path: "/industries", priority: 0.8, changeFrequency: "monthly" },
    { path: "/employers", priority: 0.9, changeFrequency: "monthly" },
    { path: "/candidates", priority: 0.9, changeFrequency: "monthly" },
    { path: "/jobs", priority: 0.95, changeFrequency: "daily" },
    { path: "/partner", priority: 0.7, changeFrequency: "monthly" },
    { path: "/contact", priority: 0.8, changeFrequency: "yearly" },
    ...legalSlugs.map((slug) => ({
      path: `/${slug}`,
      priority: 0.3,
      changeFrequency: "yearly" as const,
    })),
  ];

  const jobs = await prisma.job
    .findMany({
      where: {
        status: "PUBLISHED",
        OR: [{ closesAt: null }, { closesAt: { gte: new Date() } }],
      },
      select: { slug: true, updatedAt: true },
      orderBy: { publishedAt: "desc" },
    })
    .catch(() => []);

  return [
    ...staticPaths.map((entry) => ({
      url: new URL(entry.path, base).toString(),
      lastModified: new Date(),
      changeFrequency: entry.changeFrequency,
      priority: entry.priority,
    })),
    ...services.map((service) => ({
      url: new URL(`/services/${service.slug}`, base).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...industries.map((industry) => ({
      url: new URL(`/industries/${industry.slug}`, base).toString(),
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
    ...jobs.map((job) => ({
      url: new URL(`/jobs/${job.slug}`, base).toString(),
      lastModified: job.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}
