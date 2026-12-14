import { cache } from "react";
import { unstable_noStore as noStore } from "next/cache";
import { prisma } from "@/lib/prisma";

/**
 * Editable site content. Values live in the SiteSetting table and fall back to
 * the defaults below when an administrator has not changed them.
 */
export const settingDefaults = {
  "announcement.text":
    "Recruitment and workforce solutions across India — IT, Non-IT and leadership hiring.",
  "announcement.linkLabel": "Share a hiring requirement",
  "announcement.linkHref": "/employers#enquiry",
  "announcement.enabled": "false",
} as const;

export type SettingKey = keyof typeof settingDefaults;

export const getSettings = cache(async (): Promise<Record<string, string>> => {
  noStore();
  try {
    const rows = await prisma.siteSetting.findMany();
    const values: Record<string, string> = { ...settingDefaults };
    for (const row of rows) values[row.key] = row.value;
    return values;
  } catch {
    return { ...settingDefaults };
  }
});

export async function getSetting(key: SettingKey | string): Promise<string> {
  const settings = await getSettings();
  return settings[key] ?? "";
}

/** Service summary/overview overrides set from the admin content page. */
export const getServiceOverrides = cache(
  async (): Promise<Record<string, { summary?: string; overview?: string }>> => {
    noStore();
    try {
      const rows = await prisma.siteSetting.findMany({
        where: { key: { startsWith: "service." } },
      });
      const overrides: Record<string, { summary?: string; overview?: string }> = {};
      for (const row of rows) {
        const match = /^service\.([a-z0-9-]+)\.(summary|overview)$/.exec(row.key);
        if (!match) continue;
        const [, slug, field] = match;
        overrides[slug] = overrides[slug] ?? {};
        if (field === "summary") overrides[slug].summary = row.value;
        if (field === "overview") overrides[slug].overview = row.value;
      }
      return overrides;
    } catch {
      return {};
    }
  },
);
