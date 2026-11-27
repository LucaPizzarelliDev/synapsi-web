import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Logo } from "@/components/Logo";
import { ActivateForm } from "@/components/portal/ActivateForm";
import { ApiError, query, request } from "@/lib/api";

export const metadata: Metadata = { title: "Attivazione dell'accesso", robots: { index: false, follow: false } };

// Si arriva qui dal link d'invito che lo staff Synapsi manda quando aggiunge una persona a un'area
export default function ActivatePage({ searchParams }: PageProps<"/portal/activate">) {
  return (
    <main id="contenuto" className="flex min-h-screen flex-col bg-white px-6 py-8 sm:px-12">
      <Logo />
      <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-12">
        <p className="text-[12px] font-medium uppercase text-body">Portale clienti</p>
        <h1 className="display mt-2 text-[48px]">Primo accesso</h1>
        <Suspense fallback={<p className="mt-4 text-[15px] text-body">Verifica dell’invito…</p>}>
          <Invite searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function Invite({ searchParams }: Pick<PageProps<"/portal/activate">, "searchParams">) {
  const { token } = await searchParams;
  const invite = typeof token === "string" && token ? await findInvite(token) : null;

  if (!invite || typeof token !== "string") {
    return (
      <>
        <p className="mt-4 text-[15px] leading-relaxed text-body">
          Questo invito non è valido: è scaduto (dura 7 giorni), è già stato usato oppure il link è incompleto. Chiedete un nuovo invito al vostro amministratore.
        </p>
        <Link href="/portal/login" className="mt-8 inline-flex h-12 items-center justify-center rounded-xl text-[15px] font-medium ring-1 ring-inset ring-line hover:bg-cream">
          Vai al login
        </Link>
      </>
    );
  }
  return (
    <>
      <p className="mb-8 mt-4 text-[15px] leading-relaxed text-body">
        {invite.name}, scegliete la password per entrare con <strong className="font-medium text-ink">{invite.email}</strong>.
      </p>
      <ActivateForm token={token} email={invite.email} />
    </>
  );
}

async function findInvite(token: string) {
  try {
    return await request<{ name: string; email: string }>(`/auth/v0/invite${query({ token })}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) return null;
    throw e;
  }
}
