import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { siteFontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pagina non trovata · Page not found",
  robots: { index: false },
};

// Indirizzi che non corrispondono a nessuna pagina: non sappiamo la lingua, quindi le mostriamo entrambe
export default function GlobalNotFound() {
  return (
    <html lang="it" className={`site ${siteFontVariables} h-full`}>
      <body className="flex min-h-full flex-col">
        <main className="mx-auto flex w-full max-w-[1240px] flex-1 flex-col justify-center gap-12 px-4 py-24 sm:px-8">
          <Logo />
          <div>
            <p className="inline-flex rounded-pill bg-ip px-3.5 py-1.5 text-[13px] font-medium">Errore 404</p>
            <h1 className="display mt-5 text-[clamp(2.5rem,5vw,4.5rem)]">
              Questa pagina <span className="marker bg-ip">non è nel trascritto.</span>
            </h1>
            <Link href="/" className="mt-8 flex w-fit min-h-11 items-center rounded-pill bg-violet px-6 font-medium text-white hover:bg-violet-dark">
              Torna alla home
            </Link>
          </div>
          <div lang="en" className="rounded-card bg-white p-8">
            <p className="inline-flex rounded-pill bg-ip px-3.5 py-1.5 text-[13px] font-medium">Error 404</p>
            <p className="display mt-5 text-[clamp(1.75rem,3vw,2.5rem)]">
              This page <span className="marker bg-ip">isn&apos;t in the transcript.</span>
            </p>
            <Link href="/en" className="mt-8 flex w-fit min-h-11 items-center rounded-pill bg-violet px-6 font-medium text-white hover:bg-violet-dark">
              Back to the home page
            </Link>
          </div>
        </main>
      </body>
    </html>
  );
}
