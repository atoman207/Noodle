export const locales = ["ja", "en", "zh", "zh-hant", "ko", "th", "fr", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ja";

export const localeMeta: Record<
  Locale,
  { html: string; hreflang: string; label: string; native: string; og: string }
> = {
  ja: { html: "ja", hreflang: "ja", label: "JP", native: "日本語", og: "ja_JP" },
  en: { html: "en", hreflang: "en", label: "EN", native: "English", og: "en_US" },
  zh: { html: "zh-CN", hreflang: "zh-Hans", label: "简", native: "简体中文", og: "zh_CN" },
  "zh-hant": { html: "zh-TW", hreflang: "zh-Hant", label: "繁", native: "繁體中文", og: "zh_TW" },
  ko: { html: "ko", hreflang: "ko", label: "KR", native: "한국어", og: "ko_KR" },
  th: { html: "th", hreflang: "th", label: "TH", native: "ไทย", og: "th_TH" },
  fr: { html: "fr", hreflang: "fr", label: "FR", native: "Français", og: "fr_FR" },
  es: { html: "es", hreflang: "es", label: "ES", native: "Español", og: "es_ES" },
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function detectLocale(header: string | null): Locale {
  if (!header) return defaultLocale;
  const lowered = header.toLowerCase();
  if (lowered.includes("zh-tw") || lowered.includes("zh-hk") || lowered.includes("zh-hant")) return "zh-hant";
  if (lowered.includes("zh")) return "zh";
  if (lowered.startsWith("ko") || lowered.includes(",ko") || lowered.includes(" ko")) return "ko";
  if (lowered.includes("th")) return "th";
  if (lowered.includes("fr")) return "fr";
  if (lowered.includes("es")) return "es";
  if (lowered.includes("en")) return "en";
  if (lowered.includes("ja")) return "ja";
  return defaultLocale;
}

export function localizedPath(locale: Locale, path = "/"): string {
  const clean = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${clean}`;
}
