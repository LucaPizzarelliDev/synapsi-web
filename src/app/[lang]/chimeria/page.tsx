import type { Metadata } from "next";
import { OrgMap } from "@/components/graphics";
import { Container, CtaBand, DocFrame, Heading, Mark, PageIntro, Section } from "@/components/ui";
import { chimeria } from "@/content/chimeria";
import { shared } from "@/content/shared";
import { getLang, pageMetadata } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata(lang, "/chimeria", chimeria[lang].meta);
}

// stili degli stati, nello stesso ordine di chimeria[lang].map.states
// Stessi colori degli stati di OrgMap (graphics.tsx)
const stateCls = ["bg-violet", "bg-ob", "bg-ip", "border border-dashed border-ink/30 bg-white"];

// intervalli delle aree per gruppo e colore dei riquadri, nello stesso ordine di chimeria[lang].areas.groups
const groupLayout = [
  { from: 0, to: 4, bg: "bg-ob" },
  { from: 4, to: 11, bg: "bg-ps" },
  { from: 11, to: 12, bg: "bg-ac" },
];

const registerBg = ["bg-ob", "bg-ps", "bg-ip"];

export default async function ChimeriaPage() {
  const lang = await getLang();
  const t = chimeria[lang];
  const { chimeriaCriteria, services } = shared[lang];
  const service = services.find((s) => s.href === "/chimeria")!;
  return (
    <>
      <PageIntro
        lang={lang}
        photo="organization"
        label={<>{service.label} · {service.product}</>}
        service={service}
        title={
          <>
            {t.intro.title.before}
            <Mark code="AC">{t.intro.title.mark}</Mark>
          </>
        }
        lead={t.intro.lead}
      />

      {/* La mappa: testo e stati a sinistra, la mappa su un pannello lilla a destra */}
      <section className="bg-white py-24 sm:py-32">
        <Container className="grid grid-cols-[minmax(0,1fr)] gap-14 lg:grid-cols-[0.8fr_1.4fr] lg:items-center">
          <div>
            <Heading label={t.map.label}>
              {t.map.title}
            </Heading>
            <p className="reveal mt-6 max-w-[46ch] text-[17px] leading-relaxed text-body">{t.map.text}</p>
            <ul className="mt-8 grid gap-2.5">
              {t.map.states.map((s, i) => (
                <li key={s.s} className="reveal flex items-start gap-3 rounded-card bg-cream px-5 py-4">
                  <span className={`mt-1 h-4 w-4 shrink-0 rounded-pill ${stateCls[i]}`} aria-hidden="true" />
                  <span>
                    <strong className="font-medium">{s.s}.</strong> <span className="text-body">{s.client}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="reveal relative isolate px-3 py-10 sm:px-8">
            <div aria-hidden="true" className="absolute inset-y-0 left-[8%] right-0 -z-10 rounded-card bg-ps" />
            <div aria-hidden="true" className="absolute -bottom-8 -left-2 -z-10 h-36 w-36 rounded-pill bg-ps" />
            <OrgMap lang={lang} />
          </div>
        </Container>
      </section>

      {/* Le dodici aree, per gruppo: tessere pastello con il numero */}
      <section className="bg-cream py-24 sm:py-32">
        <Container>
          <Heading label={t.areas.label} className="max-w-3xl">
            {t.areas.title}
          </Heading>
          <p className="reveal mt-6 max-w-2xl text-[17px] leading-relaxed text-body">{t.areas.text}</p>
          <div className="mt-14 flex flex-col gap-12">
            {t.areas.groups.map((group, gi) => ({ ...group, ...groupLayout[gi] })).map((g) => (
              <div key={g.label}>
                <p className="reveal flex flex-wrap items-center gap-3 text-[15px] leading-relaxed">
                  <span className={`rounded-pill px-3.5 py-1.5 text-[13px] font-medium ${g.bg}`}>{g.label}</span>
                  <span className="text-body">{g.note}</span>
                </p>
                <ol className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {chimeriaCriteria.slice(g.from, g.to).map((c, i) => (
                    <li key={c} className={`reveal flex min-h-40 flex-col justify-between gap-6 rounded-card p-6 ${g.bg}`}>
                      <span className="flex h-10 w-10 items-center justify-center rounded-pill bg-white font-mono text-[13px] font-medium">
                        {String(g.from + i + 1).padStart(2, "0")}
                      </span>
                      <span className="display text-[22px] leading-tight">{c}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Le tre linee: pannello viola scuro con le schede in trasparenza */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <div className="reveal relative isolate overflow-hidden rounded-card bg-night px-6 py-12 text-white sm:px-12 lg:py-16">
            <Section dark>{t.lines.label}</Section>
            <h2 className="display mt-5 max-w-3xl text-balance text-[clamp(32px,4.2vw,52px)]">{t.lines.title}</h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-3">
              {t.lines.items.map((l) => (
                <article key={l.name} className="flex flex-col gap-3 rounded-card bg-white/[0.08] p-7">
                  <span className="w-fit rounded-pill bg-ac px-3 py-1 text-[13px] font-medium text-ink">{l.meta}</span>
                  <h3 className="display mt-2 text-[30px]">{l.name}</h3>
                  <p className="leading-relaxed text-white/80">{l.text}</p>
                  <dl className="mt-auto divide-y divide-white/15 pt-4">
                    {l.rows.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 py-2.5 text-[14px]">
                        <dt className="text-white/65">{k}</dt>
                        <dd className="text-right">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Cosa ricevete: il documento su un pannello limone */}
      <section className="bg-cream py-24 sm:py-32">
        <Container className="grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div className="reveal relative isolate order-last px-3 py-10 sm:px-8 lg:order-first">
            <div aria-hidden="true" className="absolute inset-y-0 left-0 right-[10%] -z-10 rounded-card bg-ob" />
            <div aria-hidden="true" className="absolute -bottom-8 right-0 -z-10 h-40 w-40 rounded-pill bg-ob" />
            <DocFrame title={t.outputs.frameTitle} meta={t.outputs.frameMeta}>
              <dl className="divide-y divide-line">
                {t.outputs.items.map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[190px_1fr] sm:gap-6">
                    <dt className="display text-[18px]">{k}</dt>
                    <dd className="leading-relaxed text-body">{v}</dd>
                  </div>
                ))}
              </dl>
            </DocFrame>
          </div>
          <div>
            <Heading label={t.outputs.label}>{t.outputs.title}</Heading>
            <p className="reveal mt-6 max-w-[48ch] text-[17px] leading-relaxed text-body">{t.outputs.text}</p>
          </div>
        </Container>
      </section>

      {/* I registri della restituzione */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Heading label={t.registers.label} className="max-w-3xl">
            {t.registers.title}
          </Heading>
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {t.registers.items.map(([k, v], i) => {
              const bg = registerBg[i % registerBg.length];
              return (
                <div key={k} className={`reveal relative isolate flex flex-col overflow-hidden rounded-card p-7 ${bg}`}>
                  <span className="w-fit rounded-pill bg-white px-3 py-1 text-[13px] font-medium">
                    {t.registers.frame} {i + 1}
                  </span>
                  <p className="display mt-8 text-[24px] leading-snug">
                    {t.registers.open}
                    {k}
                    {t.registers.close}
                  </p>
                  <p className="mt-3 leading-relaxed text-ink/80">{v}</p>
                </div>
              );
            })}
          </div>
        </Container>
      </section>

      <CtaBand lang={lang} title={t.cta.title} button={t.cta.button} />
    </>
  );
}
