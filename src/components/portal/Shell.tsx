"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { Logo } from "@/components/Logo";
import { BrandMark } from "@/components/ui";
import type { MeArea, Section } from "@/lib/api";
import { logout, switchArea } from "@/lib/auth-actions";
import type { Client } from "@/lib/portal-data";
import { Icon, icons } from "./icons";

type Item = { href: string; label: string; hint?: string; dot?: string; icon: string; count?: number; section?: Section };

// Gruppi della barra laterale. Il pallino colorato è il prodotto (stessi colori dei codici sul sito).
// Le voci che il ruolo non può aprire non compaiono (il server le rifiuta comunque)
const allGroups = (reportsCount: number): { label?: string; items: Item[] }[] => [
  { items: [{ href: "/portal", label: "Panoramica", icon: icons.home }] },
  {
    label: "Assessment",
    items: [
      { href: "/portal/people", label: "Persone", hint: "Viseria", dot: "bg-ob", icon: icons.people, section: "people" },
      { href: "/portal/managers", label: "Manager", hint: "Prismia", dot: "bg-ps", icon: icons.user, section: "managers" },
      { href: "/portal/organization", label: "Organizzazione", hint: "Chimeria", dot: "bg-ac", icon: icons.org, section: "organization" },
    ],
  },
  {
    label: "Archivio",
    items: [
      { href: "/portal/reports", label: "Report e documenti", icon: icons.doc, count: reportsCount, section: "reports" },
      { href: "/portal/account", label: "Account e privacy", icon: icons.lock },
    ],
  },
];

const visibleGroups = (sections: Section[], reportsCount: number) =>
  allGroups(reportsCount)
    .map((g) => ({ ...g, items: g.items.filter((i) => !i.section || sections.includes(i.section)) }))
    .filter((g) => g.items.length > 0);

