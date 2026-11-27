"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { Icon, icons } from "@/components/portal/icons";
import { DotGrid } from "@/components/ui";
import { logout } from "@/lib/auth-actions";

// La console si distingue dal portale a colpo d'occhio: barra laterale scura, etichetta «Console», accento giallo
type Counts = { companies: number; areas: number };

const navItems = (counts: Counts) => [
  { href: "/admin", label: "Panoramica", icon: icons.home },
  { href: "/admin/companies", label: "Aziende e trattative", icon: icons.org, count: counts.companies },
  { href: "/admin/areas", label: "Aree e utenti", icon: icons.layers, count: counts.areas },
  { href: "/admin/activity", label: "Registro attività", icon: icons.log },
];

const creating = (pathname: string) => pathname.endsWith("/new");
const isActive = (href: string, pathname: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href) && !creating(pathname));

function NavList({ counts, onNavigate }: { counts: Counts; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <ul className="flex flex-col gap-0.5">
      {navItems(counts).map((item) => {
        const active = isActive(item.href, pathname);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              onClick={onNavigate}
              aria-current={active ? "page" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-full px-3 text-[14px] transition-colors ${
                active ? "bg-ac font-medium text-ink" : "text-white/70 hover:bg-white/[0.08] hover:text-white"
              }`}
            >
              <span>
                <Icon d={item.icon} className="h-[17px] w-[17px]" />
              </span>
              <span className="flex-1">{item.label}</span>
              {item.count !== undefined && <span className="text-[12px] tabular-nums text-white/50">{item.count}</span>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

// Si parte sempre da un'azienda: le aree si aprono dalla sua scheda, a trattativa vinta
function NewCompanyButton({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <Link
      href="/admin/companies/new"
      onClick={onNavigate}
      className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-ob text-[14px] font-medium text-ink transition-colors hover:bg-white"
    >
      <Icon d={icons.plus} className="h-4 w-4" />
      Nuova azienda
    </Link>
  );
}

function LogoutButton({ className }: { className: string }) {
  return (
    <form action={logout.bind(null, "staff")}>
      <button type="submit" className={className}>
        <Icon d={icons.external} className="h-[17px] w-[17px]" />
        Esci
      </button>
    </form>
  );
}

/** I dati (chi è collegato, i conteggi) arrivano dal layout, che li legge dal server */
export function AdminShell({ me, counts, children }: { me: { name: string; role: string | null }; counts: Counts; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const section = pathname === "/admin/companies/new" ? "Nuova azienda" : pathname === "/admin/areas/new" ? "Nuova area" : navItems(counts).filter((n) => isActive(n.href, pathname)).map((n) => n.label)[0];

  return (
    <div className="min-h-full bg-cream lg:grid lg:grid-cols-[264px_1fr]">
      <aside className="relative isolate hidden flex-col gap-6 bg-night px-4 py-5 text-white lg:sticky lg:top-0 lg:flex lg:h-screen">
        <DotGrid className="text-white/[0.05]" />
        <div className="flex items-center justify-between px-1">
          <Logo href="/admin" light />
          <span className="rounded-full bg-ip px-2 py-1 font-mono text-[11px] font-medium text-ink">Console</span>
        </div>

        <NewCompanyButton />

        <nav aria-label="Console" className="flex-1 overflow-y-auto">
          <NavList counts={counts} />
        </nav>

        <LogoutButton className="flex min-h-10 w-full items-center gap-3 rounded-full px-3 text-[14px] text-white/65 transition-colors hover:bg-white/[0.06] hover:text-white" />

        <div className="flex items-center gap-3 rounded-[20px] bg-white/[0.08] p-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ob text-[13px] font-semibold text-ink" aria-hidden="true">
            {me.name
              .split(" ")
              .filter((p) => !p.endsWith(".")) // senza il titolo: "Dott. Alessandro Gilli" → AG
              .map((p) => p[0])
              .join("")
              .slice(0, 2)}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-[14px] font-medium leading-tight">{me.name}</span>
            <span className="block truncate text-[12px] text-white/60">{me.role}</span>
          </span>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-4 border-b border-sand/60 bg-cream/90 px-4 backdrop-blur sm:px-6 lg:px-10">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-night text-white lg:hidden"
              aria-expanded={open}
              aria-controls="console-menu"
              aria-label={open ? "Chiudi menu" : "Apri menu"}
              onClick={() => setOpen((v) => !v)}
            >
              <Icon d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
            </button>
            <p className="flex min-w-0 items-center gap-2 truncate text-[14px]">
              <span className="font-mono text-[12px] text-body">Console</span>
              <span className="text-body/40" aria-hidden="true">/</span>
              <span className="font-medium">{section ?? "Console"}</span>
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden items-center gap-1.5 rounded-full bg-ip px-2.5 py-1 text-[12px] font-medium text-ink sm:inline-flex">
              <Icon d={icons.shield} className="h-3.5 w-3.5" />
              {me.role ?? "Staff"}
            </span>
          </div>
        </header>

        {open && (
          <nav id="console-menu" aria-label="Console mobile" className="flex flex-col gap-4 bg-night px-3 py-4 text-white lg:hidden">
            <NewCompanyButton onNavigate={() => setOpen(false)} />
            <NavList counts={counts} onNavigate={() => setOpen(false)} />
            <LogoutButton className="flex min-h-10 w-full items-center gap-3 rounded-full px-3 text-[14px] text-white/65 hover:bg-white/[0.06] hover:text-white" />
          </nav>
        )}

        <main id="contenuto" className="flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10">
          <div className="mx-auto max-w-[1160px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
