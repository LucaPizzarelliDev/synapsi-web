import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/portal/LoginForm";

export const metadata: Metadata = { title: "Accesso al portale clienti", robots: { index: false, follow: false } };

export default function AccessoPage({ searchParams }: PageProps<"/portal/login">) {
  return (
    <main id="contenuto" className="grid min-h-screen bg-white lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col px-6 py-8 sm:px-12 lg:py-4">
        <Logo />
        <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-12">
          <p className="text-[12px] font-medium uppercase text-body">Portale clienti</p>
          <h1 className="display mt-2 text-[64px]">Accedi</h1>
          <p className="mb-8 mt-2 text-[15px] leading-relaxed text-body">Report, mappe e stato dei lavori della vostra azienda, in un unico posto.</p>
          <Suspense fallback={<LoginForm kind="client" />}>
            <LoginWithNotice searchParams={searchParams} />
          </Suspense>
        </div>
        <p className="text-[13px] text-body">
          Non avete un accesso o avete dimenticato la password? Chiedete un invito al vostro amministratore, oppure{" "}
          <Link href="/contact" className="font-medium text-violet underline underline-offset-4 hover:text-violet-dark">contattateci</Link>
        </p>
      </div>
      {/* Lato destro: il fondo lavanda dell'apertura del sito, con la scheda di un assessment */}
      <div className="hidden flex-col justify-between border-l border-line bg-linear-to-b from-lavender to-white p-12 lg:flex">
        <p className="text-[12px] font-medium uppercase text-body">Synapsi Analytics</p>
        <div>
          <p className="display max-w-md text-balance text-[clamp(2.5rem,4vw,3.5rem)]">Ogni conclusione rimanda a un fatto. Ogni report porta una firma.</p>
          {/* Anteprima del portale: come appare un assessment seguito da qui */}
          <div aria-hidden="true" className="relative mt-10 max-w-md">
            <div className="rounded-2xl border border-line bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(31,22,64,0.35)]">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-ob text-[13px] font-semibold">MB</span>
                <span className="flex-1">
                  <span className="block text-[14px] font-medium">Marco Bellini</span>
                  <span className="block text-[12px] text-body">Capo reparto · Produzione</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-md bg-lavender px-2 py-0.5 text-[12px] font-medium text-violet-dark">
                  <span className="h-1.5 w-1.5 rounded-full bg-violet" />
                  Consegnato
                </span>
              </div>
              <div className="mt-4 flex gap-1">
                {[0, 1, 2, 3, 4].map((i) => (
                  <span key={i} className="h-1.5 flex-1 rounded-full bg-violet" />
                ))}
              </div>
              <p className="mt-4 rounded-lg bg-cream-2 px-3.5 py-2.5 text-[13px] font-medium leading-snug">Funziona nel ruolo, se il carico viene redistribuito.</p>
            </div>
            <div className="absolute -bottom-5 -right-4 flex items-center gap-2 rounded-xl bg-violet px-3.5 py-2 text-[13px] font-medium text-white shadow-[0_12px_30px_-12px_rgba(31,22,64,0.5)]">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="m3.5 8.5 3 3 6-7" />
              </svg>
              Firmato dallo psicologo
            </div>
          </div>
          <ul className="mt-12 flex max-w-md flex-col gap-2.5 text-[14px]">
            {["Stato di ogni assessment, dal colloquio alla consegna", "Scouting Card e check-up organizzativi da scaricare", "Dati conservati in UE, accessi registrati"].map((li) => (
              <li key={li} className="flex gap-2.5">
                <span className="mt-px flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ink text-white" aria-hidden="true">
                  <svg viewBox="0 0 16 16" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <path d="m3.5 8.5 3 3 6-7" />
                  </svg>
                </span>
                {li}
              </li>
            ))}
          </ul>
        </div>
        <p className="text-[13px] text-body">Via Cesare Guerini 22, Brescia</p>
      </div>
    </main>
  );
}

/** Il messaggio sopra il modulo dipende da come si è arrivati qui (sessione scaduta, account appena attivato) */
async function LoginWithNotice({ searchParams }: Pick<PageProps<"/portal/login">, "searchParams">) {
  const { next, expired, activated } = await searchParams;
  const notice = activated ? "Account attivato: entrate con la password appena scelta." : expired ? "La sessione è scaduta. Accedete di nuovo." : null;
  return (
    <>
      {notice && <p className="mb-6 rounded-xl border border-line bg-cream-2 px-4 py-3 text-[14px]">{notice}</p>}
      <LoginForm kind="client" next={typeof next === "string" ? next : undefined} />
    </>
  );
}
