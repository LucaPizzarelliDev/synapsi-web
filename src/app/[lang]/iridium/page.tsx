import type { Metadata } from "next";
import { ProductGlyph } from "@/components/ProductGlyph";
import { Container, CtaBand, DocFrame, Heading, Mark, PageIntro, Section } from "@/components/ui";
import { iridium } from "@/content/iridium";
import { shared } from "@/content/shared";
import { getLang, pageMetadata } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata(lang, "/iridium", iridium[lang].meta);
}

// colori e minuti della seduta, nello stesso ordine di iridium[lang].session.blocks
const sessionStyle = [
  { min: 30, cls: "bg-ob" },
  { min: 25, cls: "bg-ac" },
  { min: 5, cls: "bg-ps" },
];

// un colore per livello della rete: consulente, team leader, direzione
const levelBg = ["bg-ip", "bg-ob", "bg-ps"];

export default async function IridiumPage() {
  const lang = await getLang();
  const t = iridium[lang];
  const { services } = shared[lang];
  const service = services.find((s) => s.href === "/iridium")!;
  return (
    <>
      <PageIntro
        lang={lang}
        photo="network"
        label={service.label}
        service={service}
        title={
          <>
            {t.intro.title.before}
            <Mark code="IP">{t.intro.title.mark}</Mark>
          </>
        }
        lead={t.intro.lead}
        aside={
          <div className="mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center rounded-card bg-ip ring-1 ring-inset ring-line">
            <ProductGlyph product="Iridium" className="h-3/5 w-3/5 text-ink/80" />
          </div>
        }
      />

      {/* Chi è coinvolto: i tre livelli della rete in tessere pastello */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <Heading label={t.audience.label}>
              {t.audience.title}
            </Heading>
            <p className="reveal mt-6 text-[17px] leading-relaxed text-body">{t.audience.text}</p>
          </div>
          <ol className="grid gap-4">
            {t.audience.levels.map((l, i) => {
              return (
                <li key={l.n} className={`reveal relative isolate grid gap-3 overflow-hidden rounded-card p-6 sm:grid-cols-[48px_170px_1fr] sm:items-start sm:gap-6 sm:p-7 ${levelBg[i % levelBg.length]}`}>
                  <span className="display flex h-12 w-12 items-center justify-center rounded-pill bg-violet text-[18px] text-white">{l.n}</span>
                  <span>
                    <span className="display block text-[24px]">{l.level}</span>
                    <span className="mt-1.5 inline-block rounded-pill bg-white px-2.5 py-0.5 font-mono text-[12px]">{l.tool}</span>
                  </span>
                  <span className="leading-relaxed text-ink/80">{l.text}</span>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      {/* La seduta: pannello viola scuro, i blocchi lunghi quanto i loro minuti */}
      <section className="bg-cream py-24 sm:py-32">
        <Container>
          <div className="reveal relative isolate overflow-hidden rounded-card bg-night px-6 py-14 text-white sm:px-12 sm:py-20">
            <Section dark>{t.session.label}</Section>
            <h2 className="display mt-5 max-w-3xl text-balance text-[clamp(32px,4.2vw,52px)]">{t.session.title}</h2>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row" role="img" aria-label={t.session.ariaLabel}>
              {t.session.blocks
                .map((b, i) => ({ ...b, ...sessionStyle[i] }))
                .map((s) => (
                  <div key={s.name} className={`${s.cls} rounded-card p-5 text-ink`} style={{ flexGrow: s.min, flexBasis: 0, minWidth: 140 }}>
                    <p className="inline-block rounded-pill bg-white px-2.5 py-0.5 font-mono text-[12px]">
                      {s.min} {t.session.min}
                    </p>
                    <p className="display mt-6 text-[22px]">{s.name}</p>
                    <p className="mt-1 text-[14px] text-ink/80">{s.what}</p>
                  </div>
                ))}
            </div>
            <p className="mt-8 max-w-3xl leading-relaxed text-white/80">{t.session.note}</p>
          </div>
        </Container>
      </section>

      {/* Cosa ricevete: le tre card su un pannello lilla */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <div className="lg:sticky lg:top-28">
            <Heading label={t.outputs.label}>{t.outputs.title}</Heading>
            <p className="reveal mt-6 text-[17px] leading-relaxed text-body">{t.outputs.text}</p>
          </div>
          <div className="reveal relative isolate px-3 py-10 sm:px-8">
            <div aria-hidden="true" className="absolute inset-y-0 left-[8%] right-0 -z-10 rounded-card bg-ps" />
            <div aria-hidden="true" className="absolute -bottom-8 -left-2 -z-10 h-36 w-36 rounded-pill bg-ps" />
            <div className="grid gap-5">
              {t.outputs.cards.map((c) => (
                <DocFrame key={c.title} title={c.title} meta={c.meta}>
                  <p className="px-5 py-5 leading-relaxed">{c.text}</p>
                </DocFrame>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Chi vede cosa: domande che si aprono, la prima già aperta */}
      <section className="bg-cream py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <Heading label={t.access.label}>
              {t.access.title}
            </Heading>
            <p className="reveal mt-6 text-[17px] leading-relaxed text-body">{t.access.text}</p>
          </div>
          <div className="space-y-3">
            {t.access.rows.map(([k, v], i) => (
              <details key={k} name="iridium-faq" open={i === 0} className="reveal group rounded-card bg-white px-6 py-5 open:bg-ac sm:px-7">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] font-medium [&::-webkit-details-marker]:hidden">
                  {k}
                  <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="M12 5v14" className="group-open:hidden" />
                  </svg>
                </summary>
                <p className="mt-3 text-[15px] leading-relaxed">{v}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand lang={lang} title={t.cta.title} button={t.cta.button} />
    </>
  );
}
