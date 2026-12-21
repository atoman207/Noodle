import type { Metadata } from "next";
import { headers } from "next/headers";
import { isLocale, localeMeta } from "@/lib/i18n";
import { siteIcons } from "@/lib/seo";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://noodles-24.com"),
  title: "Noodle’s24",
  description: "24-hour self-service ramen convenience store in Harajuku and Asakusa.",
  icons: siteIcons,
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const headerList = await headers();
  const raw = headerList.get("x-locale") || "ja";
  const locale = isLocale(raw) ? raw : "ja";
  return (
    <html lang={localeMeta[locale].html}>
      <body>{children}</body>
    </html>
  );
}