function NavList({ groups, onNavigate }: { groups: ReturnType<typeof visibleGroups>; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <div className="flex flex-col gap-5">
      {groups.map((g, gi) => (
        <div key={gi}>
          {g.label && <p className="px-2.5 pb-1.5 text-[12px] text-body">{g.label}</p>}
          <ul className="flex flex-col gap-0.5">
            {g.items.map((item) => {
              const active = item.href === "/portal" ? pathname === "/portal" : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={`group flex min-h-10 items-center gap-2.5 rounded-lg px-2.5 text-[14px] transition-colors ${
                      active ? "bg-cream-2 font-medium text-ink" : "text-ink hover:bg-cream"
                    }`}
                  >
                    <span className={active ? "text-ink" : "text-body group-hover:text-ink"}>
                      <Icon d={item.icon} className="h-[17px] w-[17px]" />
                    </span>
                    <span className="flex-1">{item.label}</span>
                    {item.dot && (
                      <span className="flex items-center gap-1.5 text-[11px] text-body/70">
                        <span className={`h-1.5 w-1.5 rounded-full ${item.dot}`} aria-hidden="true" />
                        {item.hint}
                      </span>
                    )}
                    {!item.dot && item.count !== undefined && <span className="text-[12px] tabular-nums text-body/70">{item.count}</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** Chi ha un ruolo in più aree sceglie quale guardare; con un'area sola non compare */
function AreaSwitch({ areas, current }: { areas: MeArea[]; current: string }) {
  if (areas.length < 2) return null;
  return (
    <form action={switchArea} className="flex items-center gap-2">
      <label htmlFor="area" className="sr-only">
        Area del portale
      </label>
      <select
        id="area"
        name="areaId"
        defaultValue={current}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="h-9 min-w-0 flex-1 rounded-xl bg-white px-2.5 text-[13px] ring-1 ring-inset ring-line focus:outline-none focus-visible:ring-2 focus-visible:ring-violet"
      >
        {areas.map((a) => (
          <option key={a.id} value={a.id}>
            {a.companyName} · {a.name}
          </option>
        ))}
      </select>
      {/* Senza JavaScript il cambio parte da qui */}
      <noscript>
        <button type="submit" className="h-9 rounded-xl px-3 text-[13px] ring-1 ring-inset ring-line">
          Apri
        </button>
      </noscript>
    </form>
  );
}

const logoutClient = logout.bind(null, "client");

type Props = {
  client: Client;
  me: { name: string };
  area: MeArea;
  areas: MeArea[];
  reportsCount: number;
  children: ReactNode;
};

/** I dati (azienda, chi è collegato, sezioni visibili) arrivano dal layout, che li legge dal server */
export function PortalShell({ client, me, area, areas, reportsCount, children }: Props) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const ref = client.referent;
  const groups = visibleGroups(area.sections, reportsCount);
  const titles: Record<string, string> = Object.fromEntries(groups.flatMap((g) => g.items.map((i) => [i.href, i.label])));
  const meInitials = me.name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2);
  const section = Object.entries(titles)
    .filter(([href]) => (href === "/portal" ? pathname === "/portal" : pathname.startsWith(href)))
    .map(([, label]) => label)[0];

  return (
    <div className="min-h-full bg-white lg:grid lg:grid-cols-[256px_1fr] print:bg-white">
      {/* Barra laterale bianca con il bordo, come l'app del riferimento: in alto l'azienda cliente */}
      <aside className="hidden flex-col gap-5 border-r border-line px-3 py-4 print:hidden lg:sticky lg:top-0 lg:flex lg:h-screen">
        <Link href="/portal" className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-cream">
          <BrandMark className="h-10 w-10 shrink-0" />
          <span className="min-w-0">
            <span className="block truncate text-[15px] font-semibold leading-tight">{client.name}</span>
            <span className="block truncate text-[12px] text-body">{areas.length > 1 ? client.areaName : client.sector}</span>
          </span>
        </Link>

        <AreaSwitch areas={areas} current={area.id} />

        <nav aria-label="Portale" className="flex-1 overflow-y-auto">
          <NavList groups={groups} />
        </nav>

        {/* Il referente: una persona, non un servizio clienti */}
        <div className="rounded-xl border border-line bg-cream p-3.5">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-ps text-[14px] font-semibold text-ink" aria-hidden="true">
              {ref.short
                .split(" ")
                .map((p) => p[0])
                .join("")}
            </span>
            <span>
              <span className="block text-[14px] font-medium leading-tight">{ref.name}</span>
              <span className="block text-[12px] text-body">Il vostro psicologo referente</span>
            </span>
          </div>
          <a
            href="mailto:info@synapsi-analytics.it"
            className="mt-3 flex min-h-10 items-center justify-center rounded-xl bg-violet text-[13px] font-medium text-white transition-colors hover:bg-violet-dark"
          >
            Scrivi al referente
          </a>
        </div>
      </aside>

      <div className="flex min-w-0 flex-col">
        {/* Pannello di lavoro */}
        <div className="flex min-h-full flex-1 flex-col bg-white print:bg-white print:shadow-none">
          <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-line bg-white px-4 print:hidden sm:px-6 lg:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl ring-1 ring-inset ring-line lg:hidden"
                aria-expanded={open}
                aria-controls="portale-menu"
                aria-label={open ? "Chiudi menu" : "Apri menu"}
                onClick={() => setOpen((v) => !v)}
              >
                <Icon d={open ? "M6 6l12 12M18 6 6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </button>
              <span className="lg:hidden">
                <Logo href="/portal" />
              </span>
              <p className="hidden min-w-0 items-center gap-2 truncate text-[14px] lg:flex">
                <span className="font-mono text-[13px] text-body">{client.short}</span>
                <span className="text-body/40" aria-hidden="true">/</span>
                <span className="font-medium">{section ?? "Portale"}</span>
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet text-[12px] font-semibold text-white" aria-hidden="true">
                  {meInitials}
                </span>
                <span className="hidden text-[13px] leading-tight xl:block">
                  <span className="block font-medium">{me.name}</span>
                  <span className="block text-body">{area.role}</span>
                </span>
              </span>
              <form action={logoutClient} className="hidden sm:block">
                <button type="submit" className="inline-flex h-9 items-center rounded-xl px-3 text-[13px] font-medium ring-1 ring-inset ring-line hover:bg-cream">
                  Esci
                </button>
              </form>
            </div>
          </header>

          {open && (
            <nav id="portale-menu" aria-label="Portale mobile" className="border-b border-line bg-white px-3 py-4 lg:hidden">
              <div className="mb-4">
                <AreaSwitch areas={areas} current={area.id} />
              </div>
              <NavList groups={groups} onNavigate={() => setOpen(false)} />
              <form action={logoutClient}>
                <button type="submit" className="mt-3 flex min-h-9 w-full items-center rounded-lg px-2.5 text-[14px] text-body hover:bg-cream">
                  Esci
                </button>
              </form>
            </nav>
          )}

          <main id="contenuto" className="flex-1 px-4 py-8 sm:px-6 lg:px-10 lg:py-10 print:p-0">
            <div className="mx-auto max-w-[1160px]">{children}</div>
          </main>
        </div>
      </div>
    </div>
  );
}
