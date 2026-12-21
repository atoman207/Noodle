import type { Metadata } from "next";
import { localeMeta, locales, localizedPath, type Locale } from "@/lib/i18n";

export const siteIcons: Metadata["icons"] = {
  icon: [
    { url: "/favicon.webp", type: "image/webp" },
    { url: "/images/logo-mark.webp", type: "image/webp" },
  ],
  apple: [{ url: "/favicon.webp", type: "image/webp" }],
  shortcut: "/favicon.webp",
};

const jaKeywords = "Noodle’s24, ヌードルズ24, 原宿, 竹下通り, ラーメンコンビニ, 韓国ラーメン, 24時間営業, 無人店舗";

export function pageMetadata(
  locale: Locale,
  path: string,
  title: string,
  description: string,
  ogTitle = title,
): Metadata {
  const languages = Object.fromEntries(locales.map((code) => [localeMeta[code].hreflang, localizedPath(code, path)]));
  const image = "/images/hero-shelf.webp";
  return {
    title,
    description,
    keywords: locale === "ja" ? jaKeywords : undefined,
    robots: { index: true, follow: true },
    icons: siteIcons,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: { ...languages, "x-default": localizedPath("en", path) },
    },
    openGraph: {
      title: ogTitle,
      description,
      locale: localeMeta[locale].og,
      images: [image],
      siteName: "Noodle’s24（ヌードルズ24）原宿 누들스24｜ラーメンコンビニ",
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [image],
    },
  };
}
