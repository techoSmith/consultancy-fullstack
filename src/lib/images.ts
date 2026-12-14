/**
 * Professional business photography is referenced from Unsplash's CDN.
 * Replace these with licensed company photography in `/public/media` before
 * launch if you prefer fully self-hosted assets.
 */
export function unsplash(photoId: string, width = 1200, height?: number) {
  const params = new URLSearchParams({
    auto: "format",
    fit: "crop",
    w: String(width),
    q: "80",
  });
  if (height) params.set("h", String(height));
  return `https://images.unsplash.com/${photoId}?${params.toString()}`;
}

export const photos = {
  hero: "photo-1573497019940-1c28c88b4f3e",
  heroSecondary: "photo-1600880292203-757bb62b4baf",
  about: "photo-1521737604893-d14cc237f11d",
  team: "photo-1552664730-d307ca884978",
  office: "photo-1497366754035-f200968a6e72",
  employers: "photo-1521791136064-7986c2920216",
  candidates: "photo-1521737711867-e3b97375f902",
  meeting: "photo-1522071820081-009f0129c71c",
  hiring: "photo-1600880292089-90a7e086ee0c",
} as const;
