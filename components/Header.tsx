"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import type { Dictionary } from "@/lib/dictionary";
import { localeMeta, locales, localizedPath, type Locale } from "@/lib/i18n";
import { site } from "@/lib/stores";

const items = [
  ["", "top", "TOP"],
  ["/concept", "concept", "CONCEPT"],
  ["/menu", "menu", "MENU"],
  ["/franchise", "franchise", "FRANCHISE"],
  ["/access", "access", "ACCESS"],
  ["/news", "news", "NEWS"],
] as const;

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const rest = pathname.replace(`/${locale}`, "") || "/";

  return (
    <header className="l-header">
      <div className="l-header__inner">
        <Link href={localizedPath(locale)} className="l-header__logo">
          <img src="/images/logo-mark.webp" alt="" width={600} height={600} />
          <span>
            <span className="l-header__logo-name">Noodle’s24</span>
            <span className="l-header__logo-sub">
              {locale === "ja" ? "ラーメンコンビニ 原宿" : "Ramen konbini Tokyo"}
            </span>
          </span>
        </Link>
        <nav aria-label={locale === "ja" ? "グローバルナビゲーション" : "Global"}>
          <ul className="gnav__list">
            {items.map(([href, key, en]) => (
              <li key={key}>
                <Link className="gnav__link" href={localizedPath(locale, href || "/")}>
                  <span className="gnav__en">{en}</span>
                  {dict.nav[key]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <label className="lang">
          <span className="sr-only" style={{ position: "absolute", left: -9999 }}>{dict.labels.language}</span>
          <select
            value={locale}
            onChange={(e) => {
              const next = e.target.value as Locale;
              document.cookie = `locale=${next};path=/`;
              router.push(localizedPath(next, rest === "/" ? "/" : rest));
            }}
          >
            {locales.map((code) => (
              <option key={code} value={code}>
                {localeMeta[code].native}
              </option>
            ))}
          </select>
        </label>
        <a className="ig-btn desktop" href={site.instagram} target="_blank" rel="noopener noreferrer">
          <svg className="ig-btn__icon" viewBox="0 0 24 24" aria-hidden="true">
            <path fill="currentColor" d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zm0 2a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2H7zm11 1.2a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2zM12 8.2A3.8 3.8 0 1 1 8.2 12 3.8 3.8 0 0 1 12 8.2zm0 2A1.8 1.8 0 1 0 13.8 12 1.8 1.8 0 0 0 12 10.2z" />
          </svg>
          Instagram
        </a>
        <button
          className={`hamburger${open ? " is-open" : ""}`}
          type="button"
          aria-label={locale === "ja" ? (open ? "メニューを閉じる" : "メニューを開く") : open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="hamburger__bar" />
          <span className="hamburger__bar" />
          <span className="hamburger__bar" />
        </button>
      </div>
      {open && (
        <div className="drawer">
          {items.map(([href, key, en]) => (
            <Link key={key} href={localizedPath(locale, href || "/")} onClick={() => setOpen(false)}>
              {en} / {dict.nav[key]}
            </Link>
          ))}
          <Link href={localizedPath(locale, "/how-to")} onClick={() => setOpen(false)}>
            HOW TO / {dict.nav.howto}
          </Link>
          <Link href={localizedPath(locale, "/visit")} onClick={() => setOpen(false)}>
            VISIT / {dict.nav.visit}
          </Link>
          <a href={site.instagram}>Instagram</a>
        </div>
      )}
    </header>
  );
}
