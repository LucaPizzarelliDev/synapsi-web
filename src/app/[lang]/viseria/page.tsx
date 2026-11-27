import type { Metadata } from "next";
import { ScoutingCard } from "@/components/graphics";
import { Container, CtaBand, DocFrame, Heading, Mark, PageIntro, Section } from "@/components/ui";
import { shared } from "@/content/shared";
import { viseria } from "@/content/viseria";
import { getLang, pageMetadata } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata(lang, "/viseria", viseria[lang].meta);
}

// Un colore per riquadro, quelli dei quattro codici; il tratto a mano è nel tono più scuro
const factorBg = ["bg-ac", "bg-ip", "bg-ps", "bg-ob"];
const sourceBg = ["bg-ps", "bg-ac", "bg-ob"];

export default async function ViseriaPage() {
  const lang = await getLang();
  const t = viseria[lang];
  const { viseriaFactors, services } = shared[lang];
  const service = services.find((s) => s.href === "/viseria")!;
  const assetti = t.sustainability.states;
  const { client, person, validity } = t.collection;
  const collection = [
    {
      ...client,
      body: (
        <>
          {client.text.before}
          <strong className="font-semibold">{client.text.strong}</strong>
          {client.text.after}
        </>
      ),
    },
    { ...person, body: person.text },
    { ...validity, body: validity.text },
  ];
  return (
    <>
      <PageIntro
        lang={lang}
        photo="role"
        label={<>{service.label} · {service.product}</>}
        service={service}
        title={
          <>
            {t.intro.title.before}
            <Mark code="OB">{t.intro.title.mark}</Mark>
            {t.intro.title.after}
          </>
        }
        lead={t.intro.lead}
        aside={<ScoutingCard lang={lang} meta={t.intro.cardMeta} />}
      />

      {/* I sette fattori: schede crema con il codice del fattore nel quadratino pastello */}
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Heading label={t.factors.label}>
              {t.factors.title}
            </Heading>
            <p className="reveal mt-6 max-w-[46ch] text-[17px] leading-relaxed text-body">{t.factors.text}</p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {viseriaFactors.map((f, i) => (
              <li key={f.id} className="reveal flex flex-col rounded-card bg-cream p-6 sm:p-7">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl font-mono text-[14px] font-medium ${factorBg[i % factorBg.length]}`}>{f.id}</span>
                <h3 className="display mt-6 text-[22px] leading-snug">{f.name}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-body">
                  {t.factors.quoteOpen}
                  {f.question}
                  {t.factors.quoteClose}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Sostenibilità: pannello viola con gli assetti come pillole, il primo in arancione */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="reveal relative isolate grid gap-10 overflow-hidden rounded-card bg-night px-6 py-12 text-white sm:px-12 lg:grid-cols-2 lg:items-center lg:py-16">
            <div>
              <Section dark>{t.sustainability.label}</Section>
              <h2 className="display mt-5 text-balance text-[clamp(32px,4.2vw,52px)]">{t.sustainability.title}</h2>
              <p className="mt-5 max-w-[48ch] text-[17px] leading-relaxed text-white/80">{t.sustainability.text}</p>
            </div>
            <ul className="grid gap-3">
              {assetti.map((a, i) => (
                <li
                  key={a}
                  className={`flex items-center justify-between gap-4 rounded-pill px-6 py-3.5 ${i === 0 ? "bg-ac text-ink" : "bg-white/10"}`}
                >
                  <span className="display text-[clamp(1.25rem,2.2vw,1.75rem)]">{a}</span>
                  <span className={`shrink-0 text-[13px] ${i === 0 ? "text-ink/70" : "text-white/60"}`}>{t.sustainability.stateLabel}</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Raccolta e validità: le tre fonti su pannelli pastello, le regole come domande che si aprono */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Heading label={t.collection.label} className="max-w-4xl">
            {t.collection.title}
          </Heading>
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {collection.map((c, i) => (
              <div key={c.title} className={`reveal rounded-card p-3 sm:p-4 ${sourceBg[i]}`}>
                <DocFrame title={c.title} meta={c.meta}>
                  <p className="px-5 py-5 text-[16px] leading-relaxed">{c.body}</p>
                </DocFrame>
              </div>
            ))}
          </div>
          <div className="mt-10 space-y-3">
            {t.collection.rules.map(([k, d], i) => (
              <details key={k} name="viseria-faq" open={i === 0} className="reveal group rounded-card bg-cream px-6 py-5 open:bg-ac sm:px-7">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-[18px] font-medium [&::-webkit-details-marker]:hidden">
                  {k}
                  <PlusMinus />
                </summary>
                <p className="mt-3 max-w-[80ch] text-[15px] leading-relaxed">{d}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {/* Cosa ricevete: il testo e la scala a sinistra, la Scouting Card su un pannello rosa a destra */}
      <section className="bg-cream py-20 sm:py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <div>
            <Heading label={t.deliverable.label}>
              {t.deliverable.title.before}
              <Mark code="OB">{t.deliverable.title.mark}</Mark>
              {t.deliverable.title.after}
            </Heading>
            <p className="reveal mt-6 max-w-[48ch] text-[17px] leading-relaxed text-body">{t.deliverable.text}</p>
            <dl className="reveal mt-8 space-y-2">
              {t.deliverable.scale.map(([n, l]) => (
                <div key={n} className="flex items-center gap-4 rounded-pill bg-white py-2 pl-2 pr-5">
                  <dt className="flex h-9 w-9 shrink-0 items-center justify-center rounded-pill bg-ps font-mono text-[13px] font-medium">{n}</dt>
                  <dd className="text-[15px]">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="reveal relative isolate px-2 py-8 sm:px-8 sm:py-12">
            <div aria-hidden="true" className="absolute inset-y-0 left-[8%] right-0 -z-10 rounded-card bg-ip" />
            <div aria-hidden="true" className="absolute -bottom-8 -left-2 -z-10 h-40 w-40 rounded-pill bg-ip" />
            <DocFrame
              title={t.deliverable.cardTitle}
              meta={t.deliverable.cardMeta}
              caption={<p className="text-[13px] leading-relaxed text-body">{t.deliverable.cardCaption}</p>}
            >
              <dl className="divide-y divide-line">
                {t.deliverable.card.map(([k, v]) => (
                  <div key={k} className="grid gap-1 px-5 py-4 sm:grid-cols-[170px_1fr] sm:gap-6">
                    <dt className="display text-[17px]">{k}</dt>
                    <dd className="text-[15px] leading-relaxed text-body">{v}</dd>
                  </div>
                ))}
              </dl>
            </DocFrame>
            <p className="mt-4 rounded-card bg-ob px-5 py-4 text-[14px] leading-relaxed">{t.deliverable.forbidden}</p>
          </div>
        </Container>
      </section>

      {/* Quando serve: tessere pastello numerate, col tratto a mano */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Heading label={t.uses.label} className="max-w-3xl">
            {t.uses.title}
          </Heading>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.uses.items.map((u, i) => {
              const bg = factorBg[i % factorBg.length];
              return (
                <li key={u} className={`reveal relative isolate flex min-h-[220px] flex-col justify-between gap-6 overflow-hidden rounded-card p-6 ${bg}`}>
                  <span className="display flex h-11 w-11 items-center justify-center rounded-pill bg-white text-[18px]">{i + 1}</span>
                  <p className="max-w-[30ch] text-[17px] leading-snug">{u}</p>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <CtaBand lang={lang} title={t.cta.title} button={t.cta.button} />
    </>
  );
}

function PlusMinus() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="M12 5v14" className="group-open:hidden" />
    </svg>
  );
}
