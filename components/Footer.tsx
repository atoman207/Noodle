import Link from "next/link";
import type { Dictionary } from "@/lib/dictionary";
import { localizedPath, type Locale } from "@/lib/i18n";
import { site, stores } from "@/lib/stores";

export function Footer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const links = [
    ["/", dict.nav.top],
    ["/concept", dict.nav.concept],
    ["/menu", dict.nav.menu],
    ["/how-to", dict.nav.howto],
    ["/visit", dict.nav.visit],
    ["/franchise", dict.nav.franchise],
    ["/access", dict.nav.access],
    ["/news", dict.nav.news],
  ] as const;

  return (
    <footer className="l-footer">
      <div className="wrap l-footer__inner">
        <div className="l-footer__brand">
          <div className="l-footer__logo">
            <img src="/images/logo-full.webp" alt={locale === "ja" ? "Noodle’s24 ラーメンコンビニ" : "Noodle’s24"} />
          </div>
          <address>
            {locale === "ja" ? (
              <>
                〒150-0001
                <br />
                東京都渋谷区神宮前1丁目7番6号
                <br />
                {dict.footerHours}
              </>
            ) : (
              <>
                {stores.harajuku.addressEn}
                <br />
                {stores.asakusa.addressEn}
                <br />
                {dict.footerHours}
              </>
            )}
          </address>
        </div>
        <nav aria-label={locale === "ja" ? "フッターナビゲーション" : "Footer"}>
          <ul className="l-footer__list">
            {links.map(([href, label]) => (
              <li key={href}>
                <Link className="l-footer__link" href={localizedPath(locale, href)}>
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <a className="l-footer__link" href={site.instagram} target="_blank" rel="noreferrer">
                Instagram
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="copy">© 2026 Noodle’s24</p>
    </footer>
  );
}
