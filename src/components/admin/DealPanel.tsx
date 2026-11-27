"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Icon, icons } from "@/components/portal/icons";
import { surface } from "@/components/portal/ui";
import { canOpenAreas, dealStages, type DealStage } from "@/lib/admin";
import { changeDealStage, createDeal, type ConsoleState } from "@/lib/console-actions";
import type { Deal } from "@/lib/console";
import { dealStyle, field, FormMessage } from "./ui";

/** Fase della trattativa e cancello delle aree: «Apri un'area» si sblocca solo a trattativa vinta (lo verifica anche il server) */
export function DealPanel({ companyId, deal, hasAreas }: { companyId: string; deal: Deal | null; hasAreas: boolean }) {
  const saved = deal?.stage ?? "Primo contatto";
  const [stage, setStage] = useState<DealStage>(saved);
  const [state, action, pending] = useActionState<ConsoleState, FormData>(deal ? changeDealStage.bind(null, deal.id) : createDeal.bind(null, companyId), {});
  const changed = !deal || stage !== saved;
  const open = deal ? canOpenAreas(deal.stage) : false;

  return (
    <section className={`${surface} p-5`}>
      <h2 className="text-[15px] font-semibold">{deal ? "Trattativa" : "Nessuna trattativa: aprila"}</h2>
      <form action={action}>
        <fieldset className="mt-4 flex flex-wrap gap-1.5">
          <legend className="sr-only">Fase della trattativa</legend>
          {dealStages.map((s) => (
            <label
              key={s}
              className={`inline-flex min-h-9 cursor-pointer items-center rounded-full px-3.5 text-[13px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet ${
                stage === s ? dealStyle[s] + " ring-2 ring-ink/15" : "bg-cream text-body hover:bg-cream-2"
              }`}
            >
              <input type="radio" name="stage" value={s} checked={stage === s} onChange={() => setStage(s)} className="sr-only" />
              {s}
            </label>
          ))}
        </fieldset>

        {changed && (
          <div className="mt-4 rounded-[24px] bg-cream p-4">
            <div className="grid gap-3 sm:grid-cols-[1fr_180px]">
              <label className="block text-[13px] font-medium">
                Nota sul passaggio
                <input name="note" defaultValue={deal?.note ?? ""} className={field} placeholder="Es. contratto firmato il 18/11" />
              </label>
              {stage === "Vinta" && (
                <label className="block text-[13px] font-medium">
                  Fine contratto
                  <input name="contractEnd" type="date" defaultValue={deal?.contractEnd ?? ""} className={field} />
                </label>
              )}
            </div>
            <button
              type="submit"
              disabled={pending}
              className="mt-3 inline-flex min-h-10 items-center rounded-full bg-violet px-4 text-[14px] font-medium text-white transition-colors hover:bg-violet-dark disabled:opacity-60"
            >
              {pending ? "Salvataggio…" : deal ? `Passa a «${stage}»` : "Apri la trattativa"}
            </button>
          </div>
        )}
        <FormMessage state={state} />
      </form>

      <div className="mt-5 rounded-[24px] bg-cream p-4">
        {open ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[14px]">{hasAreas ? "Cliente attivo: puoi aprire altre aree nel portale." : "Trattativa vinta: apri la prima area nel portale."}</p>
            <Link
              href={`/admin/areas/new?company=${companyId}`}
              className="inline-flex min-h-10 items-center gap-2 rounded-full bg-violet px-4 text-[14px] font-medium text-white transition-colors hover:bg-violet-dark"
            >
              <Icon d={icons.plus} className="h-4 w-4" />
              Apri un&apos;area
            </Link>
          </div>
        ) : (
          <p className="flex items-start gap-2.5 text-[14px] text-body">
            <Icon d={icons.lock} className="mt-0.5 h-4 w-4 shrink-0" />
            {deal?.stage === "Persa" ? "Trattativa persa: nessuna area da aprire." : "Le aree nel portale si aprono quando la trattativa è vinta."}
          </p>
        )}
        {open && hasAreas && <p className="mt-3 text-[13px] text-body">Con aree aperte la trattativa resta vinta: per fermare il servizio si sospendono le aree.</p>}
      </div>
    </section>
  );
}
