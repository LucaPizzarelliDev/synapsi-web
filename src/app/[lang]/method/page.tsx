import type { Metadata } from "next";
import { MethodSteps, NotWeDoList, Transcript } from "@/components/graphics";
import { Container, CtaBand, Heading, Mark, PageIntro, Section } from "@/components/ui";
import { metodo } from "@/content/metodo";
import { getLang, pageMetadata } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata(lang, "/method", metodo[lang].meta);
}

const layerBg = ["bg-ps", "bg-ob", "bg-ac"];
const guaranteeBg = ["bg-ps", "bg-cream", "bg-ob", "bg-ac"];

export default async function MetodoPage() {
  const lang = await getLang();
  const t = metodo[lang];
  return (
    <>
      <PageIntro
        lang={lang}
        photo="notes"
        label={t.intro.label}
        title={
          <>
            {t.intro.title.before}
            <Mark code="PS">{t.intro.title.mark}</Mark>
          </>
        }
        lead={t.intro.lead}
        aside={<Transcript lang={lang} />}
      />

      {/* Il percorso: i quattro passaggi su un grande tratto limone, come una strada */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Heading label={t.flow.label} className="max-w-[900px]">
            {t.flow.title}
          </Heading>
        </Container>
        <Container className="relative isolate mt-14">
          <MethodSteps lang={lang} />
        </Container>
      </section>

      {/* I tre livelli: schede bianche con l'icona pastello */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <Heading label={t.architecture.label} className="max-w-3xl">
            {t.architecture.title}
          </Heading>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {t.architecture.layers.map(([id, title, d], i) => (
              <li key={id} className="reveal flex flex-col rounded-card bg-white p-7">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl font-mono text-[15px] font-medium ${layerBg[i % layerBg.length]}`}>{id}</span>
                <h3 className="display mt-7 text-[24px]">{title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-body">{d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-3xl leading-relaxed text-body">{t.architecture.note}</p>

          {/* Le garanzie: pannello viola con le tessere pastello, come i risultati del riferimento */}
          <div className="reveal relative isolate mt-16 grid gap-12 overflow-hidden rounded-card bg-night px-6 py-14 text-white sm:px-12 sm:py-16 lg:grid-cols-[1fr_1.4fr]">
            <div>
              <Section dark>{t.guarantees.label}</Section>
              <h2 className="display mt-5 text-balance text-[clamp(32px,4.2vw,48px)]">{t.guarantees.title}</h2>
            </div>
            <dl className="grid gap-4 sm:grid-cols-2">
              {t.guarantees.items.map(([title, d], i) => (
                <div key={title} className={`rounded-card p-6 text-ink ${guaranteeBg[i % guaranteeBg.length]}`}>
                  <dt className="display text-[21px]">{title}</dt>
                  <dd className="mt-2 text-[15px] leading-relaxed text-ink/80">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* Confini: cosa lo strumento non fa, una riga per voce */}
      <section className="bg-white py-20 sm:py-28">
        <Container className="flex items-end justify-between gap-8">
          <Heading label={t.limits.label} className="max-w-[720px]">
            {t.limits.title}
          </Heading>
        </Container>
        <Container className="mt-12">
          <NotWeDoList lang={lang} />
        </Container>
      </section>

      <CtaBand lang={lang} />
    </>
  );
}
