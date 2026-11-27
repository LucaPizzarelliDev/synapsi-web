"use client";

import Link from "next/link";
import { useActionState, useState, type ReactNode } from "react";
import { Icon, icons } from "@/components/portal/icons";
import { surface } from "@/components/portal/ui";
import { field, FormMessage } from "./ui";
import { BrandMark } from "@/components/ui";
import { productBg, products, type Product } from "@/lib/admin";
import { createArea, type ConsoleState } from "@/lib/console-actions";
import type { Company, Psychologist } from "@/lib/console";

function Step({ n, title, children }: { n: number; title: string; children: ReactNode }) {
  return (
    <fieldset className={`${surface} p-5 sm:p-6`}>
      <legend className="float-left mb-4 flex w-full items-center gap-3 text-[15px] font-semibold">
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-night text-[13px] text-white">{n}</span>
        {title}
      </legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

/** `clients` sono già filtrate dalla pagina: solo aziende con la trattativa vinta */
export function NewAreaForm({ clients, psychologists, preset }: { clients: Company[]; psychologists: Psychologist[]; preset?: string }) {
  const presetClient = clients.find((c) => c.id === preset);
  const [clientId, setClientId] = useState(presetClient?.id ?? clients[0]?.id ?? "");
  const [name, setName] = useState("");
  const [chosen, setChosen] = useState<Product[]>(presetClient?.deal?.interest ?? ["Viseria"]);
  const [referentId, setReferentId] = useState(psychologists[0]?.id ?? "");
  const [state, action, pending] = useActionState<ConsoleState, FormData>(createArea, {});

  const clientName = clients.find((c) => c.id === clientId)?.name ?? "";
  const referent = psychologists.find((p) => p.id === referentId);
  const toggle = (p: Product) => setChosen((v) => (v.includes(p) ? v.filter((x) => x !== p) : [...v, p]));

  if (clients.length === 0) {
    return (
      <div className={`${surface} p-6 text-[15px] leading-relaxed text-body`}>
        Nessuna azienda ha la trattativa vinta: le aree si aprono solo per i clienti.{" "}
        <Link href="/admin/companies" className="font-medium text-violet underline underline-offset-4">
          Vai alle aziende
        </Link>
      </div>
    );
  }

  return (
    <form action={action} className="grid items-start gap-6 xl:grid-cols-[1.4fr_1fr]">
      <div className="flex flex-col gap-4">
        <Step n={1} title="Azienda">
          <label className="block text-[14px] font-medium">
            Azienda
            <select name="companyId" value={clientId} onChange={(e) => setClientId(e.target.value)} className={field}>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <span className="mt-1.5 block text-[13px] font-normal text-body">Solo aziende con la trattativa vinta.</span>
          </label>
          <label className="mt-4 block text-[14px] font-medium">
            Nome dell&apos;area
            <input name="name" required value={name} onChange={(e) => setName(e.target.value)} className={field} placeholder="Es. Stabilimento di Brescia" />
            <span className="mt-1.5 block text-[13px] font-normal text-body">Serve se il cliente ha più sedi, società o reti. Altrimenti usa il nome dell&apos;azienda.</span>
          </label>
        </Step>

        <Step n={2} title="Prodotti attivi">
          <div className="grid gap-2 sm:grid-cols-2">
            {products.map((p) => {
              const on = chosen.includes(p);
              return (
                <label key={p} className={`flex cursor-pointer items-center gap-3 rounded-[24px] p-3.5 text-[14px] font-medium transition-colors ${on ? productBg[p] : "bg-cream hover:bg-cream-2"}`}>
                  <input type="checkbox" name="products" value={p} checked={on} onChange={() => toggle(p)} className="h-4 w-4 accent-violet" />
                  {p}
                </label>
              );
            })}
          </div>
          {chosen.length === 0 && <p className="mt-3 text-[13px] text-body">Scegli almeno un prodotto.</p>}
        </Step>

        <Step n={3} title="Psicologo referente">
          <div className="grid gap-2 sm:grid-cols-2">
            {psychologists.map((p) => (
              <label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-[24px] p-3.5 text-[14px] transition-colors ${referentId === p.id ? "bg-lavender font-medium text-violet-dark" : "bg-cream hover:bg-cream-2"}`}>
                <input type="radio" name="referentId" value={p.id} checked={referentId === p.id} onChange={() => setReferentId(p.id)} className="h-4 w-4 accent-violet" />
                {p.name}
              </label>
            ))}
          </div>
        </Step>


        <p className="text-[13px] text-body">L&apos;area nasce «In configurazione»: i clienti potranno entrare quando, aggiunti gli utenti, la renderai attiva.</p>
        <FormMessage state={state} />
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={chosen.length === 0 || pending}
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-violet px-5 text-[15px] font-medium text-white transition-colors hover:bg-violet-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Icon d={icons.plus} className="h-4 w-4" />
            {pending ? "Creazione…" : "Crea area"}
          </button>
          <Link href="/admin/areas" className="inline-flex min-h-11 items-center rounded-full px-4 text-[15px] text-body hover:bg-white">
            Annulla
          </Link>
        </div>
      </div>

      {/* Anteprima: come il cliente vedrà la sua area nel portale */}
      <aside className="xl:sticky xl:top-20">
        <p className="pb-3 text-[13px] font-medium text-body">Cosa vedrà il cliente</p>
        <div className="overflow-hidden rounded-[24px] bg-cream-2/70 shadow-[0_0_0_1px_rgba(28,26,24,0.06)]">
          <div className="flex items-center gap-2 px-4 py-3">
            <BrandMark className="h-5 w-5" />
            <span className="logotype text-[15px]">synapsi</span>
            <span className="ml-auto rounded-full bg-white px-2 py-0.5 text-[11px] text-body">Portale</span>
          </div>
          <div className="mx-3 mb-3 rounded-[24px] bg-white p-3 shadow-[0_1px_2px_rgba(28,26,24,0.06)]">
            <p className="truncate text-[14px] font-medium">{clientName}</p>
            <p className="truncate text-[12px] text-body">{name || "Nome dell'area"}</p>
          </div>
          <ul className="flex flex-col gap-0.5 px-3 pb-3 text-[13px]">
            <li className="rounded-full bg-white px-3 py-2 font-medium">Panoramica</li>
            {chosen.map((p) => (
              <li key={p} className="flex items-center gap-2 px-3 py-2 text-body">
                <span className={`h-2 w-2 rounded-full ${productBg[p]}`} aria-hidden="true" />
                {p}
              </li>
            ))}
            <li className="px-3 py-2 text-body">Report e documenti</li>
          </ul>
          <div className="border-t border-line/70 bg-white/60 px-4 py-3 text-[12px] text-body">
            Referente: <span className="font-medium text-ink">{referent?.name}</span>
          </div>
        </div>
      </aside>
    </form>
  );
}
