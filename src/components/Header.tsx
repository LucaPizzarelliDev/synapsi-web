"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Logo } from "./Logo";
import type { SharedContent } from "@/content/shared";
import { localeNames, locales, localize, switchLabels, unlocalize, type Locale } from "@/lib/i18n";

type Props = { lang: Locale; t: Pick<SharedContent, "header" | "services" | "nav"> };

export function Header({ lang, t }: Props) {
  const { header, services, nav } = t;
  // Percorso senza lingua: confrontabile con gli href dei contenuti e riusabile per cambiare lingua
  const pathname = unlocalize(usePathname());
  const [open, setOpen] = useState(false);
  return (
    // Una sola riga: marchio, servizi e pagine, poi lingua, area clienti e contatto
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex h-[76px] max-w-[1240px] items-center justify-between gap-6 px-4 sm:px-8 lg:px-[72px]">
        <Logo href={localize(lang, "/")} />

        <nav aria-label={header.navLabel} className="hidden items-center gap-6 text-[14px] xl:flex">
          {services.map((s) => {
            const active = pathname === s.href;
            return (
              <Link
                key={s.href}
                href={localize(lang, s.href)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-[76px] items-center border-b-2 transition-colors ${active ? "border-violet font-medium text-ink" : "border-transparent text-body hover:text-ink"}`}
              >
                {s.product}
              </Link>
            );
          })}
          <span className="h-4 w-px bg-line" aria-hidden="true" />
          {nav.filter((item) => item.inHeader).map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={localize(lang, item.href)}
                aria-current={active ? "page" : undefined}
                className={`inline-flex h-[76px] items-center border-b-2 transition-colors ${active ? "border-violet font-medium text-ink" : "border-transparent text-body hover:text-ink"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-1">
          <span className="mr-3 hidden items-center gap-4 text-[14px] font-medium sm:flex">
            <LanguageLink lang={lang} pathname={pathname} className="inline-flex h-10 px-2.5 hover:text-body" />
            <Link href="/portal/login" className="inline-flex h-10 items-center px-1 text-ink hover:text-violet">
              {header.clientArea}
            </Link>
          </span>
          <Link
            href={localize(lang, "/contact")}
            className="inline-flex h-10 items-center gap-2 bg-night px-5 text-[14px] font-medium text-white transition-colors hover:bg-violet"
          >
            {header.cta}
          </Link>
          <button
            type="button"
            className="ml-2 inline-flex h-10 w-10 items-center justify-center ring-1 ring-inset ring-line xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? header.closeMenu : header.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav id="menu-mobile" aria-label={header.navMobileLabel} className="anim-drop max-h-[calc(100svh-4.5rem)] overflow-y-auto border-t border-line bg-white px-4 pb-6 xl:hidden">
          <p className="pb-2 pt-5 text-[13px] font-medium text-violet">{header.services}</p>
          <ul className="divide-y divide-line border-y border-line">
            {services.map((s) => (
              <li key={s.href}>
                <Link href={localize(lang, s.href)} onClick={() => setOpen(false)} className="flex items-center justify-between gap-4 py-4">
                  <span className="display text-[20px]">{s.label}</span>
                  <span className="font-mono text-[12px] text-body">{s.product}</span>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4">
            {[...nav.map((n) => ({ ...n, href: localize(lang, n.href) })), { href: "/portal/login", label: header.clientArea }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setOpen(false)} className="flex py-3 text-[16px] font-medium hover:text-violet">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageLink lang={lang} pathname={pathname} className="flex py-3 text-body hover:text-ink sm:hidden" />
        </nav>
      )}
    </header>
  );
}

/** Link alle altre lingue (oggi una sola): porta alla stessa pagina tradotta */
function LanguageLink({ lang, pathname, className = "" }: { lang: Locale; pathname: string; className?: string }) {
  return (
    <>
      {locales
        .filter((l) => l !== lang)
        .map((l) => (
          <Link
            key={l}
            href={localize(l, pathname)}
            hrefLang={l}
            lang={l}
            aria-label={switchLabels[l]}
            title={localeNames[l]}
            className={`items-center font-medium ${className}`}
          >
            {l.toUpperCase()}
          </Link>
        ))}
    </>
  );
}
