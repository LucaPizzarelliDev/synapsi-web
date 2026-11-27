"use client";

import { useActionState } from "react";
import { updateCompany, type ConsoleState } from "@/lib/console-actions";
import type { CompanyDetail } from "@/lib/console";
import { field, FormMessage } from "./ui";

/** Dati anagrafici e contatto: chiusi di default, si aprono solo per correggerli */
export function CompanyEditForm({ company }: { company: CompanyDetail }) {
  const [state, action, pending] = useActionState<ConsoleState, FormData>(updateCompany.bind(null, company.id), {});
  return (
    <details className="group mt-4 rounded-[24px] bg-cream">
      <summary className="flex min-h-10 cursor-pointer list-none items-center px-4 text-[14px] font-medium [&::-webkit-details-marker]:hidden">
        Modifica dati e contatto
      </summary>
      <form action={action} className="grid gap-3 px-4 pb-4 sm:grid-cols-2">
        <label className="block text-[13px] font-medium sm:col-span-2">
          Ragione sociale
          <input name="name" required defaultValue={company.name} className={field} />
        </label>
        <label className="block text-[13px] font-medium">
          Sigla
          <input name="short" required minLength={2} maxLength={8} defaultValue={company.short} className={field} />
        </label>
        <label className="block text-[13px] font-medium">
          Settore e dimensione
          <input name="sector" required defaultValue={company.sector} className={field} />
        </label>
        <label className="block text-[13px] font-medium">
          Contatto
          <input name="contactName" required defaultValue={company.contact.name} className={field} autoComplete="off" />
        </label>
        <label className="block text-[13px] font-medium">
          Ruolo
          <input name="contactRole" required defaultValue={company.contact.role} className={field} />
        </label>
        <label className="block text-[13px] font-medium sm:col-span-2">
          Email
          <input name="contactEmail" type="email" required defaultValue={company.contact.email} className={field} autoComplete="off" />
        </label>
        <div className="sm:col-span-2">
          <button type="submit" disabled={pending} className="inline-flex min-h-10 items-center rounded-full bg-violet px-4 text-[14px] font-medium text-white hover:bg-violet-dark disabled:opacity-60">
            {pending ? "Salvataggio…" : "Salva"}
          </button>
          <FormMessage state={state} />
        </div>
      </form>
    </details>
  );
}
