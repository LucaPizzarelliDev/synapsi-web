import type { Metadata } from "next";
import { CompanyMark } from "@/components/admin/ui";
import { PageHeader, surface } from "@/components/portal/ui";
import { formatMoment, getActivity, getCompanies } from "@/lib/console";

export const metadata: Metadata = { title: "Registro attività" };

export default async function RegistroPage() {
  const [log, companies] = await Promise.all([getActivity({ limit: 200 }), getCompanies()]);
  const byId = new Map(companies.map((c) => [c.id, c]));
  return (
    <>
      <PageHeader
        eyebrow="Console superadmin"
        title="Registro attività"
        lead="Ogni azione fatta dalla console resta qui, con data e autore: aziende e trattative, aree aperte o sospese, utenti e ruoli."
      />
      {log.length === 0 && <p className={`${surface} px-5 py-4 text-[14px] text-body`}>Nessuna attività registrata.</p>}
      <ol className={`divide-y divide-line ${surface}`}>
        {log.map((e) => {
          const c = e.companyId ? byId.get(e.companyId) : undefined;
          return (
            <li key={e.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4 text-[14px]">
              <span className="w-32 shrink-0 text-[13px] text-body">{formatMoment(e.date)}</span>
              {c && <CompanyMark short={c.short} />}
              <span className="min-w-0 flex-1">{e.text}</span>
              <span className="rounded-full bg-cream px-2.5 py-0.5 text-[12px] text-body">{e.who}</span>
            </li>
          );
        })}
      </ol>
    </>
  );
}
