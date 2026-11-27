import Link from "next/link";
import { AreaStatusBadge, CompanyMark, DealBadge, ProductChips } from "@/components/admin/ui";
import { icons } from "@/components/portal/icons";
import { ActionLink, Card, CardLink, PageHeader, Stat } from "@/components/portal/ui";
import { dealStages, type DealStage } from "@/lib/admin";
import { formatDay, getActivity, getAreas, getCompanies } from "@/lib/console";

// Ogni fase della trattativa ha il suo colore pieno, come le tessere del sito
const stageTile: Record<DealStage, string> = {
  "Primo contatto": "bg-cream-2",
  "Proposta inviata": "bg-ps",
  Trattativa: "bg-ob",
  Vinta: "bg-ac",
  Persa: "bg-ip",
};

export default async function ConsolePage() {
  const [companies, areas, log] = await Promise.all([getCompanies(), getAreas(), getActivity({ limit: 5 })]);
  const short = new Map(companies.map((c) => [c.id, c.short]));
  const open = companies.filter((c) => c.deal && c.deal.stage !== "Vinta" && c.deal.stage !== "Persa");
  const won = companies.filter((c) => c.deal?.stage === "Vinta");
  const setup = areas.filter((a) => a.status === "In configurazione");
  const users = areas.reduce((n, a) => n + a.usersCount, 0);
  // Vinte senza aree: il prossimo passo è aprirne una
  const toOpen = won.filter((c) => c.areasCount === 0);

  return (
    <>
      <PageHeader
        eyebrow="Console superadmin"
        title="Panoramica"
        lead="Le trattative aperte, le aziende diventate clienti e le aree del portale da completare."
        actions={
          <ActionLink href="/admin/companies/new" variant="solid">
            Nuova azienda
          </ActionLink>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat tone="bg-ob" icon={icons.clock} label="Trattative aperte" value={open.length} note={`${companies.length} aziende in tutto`} />
        <Stat tone="bg-ac" icon={icons.check} label="Clienti" value={won.length} note="Trattative vinte" />
        <Stat tone="bg-ps" icon={icons.layers} label="Aree nel portale" value={areas.length} note={`${setup.length} da completare`} />
        <Stat tone="bg-sand" icon={icons.people} label="Utenti" value={users} note="Somma degli utenti di ogni area" />
      </div>

      <Card title="Trattative" action={<CardLink href="/admin/companies">Tutte le aziende</CardLink>} className="mt-6">
        <ol className="grid gap-2 sm:grid-cols-5">
          {dealStages.map((s) => {
            const n = companies.filter((c) => c.deal?.stage === s).length;
            return (
              <li key={s} className={`flex min-h-[120px] flex-col justify-between rounded-xl p-4 ${stageTile[s]}`}>
                <span className="text-[12px] font-semibold text-ink/70">{s}</span>
                <span className="display mt-4 text-[44px] leading-none tabular-nums">{n}</span>
              </li>
            );
          })}
        </ol>
      </Card>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <Card title="Aree da completare" action={<CardLink href="/admin/areas">Tutte le aree</CardLink>} flush>
          {setup.length === 0 && <p className="px-5 pb-4 pt-1 text-[14px] text-body">Nessuna area da completare.</p>}
          <ul className="divide-y divide-line">
            {setup.map((a) => (
              <li key={a.id}>
                <Link href={`/admin/areas/${a.id}`} className="flex flex-wrap items-center gap-3 px-5 py-4 transition-colors hover:bg-cream">
                  <CompanyMark short={short.get(a.companyId) ?? ""} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium">{a.name}</span>
                    <span className="block truncate text-[13px] text-body">
                      {a.companyName} · {a.usersCount ? `${a.usersCount} ${a.usersCount === 1 ? "utente" : "utenti"}` : "nessun utente"}
                    </span>
                  </span>
                  <ProductChips products={a.products} />
                  <AreaStatusBadge status={a.status} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="border-t border-line px-5 py-3.5 text-[13px] text-body">I clienti entrano solo quando l&apos;area è attiva: si attiva dalla sua scheda, dopo aver aggiunto gli utenti.</p>
        </Card>

        <Card title="Trattative in corso" flush>
          {open.length === 0 && <p className="px-5 pb-4 pt-1 text-[14px] text-body">Nessuna trattativa in corso.</p>}
          <ul className="divide-y divide-line">
            {open.map((c) => (
              <li key={c.id}>
                <Link href={`/admin/companies/${c.id}`} className="flex flex-wrap items-center gap-3 px-5 py-4 transition-colors hover:bg-cream">
                  <CompanyMark short={c.short} />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[14px] font-medium">{c.name}</span>
                    <span className="block truncate text-[13px] text-body">{c.deal?.note ?? c.sector}</span>
                  </span>
                  {c.deal && <DealBadge stage={c.deal.stage} />}
                </Link>
              </li>
            ))}
          </ul>
          {toOpen.length > 0 && <p className="border-t border-line px-5 py-3.5 text-[13px] text-body">{toOpen.length} clienti senza aree: aprile dalla loro scheda.</p>}
        </Card>
      </div>

      <Card title="Ultime attività" action={<CardLink href="/admin/activity">Registro completo</CardLink>} className="mt-6" flush>
        <ul className="divide-y divide-line">
          {log.map((e) => (
            <li key={e.id} className="flex flex-wrap items-baseline gap-x-4 gap-y-1 px-5 py-3.5 text-[14px]">
              <span className="w-24 shrink-0 text-[13px] text-body">{formatDay(e.date, { year: false })}</span>
              <span className="min-w-0 flex-1">{e.text}</span>
              <span className="text-[13px] text-body">{e.who}</span>
            </li>
          ))}
        </ul>
      </Card>
    </>
  );
}
