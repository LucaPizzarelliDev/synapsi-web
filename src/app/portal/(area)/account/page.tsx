import type { Metadata } from "next";
import { ChangePasswordForm } from "@/components/portal/ChangePasswordForm";
import { Card, Initials, PageHeader } from "@/components/portal/ui";
import { formatLastAccess } from "@/lib/portal";
import { getPortal } from "@/lib/portal-area";
import { getAccount } from "@/lib/portal-data";

export const metadata: Metadata = { title: "Account e privacy" };

// Quello che è vero oggi dell'accesso: tenerlo allineato al server (durata del token, validità degli inviti, ruoli)
const security = [
  "Ogni persona entra con la propria email e una password personale, scelta dal link d'invito",
  "La sessione scade dopo 8 ore; il link d'invito vale 7 giorni e si usa una volta sola",
  "Ogni ruolo vede solo le sezioni e i report che gli spettano: i report sulle persone sono riservati ai ruoli autorizzati",
];

export default async function AccountPage() {
  const [{ me }, { client, users, roles }] = await Promise.all([getPortal(), getAccount()]);
  return (
    <>
      <PageHeader eyebrow={client.name} title="Account e privacy" lead="Chi può accedere al portale, con quali permessi, e come trattiamo i dati raccolti nei colloqui." />

      <div className="grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card title="Utenti con accesso" action={<span className="text-[13px] text-body">Gestiti dall’amministratore</span>} flush>
          <ul className="divide-y divide-line">
            {users.map((u) => (
              <li key={u.userId} className="flex flex-wrap items-center gap-3 px-5 py-3.5">
                <Initials name={u.name} />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] font-medium">{u.name}</p>
                  <p className="truncate text-[13px] text-body">{u.email}</p>
                </div>
                <span className="rounded-md bg-lavender px-2 py-0.5 text-[12px] font-semibold text-violet-dark">{u.role}</span>
                <span className="w-28 text-right text-[12px] text-body">{u.active ? formatLastAccess(u.lastAccess) : "Invito non accettato"}</span>
              </li>
            ))}
          </ul>
        </Card>

        <div className="flex flex-col gap-6">
          <Card title="Contratto">
            <dl className="grid grid-cols-[110px_1fr] gap-y-2 text-[14px]">
              <dt className="text-body">Servizi</dt>
              <dd>{client.contract}</dd>
              <dt className="text-body">Settore</dt>
              <dd>{client.sector}</dd>
              <dt className="text-body">Referente</dt>
              <dd>{client.referent.name}</dd>
            </dl>
          </Card>
          <Card title="Sicurezza">
            <ul className="flex flex-col gap-2 text-[14px]">
              {security.map((t) => (
                <li key={t} className="flex gap-2.5">
                  <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-violet" aria-hidden="true" />
                  {t}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.5fr_1fr]">
        <Card title="Ruoli">
          <dl className="grid gap-2.5 sm:grid-cols-2">
            {roles.map((r) => (
              <div key={r.name} className="rounded-lg bg-cream-2 px-3.5 py-3">
                <dt className="text-[14px] font-medium">{r.name}</dt>
                <dd className="mt-1 text-[13px] leading-relaxed text-body">{r.note}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <Card title="Cambia password">
          <ChangePasswordForm email={me.email} />
        </Card>
      </div>

      <Card title="Trattamento dei dati" className="mt-6">
        <div className="grid gap-3 text-[14px] leading-relaxed sm:grid-cols-3">
          <div className="rounded-xl bg-cream-2 p-4">
            <p className="font-medium">Dove</p>
            <p className="mt-1 text-body">Registrazioni, trascrizioni e report sono conservati su server nell’Unione Europea.</p>
          </div>
          <div className="rounded-xl bg-cream-2 p-4">
            <p className="font-medium">Per quanto</p>
            <p className="mt-1 text-body">Le registrazioni audio vengono cancellate dopo la trascrizione validata; i report restano disponibili per la durata del contratto.</p>
          </div>
          <div className="rounded-xl bg-cream-2 p-4">
            <p className="font-medium">Chi decide</p>
            <p className="mt-1 text-body">L’intelligenza artificiale supporta trascrizione e codifica. Ogni conclusione è rivista e firmata da uno psicologo.</p>
          </div>
        </div>
      </Card>
    </>
  );
}
