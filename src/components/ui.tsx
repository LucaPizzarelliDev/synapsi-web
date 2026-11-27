import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { captions, photos, photoUrl, type PhotoKey } from "@/content/photos";
import { shared } from "@/content/shared";
import { localize, type Locale } from "@/lib/i18n";
import { codeBg, type Code } from "@/lib/site";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1240px] px-4 sm:px-8 lg:px-[72px] ${className}`}>{children}</div>;
}

/** Etichetta di sezione: un filetto corto e il nome, come l'intestazione di un capitolo */
export function Section({ children, dark = false }: { n?: string; children: ReactNode; dark?: boolean; code?: Code }) {
  return (
    <p className={`flex items-center gap-3 text-[13px] font-medium tracking-[0.01em] ${dark ? "text-orange" : "text-violet"}`}>
      <span className="rule-draw h-px w-8 bg-current" aria-hidden="true" />
      {children}
    </p>
  );
}

export function Display({
  as: Tag = "h2",
  children,
  className = "",
}: {
  as?: "h1" | "h2" | "p";
  children: ReactNode;
  className?: string;
}) {
  return <Tag className={`display text-balance ${className}`}>{children}</Tag>;
}

/** Etichetta e titolo di sezione insieme, la forma più comune */
export function Heading({
  label,
  children,
  className = "",
}: {
  label?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`reveal ${className}`}>
      {label && <Section>{label}</Section>}
      <Display className={`text-[clamp(36px,4.6vw,60px)] ${label ? "mt-6" : ""}`}>
        {children}
      </Display>
    </div>
  );
}

/** Evidenziatore con il colore di uno dei quattro codici */
export function Mark({ code = "OB", children }: { code?: Code; children: ReactNode }) {
  return <span className={`marker text-ink ${codeBg[code]}`}>{children}</span>;
}

const hl: Record<Code, string> = {
  OB: "[--hl:var(--color-ob)]",
  PS: "[--hl:var(--color-ps)]",
  AC: "[--hl:var(--color-ac)]",
  IP: "[--hl:var(--color-ip)]",
};

/**
 * Affermazione annotata come in un trascritto: sottolineata col colore del suo codice di evidenza.
 * Sul sito il codice resta nel nome accessibile, non in vista: la sigla dava un'aria tecnica.
 */
export function Evidence({ code, name, dark = false, children }: { code: Code; name: string; dark?: boolean; children: ReactNode }) {
  return (
    <span title={name} className={`underlight ${dark ? "[--hl:rgba(255,255,255,0.16)]" : hl[code]}`}>
      {children}
    </span>
  );
}

export function CodeTag({ code, className = "" }: { code: Code; className?: string }) {
  return <span className={`inline-block rounded-pill px-2 py-0.5 font-mono text-[12px] font-medium leading-none ${codeBg[code]} ${className}`}>{code}</span>;
}

const pill = {
  ink: "bg-night text-white hover:bg-violet",
  solid: "bg-violet text-white hover:bg-violet-dark",
  outline: "bg-transparent text-ink ring-1 ring-inset ring-ink/25 hover:ring-ink",
  paper: "bg-white text-ink hover:bg-cream",
  soft: "bg-lavender text-ink hover:bg-ps",
  ob: "bg-orange text-night hover:bg-orange-dark",
  ghost: "bg-transparent text-white ring-1 ring-inset ring-white/35 hover:ring-white",
};

/** Bottone del sito: rettangolo pieno prugna, ottone sui fondi scuri, oppure solo filetto */
export function Button({
  href,
  children,
  variant = "solid",
  className = "",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof pill;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2.5 rounded-pill px-6 text-[14px] font-medium tracking-[0.01em] transition-[color,background-color,box-shadow] ${pill[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}

/**
 * Il marchio: una S fatta di due archi che non si toccano, come i due lati di una sinapsi
 * (chi parla e chi ascolta). Il quadratino arancione è il codice in apice che il metodo mette
 * accanto a ogni affermazione.
 */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="12" className="brand-mark-ground fill-violet" />
      <g fill="none" className="stroke-white" strokeWidth="3.6" strokeLinecap="round">
        <path d="M25.08 10.24A6.2 6.2 0 1 0 17.09 19.27" />
        <path d="M22.91 20.73A6.2 6.2 0 1 1 14.92 29.76" />
      </g>
      <rect x="28.5" y="5.5" width="6" height="6" rx="3" className="brand-mark-dot fill-orange" />
    </svg>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}

export function Check({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <path d="m3.5 8.5 3 3 6-7" />
    </svg>
  );
}

/** Linee morbide a mano libera, per i fondi scuri. Il genitore deve essere `relative isolate` */
export function DotGrid({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid slice" className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M-40 420c160-60 260 120 400 40s40-260 200-260 160 240 320 220 140-200 360-160" />
      <path d="M760 640c-40-120 40-200 140-180s120 140 40 160-160-80-100-200 220-120 400-60" />
    </svg>
  );
}

/** Contenitore illustrativo: riquadro bianco arrotondato con barra del titolo e didascalia */
export function DocFrame({
  title,
  meta,
  caption,
  children,
  className = "",
}: {
  title: string;
  meta?: string;
  caption?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <figure className={`m-0 flex h-full flex-col overflow-hidden rounded-card border border-line bg-white text-ink ${className}`}>
      <div className="flex justify-between gap-3 border-b border-line px-5 py-3.5 text-[13px] font-medium text-body">
        <span>{title}</span>
        {meta && <span>{meta}</span>}
      </div>
      {children}
      {caption && <figcaption className="mt-auto border-t border-line px-5 py-3.5">{caption}</figcaption>}
    </figure>
  );
}

/** Usato dalla prima versione per l'effetto estruso: ora è un semplice contenitore */
export function Extruded({ className = "", children }: { depth?: number; className?: string; children: ReactNode }) {
  return <div className={className}>{children}</div>;
}

/** Angolo a squadretta: un tratto sottile su due lati, come le crocini di taglio di una stampa */
const corners = ["left-3 top-3 border-l border-t", "right-3 top-3 border-r border-t", "bottom-3 left-3 border-b border-l", "bottom-3 right-3 border-b border-r"];

/**
 * Foto del sito, trattata come in una pubblicazione: si scopre dall'alto quando entra nello schermo e
 * scorre appena più lenta della pagina (`drift`), oppure respira lentamente (`breathe`, per l'apertura).
 * Dettagli facoltativi: una cornice d'ottone sfalsata dietro, le squadrette agli angoli, la didascalia numerata.
 * Forma e posizione (relative o absolute) le dà chi la usa.
 */
export function Photo({
  lang,
  name,
  sizes,
  priority = false,
  position = "object-center",
  motion = "drift",
  frame = false,
  marks = false,
  n,
  className = "",
}: {
  lang: Locale;
  name: PhotoKey;
  sizes: string;
  priority?: boolean;
  /** Punto dell'immagine da tenere nel ritaglio, come classe object-* */
  position?: string;
  motion?: "drift" | "breathe" | "none";
  /** Cornice d'ottone sfalsata in basso a destra */
  frame?: boolean;
  /** Squadrette agli angoli */
  marks?: boolean;
  /** Numero della didascalia: se c'è, la didascalia compare sulla foto */
  n?: string;
  className?: string;
}) {
  return (
    <div className={`isolate ${className}`}>
      {frame && <span aria-hidden="true" className="photo-frame absolute inset-0 -z-10 translate-x-3.5 translate-y-3.5 border border-orange sm:translate-x-5 sm:translate-y-5" />}
      <div className={`absolute inset-0 overflow-hidden bg-cream-2 ${motion === "none" ? "" : "photo-reveal"}`}>
        <Image
          src={photoUrl(name)}
          alt={photos[lang][name]}
          fill
          sizes={sizes}
          priority={priority}
          className={`object-cover saturate-[0.85] transition-[scale] duration-[1400ms] ease-out group-hover:scale-[1.04] ${position} ${motion === "drift" ? "photo-drift" : motion === "breathe" ? "photo-breathe" : ""}`}
        />
        {marks &&
          corners.map((c) => <span key={c} aria-hidden="true" className={`absolute h-5 w-5 border-white/80 ${c}`} />)}
        {n && (
          <p className="photo-caption absolute bottom-0 left-0 flex items-baseline gap-3 bg-white px-4 py-2.5 text-[13px] text-ink">
            <span className="display italic text-violet">N° {n}</span>
            <span className="display italic">{captions[lang][name]}</span>
          </p>
        )}
      </div>
    </div>
  );
}

/** Foto a tutta larghezza del contenitore, fra l'apertura e il resto della pagina */
export function PhotoBand({ lang, name }: { lang: Locale; name: PhotoKey }) {
  return (
    <div className="bg-white pt-16 sm:pt-24">
      <Container>
        <Photo lang={lang} name={name} sizes="(min-width: 1240px) 1096px, 100vw" marks n="01" className="relative aspect-[4/3] sm:aspect-[21/9]" />
      </Container>
    </div>
  );
}

/**
 * Apertura delle pagine interne. Con un grafico accanto: titolo a sinistra, grafico su un pannello in tinta a destra.
 * Senza: pannello prugna scuro con il titolo allineato a sinistra.
 */
export function PageIntro({
  lang,
  label,
  title,
  lead,
  aside,
  service,
  photo,
}: {
  lang: Locale;
  label: ReactNode;
  title: ReactNode;
  lead: ReactNode;
  aside?: ReactNode;
  /** Foto sotto l'apertura */
  photo?: PhotoKey;
  /** Pagine prodotto: riassunto in chiaro di per chi è, cosa facciamo e cosa si riceve */
  service?: { need: string; what: string; get: string };
}) {
  const labels = shared[lang].serviceLabels;
  // Sul prodotto scuro l'evidenziatore diventa una sottolineatura chiara
  const markOnDark = "[&_.marker]:bg-transparent [&_.marker]:px-0 [&_.marker]:text-white [&_.marker]:underline [&_.marker]:decoration-orange [&_.marker]:decoration-2 [&_.marker]:underline-offset-[0.18em]";
  return (
    <section>
      {aside ? (
        <div className="border-b border-line bg-white">
          <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:pl-[calc(max(0px,(100%-1240px)/2)+72px)]">
            <div className="px-4 pb-14 pt-14 sm:px-8 sm:pt-20 lg:pb-24 lg:pl-0 lg:pr-14">
              <div className="anim-rise">
                <Section>{label}</Section>
              </div>
              <Display as="h1" className="anim-rise [--d:80ms] mt-7 text-[clamp(2.8rem,5.2vw,4.6rem)]">
                {title}
              </Display>
              <p className="anim-rise [--d:160ms] mt-8 max-w-[52ch] text-[17px] leading-relaxed text-body sm:text-lg">{lead}</p>
            </div>
            {photo ? (
              <Photo lang={lang} name={photo} sizes="(min-width: 1024px) 48vw, 100vw" priority motion="breathe" marks n="01" className="relative min-h-[360px] sm:min-h-[460px]" />
            ) : (
              <div className="anim-rise [--d:240ms] relative isolate flex items-center overflow-hidden border-line bg-cream px-4 py-12 sm:px-10 lg:border-l">
                <div className="w-full">{aside}</div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-night text-white">
          <Container className="pb-20 pt-16 sm:pb-28 sm:pt-24">
            <div className="anim-rise">
              <Section dark>{label}</Section>
            </div>
            <Display as="h1" className={`anim-rise [--d:80ms] mt-8 max-w-[18ch] text-[clamp(2.8rem,5.6vw,4.8rem)] ${markOnDark}`}>
              {title}
            </Display>
            <p className="anim-rise [--d:160ms] mt-8 max-w-2xl text-[17px] leading-relaxed text-white/75 sm:text-lg">{lead}</p>
          </Container>
        </div>
      )}
      {service && (
        <div className="border-b border-line bg-cream">
          <Container>
            <dl className="grid md:grid-cols-3 md:divide-x md:divide-line">
              {(
                [
                  [labels.need, service.need],
                  [labels.what, service.what],
                  [labels.get, service.get],
                ] as const
              ).map(([k, v], i) => (
                <div key={k} className="reveal border-b border-line py-9 last:border-b-0 md:border-b-0 md:px-8 md:py-12 md:first:pl-0 md:last:pr-0">
                  <span className="font-mono text-[12px] text-violet">0{i + 1}</span>
                  <dt className="display mt-3 text-[24px]">{k}</dt>
                  <dd className="mt-3 text-[15px] leading-relaxed text-body">{v}</dd>
                </div>
              ))}
            </dl>
          </Container>
        </div>
      )}
      {photo && !aside && <PhotoBand lang={lang} name={photo} />}
      {photo && aside && (
        <div className="bg-white pt-16 sm:pt-24">
          <Container>
            <div className="reveal mx-auto max-w-[720px]">{aside}</div>
          </Container>
        </div>
      )}
    </section>
  );
}

/** Chiusura delle pagine: pannello prugna scuro, titolo a sinistra e l'invito a contattarci in ottone */
export function CtaBand({ lang, title, button, label }: { lang: Locale; title?: string; button?: string; label?: string }) {
  const t = shared[lang].cta;
  return (
    <section className="reveal bg-night text-white">
      <Container className="grid items-end gap-10 py-20 sm:py-28 lg:grid-cols-[1fr_auto]">
        <div>
          {label && <Section dark>{label}</Section>}
          <p className={`display max-w-[20ch] text-[clamp(34px,4.6vw,60px)] ${label ? "mt-6" : ""}`}>{title ?? t.title}</p>
        </div>
        <Button href={localize(lang, "/contact")} variant="ob" className="justify-self-start">
          {button ?? t.button}
          <Arrow className="h-4 w-4" />
        </Button>
      </Container>
    </section>
  );
}
