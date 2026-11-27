import type { Metadata } from "next";
import { PitchDiagram } from "@/components/graphics";
import { ProductGlyph } from "@/components/ProductGlyph";
import { Arrow, Button, Container, CtaBand, Display, Heading, PhotoBand, Section } from "@/components/ui";
import { sport } from "@/content/sport";
import { localize } from "@/lib/i18n";
import { getLang, pageMetadata } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata(lang, "/sport", sport[lang].meta);
}

const readingBg = ["bg-ob", "bg-ps", "bg-ac"];
const caseBg = ["bg-ac", "bg-ip", "bg-ps", "bg-ob"];

export default async function SportPage() {
  const lang = await getLang();
  const t = sport[lang];
  return (
    <>
      <section className="relative isolate overflow-hidden bg-night text-white">
        <Container className="flex flex-wrap items-center gap-x-[clamp(40px,5vw,80px)] gap-y-12 py-16 sm:py-24">
          <div className="min-w-0 flex-[1.2_1_520px]">
            <div className="anim-rise">
              <Section dark>{t.hero.kicker}</Section>
            </div>
            <Display as="h1" className="anim-rise [--d:80ms] mt-6 text-[clamp(2.75rem,5.4vw,5rem)]">
              {t.hero.title.before}
              <span className="text-orange">{t.hero.title.accent}</span>
            </Display>
            <p className="anim-rise [--d:160ms] mt-7 max-w-xl text-lg leading-relaxed text-white/80 sm:text-xl">{t.hero.lead}</p>
            <div className="anim-rise [--d:240ms] mt-9">
              <Button href={localize(lang, "/contact")} variant="ob">
                {t.hero.button} <Arrow className="h-4 w-4" />
              </Button>
            </div>
          </div>
          <PitchDiagram lang={lang} className="max-w-[400px] flex-[1_1_300px]" />
        </Container>
      </section>

      <PhotoBand lang={lang} name="sport" />

      {/* I due prodotti applicati al club: tessere pastello con il tratto a mano */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-5 lg:grid-cols-2">
          {(
            [
              [t.viseria, "Viseria", "bg-ob", t.viseria.after],
              [t.chimeria, "Chimeria", "bg-ac", null],
            ] as const
          ).map(([c, product, bg, after]) => (
            <article key={product} className={`reveal relative isolate flex flex-col overflow-hidden rounded-card p-7 sm:p-10 ${bg}`}>
              <div className="flex items-start justify-between gap-4">
                <span className="rounded-pill bg-white px-3 py-1 text-[13px] font-medium">
                  {c.frameTitle} · {c.frameMeta}
                </span>
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white" aria-hidden="true">
                  <ProductGlyph product={product} className="h-11 w-11 text-ink" />
                </span>
              </div>
              <h2 className="display mt-8 text-[clamp(28px,3.2vw,40px)]">{c.title}</h2>
              <p className="mt-4 text-lg leading-relaxed text-ink/80">{c.text}</p>
              <p className="mt-4 text-lg leading-relaxed">
                <span className="rounded-md bg-white px-1 [box-decoration-break:clone]">{c.mark}</span>
                {after}
              </p>
            </article>
          ))}
        </Container>
      </section>

      {/* Tre letture: schede bianche con il numero su un quadrato pastello */}
      <section className="bg-cream py-24 sm:py-32">
        <Container>
          <Heading label={t.readings.label} className="max-w-3xl">
            {t.readings.title}
          </Heading>
          <ol className="mt-14 grid gap-5 md:grid-cols-3">
            {t.readings.items.map((r, i) => (
              <li key={r.title} className="reveal flex flex-col rounded-card bg-white p-7">
                <span className={`display flex h-12 w-12 items-center justify-center rounded-xl text-[20px] ${readingBg[i % readingBg.length]}`}>{i + 1}</span>
                <h3 className="display mt-7 text-[24px]">{r.title}</h3>
                <p className="mt-3 leading-relaxed text-body">{r.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* I casi in cui chiamarci */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
          <Heading label={t.cases.label}>
            {t.cases.title}
          </Heading>
          <ul className="grid gap-3">
            {t.cases.items.map((c, i) => (
              <li key={c} className="reveal flex items-start gap-4 rounded-card bg-cream p-5 text-lg leading-relaxed">
                <span className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[15px] font-medium ${caseBg[i % caseBg.length]}`}>{i + 1}</span>
                {c}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* Come si parte: pannello viola scuro */}
      <section className="bg-cream py-24 sm:py-32">
        <Container>
          <div className="reveal relative isolate overflow-hidden rounded-card bg-night px-6 py-14 text-white sm:px-12 sm:py-20">
            <Section dark>{t.steps.label}</Section>
            <h2 className="display mt-5 max-w-3xl text-balance text-[clamp(32px,4.2vw,52px)]">{t.steps.title}</h2>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {t.steps.items.map(([k, d], i) => (
                <li key={k} className="flex flex-col gap-3 rounded-card bg-white/[0.08] p-6">
                  <span className="display flex h-10 w-10 items-center justify-center rounded-pill bg-ac text-[17px] text-ink">{i + 1}</span>
                  <h3 className="display mt-2 text-[22px]">{k}</h3>
                  <p className="text-[15px] leading-relaxed text-white/80">{d}</p>
                </li>
              ))}
            </ol>
            <p className="mt-10 max-w-3xl leading-relaxed text-white/80">{t.steps.note}</p>
          </div>
        </Container>
      </section>

      <CtaBand lang={lang} title={t.cta.title} button={t.cta.button} />
    </>
  );
}
