import type { Metadata } from "next";
import { localeMeta, locales, localizedPath, type Locale } from "@/lib/i18n";

export function pageMetadata(locale: Locale, path: string, title: string, description: string): Metadata {
  const languages = Object.fromEntries(locales.map((code) => [localeMeta[code].hreflang, localizedPath(code, path)]));
  return {
    title,
    description,
    alternates: {
      canonical: localizedPath(locale, path),
      languages: { ...languages, "x-default": localizedPath("en", path) },
    },
    openGraph: {
      title,
      description,
      locale: localeMeta[locale].og,
      images: ["/images/hero-shelf.webp"],
    },
  };
}
