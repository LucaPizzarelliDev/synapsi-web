import type { Metadata } from "next";
import { Container, CtaBand, DocFrame, Heading, Mark, PageIntro, Section } from "@/components/ui";
import { prismia, type PrismiaContent } from "@/content/prismia";
import { shared } from "@/content/shared";
import { getLang, pageMetadata } from "@/lib/locale";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata(lang, "/prismia", prismia[lang].meta);
}

// Dimensioni e colore di ogni cella del quadrante, nell'ordine di quadrant.cells
const cellLayout = [
  { dims: ["D1", "D5"], cls: "bg-ac" },
  { dims: ["D2"], cls: "bg-ip" },
  { dims: ["D3"], cls: "bg-ps" },
  { dims: ["D4"], cls: "bg-ob" },
];

/** Quadrante sé-altri: dove si collocano le cinque dimensioni (esempio) */
function Quadrant({ t, dimensions }: { t: PrismiaContent["quadrant"]; dimensions: { id: string; name: string }[] }) {
  const cells = t.cells.map((c, i) => ({ ...c, ...cellLayout[i] }));
  return (
    <DocFrame title={t.title} meta={t.meta} caption={<p className="text-[13px] leading-relaxed text-body">{t.sources}</p>}>
      <div className="grid grid-cols-2 gap-2 p-4">
        {cells.map((c) => (
          <div key={c.t} className={`flex min-h-36 flex-col justify-between gap-3 rounded-card p-4 ${c.cls}`}>
            <div>
              <p className="display text-[20px]">{c.t}</p>
              <p className="mt-1 text-[13px] leading-snug text-ink/75">{c.d}</p>
            </div>
            <p className="flex flex-wrap gap-1.5">
              {c.dims.map((d) => (
                <span key={d} className="rounded-pill bg-white px-2.5 py-1 text-[12px] font-medium">
                  <span className="font-mono">{d}</span> {dimensions.find((x) => x.id === d)?.name}
                </span>
              ))}
            </p>
          </div>
        ))}
      </div>
    </DocFrame>
  );
}

const dimBg = ["bg-ps", "bg-ac", "bg-ip", "bg-ob"];

export default async function PrismiaPage() {
  const lang = await getLang();
  const t = prismia[lang];
  const { prismiaDimensions, services } = shared[lang];
  const service = services.find((s) => s.href === "/prismia")!;
  return (
    <>
      <PageIntro
        lang={lang}
        photo="manager"
        label={<>{service.label} · {service.product}</>}
        service={service}
        title={
          <>
            {t.intro.title.before}
            <Mark code="PS">{t.intro.title.mark}</Mark>
            {t.intro.title.after}
          </>
        }
        lead={t.intro.lead}
        aside={<Quadrant t={t.quadrant} dimensions={prismiaDimensions} />}
      />

      {/* Le cinque dimensioni: righe crema con il codice nel quadratino pastello */}
      <section className="bg-white py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.9fr_1.3fr] lg:gap-14">
          <div>
            <Heading label={t.dimensions.label}>
              {t.dimensions.title}
            </Heading>
            <p className="reveal mt-6 max-w-[46ch] text-[17px] leading-relaxed text-body">{t.dimensions.text}</p>
            <p className="reveal mt-6 flex flex-wrap gap-2">
              {t.dimensions.levels.map((l) => (
                <span key={l} className="rounded-pill bg-ps px-3.5 py-1.5 text-[14px] font-medium">
                  {l}
                </span>
              ))}
            </p>
          </div>
          <ol className="grid gap-3">
            {prismiaDimensions.map((d, i) => (
              <li key={d.id} className="reveal flex items-center gap-5 rounded-card bg-cream px-5 py-4 sm:px-6">
                <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl font-mono text-[14px] font-medium ${dimBg[i % dimBg.length]}`}>{d.id}</span>
                <span className="display text-[clamp(20px,2vw,24px)]">{d.name}</span>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Le fonti: pannello viola con la tabella bianca */}
      <section className="bg-cream py-20 sm:py-28">
        <Container>
          <div className="reveal relative isolate grid gap-10 overflow-hidden rounded-card bg-night px-6 py-12 text-white sm:px-12 lg:grid-cols-2 lg:items-center lg:py-16">
            <div>
              <Section dark>{t.sources.label}</Section>
              <h2 className="display mt-5 text-balance text-[clamp(32px,4.2vw,52px)]">{t.sources.title}</h2>
              <p className="mt-5 max-w-[48ch] text-[17px] leading-relaxed text-white/80">{t.sources.text}</p>
            </div>
            <div className="overflow-hidden rounded-card bg-white text-ink">
              <table className="w-full text-left">
                <caption className="sr-only">{t.sources.caption}</caption>
                <tbody className="divide-y divide-line">
                  {t.sources.rows.map(([s, n, m]) => (
                    <tr key={s}>
                      <th scope="row" className="display py-4 pl-5 pr-4 text-[clamp(1.15rem,1.8vw,1.45rem)]">
                        {s}
                      </th>
                      <td className="py-4 pr-4 text-[15px] text-body">{n}</td>
                      <td className="py-4 pr-5 text-right">
                        <span className="inline-block whitespace-nowrap rounded-pill bg-ps px-2.5 py-1 font-mono text-[12px]">{m}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </Container>
      </section>

      {/* La card: sei pagine, l'ultima in limone perché resta alla persona */}
      <section className="bg-white py-20 sm:py-28">
        <Container>
          <Heading label={t.card.label} className="max-w-3xl">
            {t.card.title}
          </Heading>
          <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {t.card.pages.map(([n, title, d]) => {
              const last = n === "06";
              return (
                <li key={n} className={`reveal relative isolate flex flex-col gap-3 overflow-hidden rounded-card p-6 sm:p-7 ${last ? "bg-ob" : "bg-cream"}`}>
                  <span className={`self-start rounded-pill px-3 py-1 text-[13px] font-medium ${last ? "bg-white" : "bg-ps"}`}>
                    {t.card.page} {n}
                  </span>
                  <h3 className="display mt-3 text-[22px] leading-snug">{title}</h3>
                  <p className={`text-[15px] leading-relaxed ${last ? "text-ink/80" : "text-body"}`}>{d}</p>
                </li>
              );
            })}
          </ol>
          <p className="reveal mt-8 max-w-3xl text-[15px] leading-relaxed text-body">{t.card.note}</p>
        </Container>
      </section>

      {/* Riservatezza: le regole come domande che si aprono, la prima già aperta */}
      <section className="bg-cream py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:gap-14">
          <div>
            <Heading label={t.privacy.label}>
              {t.privacy.title.before}
              <Mark code="OB">{t.privacy.title.mark}</Mark>
              {t.privacy.title.after}
            </Heading>
            <p className="reveal mt-6 max-w-[48ch] text-[17px] leading-relaxed text-body">{t.privacy.text}</p>
          </div>
          <div className="space-y-3">
            {t.privacy.rules.map(([k, v], i) => (
              <details key={k} name="prismia-faq" open={i === 0} className="reveal group rounded-card bg-white px-6 py-5 open:bg-ac sm:px-7">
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
