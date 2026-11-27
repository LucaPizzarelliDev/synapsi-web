import Link from "next/link";
import { Logo } from "./Logo";
import { shared } from "@/content/shared";
import { localize, type Locale } from "@/lib/i18n";
import { contact } from "@/lib/site";

export function Footer({ lang }: { lang: Locale }) {
  const { footer, services, nav, header } = shared[lang];
  return (
    <footer className="bg-night text-white">
      <div className="mx-auto grid w-full max-w-[1240px] gap-10 px-4 pb-14 pt-20 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:px-[72px] lg:pt-24">
        <div>
          <h2 className="display text-[28px]">{footer.contacts}</h2>
          <p className="mt-4 max-w-[34ch] text-[15px] leading-relaxed text-white/70">{footer.claim}</p>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={`mailto:${contact.email}`} className="inline-flex h-11 items-center px-5 text-[14px] text-white/85 ring-1 ring-inset ring-white/25 hover:ring-white">
              {contact.email}
            </a>
            <Link href={localize(lang, "/contact")} className="inline-flex h-11 items-center bg-orange px-5 text-[14px] font-medium text-night hover:bg-orange-dark">
              {header.cta}
            </Link>
          </div>
        </div>
        <FooterList title={footer.services} items={services.map((s) => ({ href: localize(lang, s.href), label: s.product }))} />
        <FooterList
          title={footer.explore}
          items={[...nav.map((n) => ({ href: localize(lang, n.href), label: n.label })), { href: "/portal/login", label: header.clientArea }]}
        />
        <div>
          <h2 className="text-[13px] font-medium text-orange">{footer.guarantees}</h2>
          <ul className="mt-5 space-y-3 text-[14px] text-white/70">
            {footer.guaranteeItems.map((g) => (
              <li key={g}>{g}</li>
            ))}
            <li>{contact.address}</li>
          </ul>
        </div>
      </div>
      <div className="mx-auto w-full max-w-[1240px] px-4 sm:px-8 lg:px-[72px]">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-rule-dark pb-12 pt-8 text-[14px]">
          <Logo href={localize(lang, "/")} light />
          <p className="text-white/60">© Synapsi Analytics</p>
        </div>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="text-[13px] font-medium text-orange">{title}</h2>
      <ul className="mt-5 space-y-3 text-[14px] text-white/70">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="hover:text-white">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
