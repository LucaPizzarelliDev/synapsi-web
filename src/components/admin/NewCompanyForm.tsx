"use client";

import Link from "next/link";
import { useActionState, useState } from "react";
import { Icon, icons } from "@/components/portal/icons";
import { surface } from "@/components/portal/ui";
import { dealStages, productBg, products, type DealStage, type Product } from "@/lib/admin";
import { createCompany, type ConsoleState } from "@/lib/console-actions";
import { dealStyle, field, FormMessage } from "./ui";

// Una nuova azienda non può nascere già «persa»: si parte da una delle fasi aperte o da una trattativa già chiusa
const startStages = dealStages.filter((s) => s !== "Persa");

export function NewCompanyForm() {
  const [stage, setStage] = useState<DealStage>("Primo contatto");
  const [interest, setInterest] = useState<Product[]>([]);
  const [state, action, pending] = useActionState<ConsoleState, FormData>(createCompany, {});
  const toggle = (p: Product) => setInterest((v) => (v.includes(p) ? v.filter((x) => x !== p) : [...v, p]));

  return (
    <form action={action} className="flex max-w-3xl flex-col gap-4">
      <fieldset className={`${surface} p-5 sm:p-6`}>
        <legend className="float-left w-full pb-4 text-[15px] font-semibold">Azienda</legend>
        <div className="clear-both" />
        <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
          <label className="block text-[14px] font-medium">
            Ragione sociale
            <input name="name" required className={field} placeholder="Es. Rossi Impianti S.r.l." />
          </label>
          <label className="block text-[14px] font-medium">
            Sigla
            <input name="short" required minLength={2} maxLength={8} className={`${field} uppercase`} placeholder="RIS" aria-describedby="sigla-nota" />
          </label>
        </div>
        <label className="mt-4 block text-[14px] font-medium">
          Settore e dimensione
          <input name="sector" required className={field} placeholder="Es. Impiantistica · 120 dipendenti" />
        </label>
        <p id="sigla-nota" className="mt-3 text-[13px] text-body">La sigla, in minuscolo, diventa l&apos;indirizzo dell&apos;azienda nella console (es. /admin/companies/ris) e non si ripete.</p>
      </fieldset>

      <fieldset className={`${surface} p-5 sm:p-6`}>
        <legend className="float-left w-full pb-4 text-[15px] font-semibold">Contatto in azienda</legend>
        <div className="clear-both" />
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block text-[14px] font-medium">
            Nome e cognome
            <input name="contactName" required className={field} autoComplete="off" />
          </label>
          <label className="block text-[14px] font-medium">
            Ruolo
            <input name="contactRole" required className={field} placeholder="Es. Direttrice HR" />
          </label>
          <label className="block text-[14px] font-medium sm:col-span-2">
            Email
            <input name="contactEmail" required type="email" className={field} autoComplete="off" />
          </label>
        </div>
        <p className="mt-3 text-[13px] text-body">È il contatto commerciale, non un utente del portale: gli utenti si creano dentro ogni area.</p>
      </fieldset>

      <fieldset className={`${surface} p-5 sm:p-6`}>
        <legend className="float-left w-full pb-4 text-[15px] font-semibold">Trattativa</legend>
        <div className="clear-both" />
        <p className="text-[14px] font-medium">Fase</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {startStages.map((s) => (
            <label key={s} className={`inline-flex min-h-9 cursor-pointer items-center rounded-full px-3.5 text-[13px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet ${stage === s ? dealStyle[s] + " ring-2 ring-ink/15" : "bg-cream text-body hover:bg-cream-2"}`}>
              <input type="radio" name="stage" value={s} checked={stage === s} onChange={() => setStage(s)} className="sr-only" />
              {s}
            </label>
          ))}
        </div>
        <p className="mt-5 text-[14px] font-medium">Prodotti di interesse</p>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {products.map((p) => {
            const on = interest.includes(p);
            return (
              <label key={p} className={`inline-flex min-h-9 cursor-pointer items-center gap-2 rounded-full px-3.5 text-[13px] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet ${on ? productBg[p] : "bg-cream text-body hover:bg-cream-2"}`}>
                <input type="checkbox" name="interest" value={p} checked={on} onChange={() => toggle(p)} className="sr-only" />
                {on && <Icon d={icons.check} className="h-3.5 w-3.5" />}
                {p}
              </label>
            );
          })}
        </div>
        <label className="mt-5 block text-[14px] font-medium">
          Note
          <textarea name="note" rows={3} className={`${field} rounded-[20px]!`} placeholder="Cosa chiedono, prossimo passo, scadenze" />
        </label>
      </fieldset>

      <FormMessage state={state} />
      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex min-h-11 items-center gap-2 rounded-full bg-violet px-5 text-[15px] font-medium text-white transition-colors hover:bg-violet-dark disabled:opacity-60"
        >
          <Icon d={icons.plus} className="h-4 w-4" />
          {pending ? "Creazione…" : "Crea azienda"}
        </button>
        <Link href="/admin/companies" className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] text-body hover:bg-white">
          Annulla
        </Link>
      </div>
    </form>
  );
}
