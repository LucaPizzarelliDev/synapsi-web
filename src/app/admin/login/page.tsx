import type { Metadata } from "next";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { LoginForm } from "@/components/portal/LoginForm";
import { DotGrid } from "@/components/ui";

export const metadata: Metadata = { title: "Accesso alla console" };

// Solo per lo staff Synapsi: gli account si creano dal database, non c'è registrazione
export default function ConsoleLoginPage({ searchParams }: PageProps<"/admin/login">) {
  return (
    <main id="contenuto" className="relative isolate flex min-h-screen flex-col bg-night px-6 py-8 text-white sm:px-12">
      <DotGrid className="text-white/[0.05]" />
      <div className="flex items-center gap-3">
        <Logo href="/" light />
        <span className="rounded-full bg-ip px-2 py-1 font-mono text-[11px] font-medium text-ink">Console</span>
      </div>
      <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-12">
        <h1 className="display text-[56px]">Accedi</h1>
        <p className="mb-8 mt-2 text-[15px] leading-relaxed text-white/70">Aziende, trattative, aree del portale e utenti. Ogni modifica resta nel registro con il vostro nome.</p>
        <Suspense fallback={<LoginForm kind="staff" dark />}>
          <LoginWithNotice searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function LoginWithNotice({ searchParams }: Pick<PageProps<"/admin/login">, "searchParams">) {
  const { next, expired } = await searchParams;
  return (
    <>
      {expired && <p className="mb-6 rounded-xl bg-white/[0.08] px-4 py-3 text-[14px]">La sessione è scaduta. Accedete di nuovo.</p>}
      <LoginForm kind="staff" next={typeof next === "string" ? next : undefined} dark />
    </>
  );
}
