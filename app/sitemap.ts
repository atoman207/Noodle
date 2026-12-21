import type { MetadataRoute } from "next";
import { locales } from "@/lib/i18n";
import { newsItems } from "@/lib/news";

const paths = ["", "/concept", "/menu", "/how-to", "/visit", "/access", "/harajuku", "/asakusa", "/franchise", "/news"];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return locales.flatMap((locale) => [
    ...paths.map((path) => ({
      url: `https://noodles-24.com/${locale}${path}`,
      lastModified: now,
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.7,
    })),
    ...newsItems.map((item) => ({
      url: `https://noodles-24.com/${locale}/news/${item.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.4,
    })),
  ]);
}
