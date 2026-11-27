import type { Metadata } from "next";
import Link from "next/link";
import { Arrow, Button, Check, Container, CtaBand, Evidence, Heading, Photo } from "@/components/ui";
import type { PhotoKey } from "@/content/photos";
import { home } from "@/content/home";
import { shared } from "@/content/shared";
import { localize, type Locale } from "@/lib/i18n";
import { getLang, pageMetadata } from "@/lib/locale";
import { codeBg, type Code } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLang();
  return pageMetadata(lang, "/", home[lang].meta);
}

// Una foto per servizio: una situazione di lavoro, non i nostri clienti
const servicePhoto: Record<string, PhotoKey> = { Viseria: "role", Prismia: "manager", Chimeria: "organization", Iridium: "network", Sport: "sport" };
const initials = (name: string) =>
  name
    .split(" ")
    .map((p) => p[0])
    .join("");

export default async function Home() {
  const lang = await getLang();
  const t = home[lang];
  const { services, team, serviceLabels, footer, codes } = shared[lang];
  const codeName = (code: Code) => codes.find((c) => c.code === code)!.name;
  return (
    <>
      {/* Hero: in una schermata chi siamo, cosa facciamo, per quali decisioni e come funziona */}
      <section className="border-b border-line bg-white">
        <div className="grid lg:min-h-[min(calc(100svh-76px),820px)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:pl-[calc(max(0px,(100%-1240px)/2)+72px)]">
          <div className="flex flex-col justify-center px-4 py-12 sm:px-8 sm:py-16 lg:py-10 lg:pl-0 lg:pr-14">
            <p className="anim-rise flex items-center gap-3 text-[13px] font-medium tracking-[0.01em] text-violet">
              <span className="rule-draw h-px w-8 bg-current" />
              {t.hero.kicker}
            </p>
            <h1 className="anim-rise [--d:60ms] display mt-6 max-w-[18ch] text-balance text-[clamp(40px,4.3vw,64px)]">
              {t.hero.title.before}
              <Evidence code={t.hero.title.code} name={codeName(t.hero.title.code)}>
                {t.hero.title.mark}
              </Evidence>
              {t.hero.title.after}
            </h1>
            <p className="anim-rise [--d:120ms] mt-6 max-w-[50ch] text-[17px] leading-relaxed text-body">{t.hero.lead}</p>
            <div className="anim-rise [--d:200ms] mt-8 flex flex-wrap gap-3">
              <Button href={localize(lang, "/contact")}>{t.hero.primary}</Button>
              <Button href="#services" variant="outline">
                {t.hero.secondary}
              </Button>
            </div>
            <nav aria-label={t.hero.uses} className="anim-rise [--d:260ms] mt-9">
              <p className="text-[13px] text-body">{t.hero.uses}</p>
              <ul className="mt-3 grid border-t border-ink sm:grid-cols-2">
                {services.slice(0, 4).map((s) => (
                  <li key={s.href} className="border-b border-line sm:odd:pr-6 sm:even:border-l sm:even:pl-6">
                    <Link href={localize(lang, s.href)} className="group flex items-baseline justify-between gap-4 py-3.5">
                      <span className="text-[15px] font-medium">{s.label}</span>
                      <span className="display shrink-0 text-[15px] italic text-violet">
                        <span className="link-line">{s.product}</span>
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="anim-rise [--d:300ms]">
            <HeroPanel lang={lang} steps={t.hero.steps} />
          </div>
        </div>
      </section>

      {/* Il principio, detto in grande, con chi fa i colloqui sopra */}
      <section className="bg-cream pb-20 pt-20 sm:pb-28 sm:pt-28">
        <Container className="grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-20">
          <ul className="reveal flex gap-1.5 lg:flex-col" aria-label={t.about.title}>
            {team.map((p) => (
              <li key={p.name} title={p.name} className={`display flex h-12 w-12 items-center justify-center text-[18px] ${codeBg[p.code]}`}>
                {initials(p.name)}
              </li>
            ))}
          </ul>
          <div>
            <p className="reveal display max-w-[22ch] text-[clamp(32px,4vw,54px)] leading-[1.12]">
              «{t.manifesto.before}
              <em className="text-violet">{t.manifesto.mark}</em>»
            </p>
            <p className="reveal mt-6 max-w-[52ch] text-[15px] text-body">{t.manifesto.note}</p>
          </div>
        </Container>

        {/* Il metodo in cifre: quattro colonne separate da filetti */}
        <Container className="mt-20">
          <dl className="grid border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
            {t.facts.map(([n, text]) => (
              <div key={n} className="reveal flex flex-col gap-6 border-b border-line py-8 sm:pr-8 lg:border-b-0 lg:border-r lg:px-8 lg:first:pl-0 lg:last:border-r-0">
                <dt className="display text-[clamp(44px,4vw,60px)] leading-none text-violet">{n}</dt>
                <dd className="max-w-[24ch] text-[15px] leading-snug">{text}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      {/* Cosa ricevete: una foto di lavoro sui documenti, il testo accanto */}
      <section className="bg-white py-24 sm:py-32">
        <Container>
          <Heading className="max-w-[640px]">
            {t.report.title}
          </Heading>
        </Container>
        <Container className="mt-14 grid items-center gap-14 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <Photo lang={lang} name="report" sizes="(min-width: 1024px) 680px, 100vw" frame marks n="02" className="relative aspect-[4/3]" />
          <div className="reveal">
            <p className="border-t border-ink pt-6 text-[17px] leading-relaxed">{t.report.text}</p>
            <p className="mt-5 text-[17px] leading-relaxed">{t.report.portal}</p>
            <Button href={localize(lang, "/method")} className="mt-9">
              {t.trust.example}
            </Button>
          </div>
        </Container>
      </section>

      {/* Servizi: schede bianche con la foto in testa, e il pannello prugna per scrivere */}
      <section id="services" className="scroll-mt-24 bg-cream py-24 sm:py-32">
        <Container>
          <Heading className="max-w-[640px]">
            {t.services.title}
          </Heading>
        </Container>
        <Container className="mt-14">
          <div className="grid gap-px bg-line p-px sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <ServiceCard key={s.href} lang={lang} s={s} more={t.services.more} get={serviceLabels.get} />
            ))}
            <div className="reveal flex flex-col bg-night p-8 text-white">
              <p className="display text-[clamp(28px,2.6vw,36px)]">{t.cta.title}</p>
              <p className="mb-10 mt-5 text-[15px] leading-relaxed text-white/75">{t.services.intro}</p>
              <Button href={localize(lang, "/contact")} variant="ob" className="mt-auto self-start">
                {t.cta.button}
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Come funziona: i passaggi numerati accanto alla foto di un colloquio */}
      <section id="how" className="scroll-mt-24 border-t border-line bg-white py-24 sm:py-32">
        <Container>
          <Heading className="max-w-[640px]">{t.how.title}</Heading>
        </Container>
        <Container className="mt-16 grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <ol className="border-t border-ink">
            {t.how.steps.map((s) => (
              <li key={s.n} className="reveal grid grid-cols-[3.5rem_1fr] border-b border-line py-7">
                <span className="display text-[22px] italic text-violet" aria-label={`${t.how.label} ${s.n}`}>
                  {s.n}
                </span>
                <div>
                  <h3 className="display text-[26px]">{s.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-body">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <Photo lang={lang} name="listening" sizes="(min-width: 1024px) 620px, 100vw" position="object-[50%_15%]" frame n="03" className="relative aspect-[4/5] lg:sticky lg:top-28" />
        </Container>
      </section>

      {/* Perché fidarvi: le quattro ragioni come domande che si aprono, la prima già aperta */}
      <section id="why" className="scroll-mt-24 bg-cream py-24 sm:py-32">
        <Container className="flex items-end justify-between gap-8">
          <Heading className="max-w-[680px]">
            {t.trust.title.before}
            <Evidence code={t.trust.title.code} name={codeName(t.trust.title.code)}>
              {t.trust.title.mark}
            </Evidence>
          </Heading>
        </Container>
        <Container className="mt-14">
          <div className="border-t border-ink">
            {t.trust.reasons.map(([title, text], i) => (
              <details key={title} name="home-faq" open={i === 0} className="reveal group border-b border-line py-6">
                <summary className="display flex cursor-pointer list-none items-center justify-between gap-6 text-[24px] [&::-webkit-details-marker]:hidden">
                  {title}
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-violet" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="M12 5v14" className="group-open:hidden" />
                  </svg>
                </summary>
                <p className="mt-3 max-w-[72ch] text-[15px] leading-relaxed text-body">{text}</p>
              </details>
            ))}
          </div>
          <div className="reveal mt-10 flex flex-wrap items-center gap-4">
            <Button href={localize(lang, "/method")} variant="outline">
              {t.trust.link}
              <Arrow className="h-4 w-4" />
            </Button>
            <ul aria-label={footer.guarantees} className="flex flex-wrap gap-2 text-[13px]">
              {footer.guaranteeItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5 px-3 py-1.5 ring-1 ring-inset ring-line">
                  <Check />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Chi siamo: la presentazione e le persone; a destra le loro sigle in tessere */}
      <section id="team" className="scroll-mt-24 bg-white py-24 sm:py-32">
        <Container>
          <Heading className="max-w-[640px]">{t.about.title}</Heading>
        </Container>
        <Container className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <div className="reveal border-t border-ink pt-6">
              <p className="text-[18px] font-medium">{t.about.label}</p>
              <p className="mt-3 text-[15px] leading-relaxed text-body">{t.about.text}</p>
            </div>
            <ul className="mt-8 border-t border-line">
              {team.map((p) => (
                <li key={p.name} className="reveal flex items-center gap-4 border-b border-line py-4">
                  <span className={`h-2.5 w-2.5 shrink-0 ${codeBg[p.code]}`} aria-hidden="true" />
                  <span className="text-[17px] font-medium">{p.name}</span>
                  <span className="ml-auto hidden text-right text-[14px] text-body sm:block">{p.role}</span>
                </li>
              ))}
            </ul>
            <Button href={localize(lang, "/about")} variant="outline" className="mt-8">
              {t.about.link}
            </Button>
          </div>
          <TeamRing team={team} />
        </Container>
      </section>

      <CtaBand lang={lang} title={t.cta.title} button={t.cta.button} />
    </>
  );
}

type Service = (typeof shared)["it"]["services"][number];

function ServiceCard({ lang, s, more, get }: { lang: Locale; s: Service; more: string; get: string }) {
  return (
    <Link href={localize(lang, s.href)} className="reveal group flex flex-col bg-white p-6 transition-colors hover:bg-cream sm:p-8">
      <Photo lang={lang} name={servicePhoto[s.product]} sizes="(min-width: 1024px) 380px, 100vw" motion="none" className="relative -mx-6 -mt-6 aspect-[3/2] sm:-mx-8 sm:-mt-8" />
      <h3 className="display mt-7 text-[26px] leading-tight">
        {s.label}
        <span className="ml-2 align-middle text-[13px] italic tracking-normal text-body">{s.product}</span>
      </h3>
      <p className="mt-3 text-[15px] leading-relaxed text-body">{s.need}</p>
      <p className="mt-3 text-[15px] leading-relaxed text-body">
        <span className="font-medium text-ink">{get}:</span> {s.get}
      </p>
      <span className="mt-auto inline-flex items-center gap-2 pt-6 text-[15px] font-medium">
        <span className="link-line">
          {more} {s.product}
        </span>
        <Arrow className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

/** Il pannello dell'hero: la foto di un colloquio e, sopra, una frase detta in quel colloquio */
function HeroPanel({ lang, steps }: { lang: Locale; steps: (typeof home)["it"]["hero"]["steps"] }) {
  return (
    <figure className="relative isolate m-0 flex h-full min-h-[560px] items-end overflow-hidden px-4 pb-10 pt-[240px] sm:px-10">
      <Photo lang={lang} name="interview" sizes="(min-width: 1024px) 45vw, 100vw" priority position="object-[88%_30%]" motion="breathe" marks className="absolute inset-0 -z-10" />
      <figcaption className="anim-rise [--d:700ms] w-full max-w-[440px] border-l-2 border-orange bg-white p-7">
        <p className="display text-[22px] italic">{steps.title}</p>
        <ol className="mt-4 border-t border-line">
          {steps.items.map(([title, text], i) => (
            <li key={title} className="grid grid-cols-[2rem_1fr] border-b border-line py-3 last:border-b-0 last:pb-0">
              <span className="display text-[18px] italic text-violet">{i + 1}</span>
              <p className="text-[14px] leading-snug text-body">
                <span className="font-medium text-ink">{title}</span> · {text}
              </p>
            </li>
          ))}
        </ol>
      </figcaption>
    </figure>
  );
}

/** Al posto delle foto: le sigle delle persone in tessere nei colori dei codici, sfalsate */
function TeamRing({ team }: { team: (typeof shared)["it"]["team"] }) {
  return (
    <div className="reveal mx-auto grid w-full max-w-[480px] grid-cols-2 gap-px bg-line p-px" aria-hidden="true">
      {team.map((p) => (
        <span key={p.name} className={`display flex aspect-[4/5] flex-col justify-between p-5 text-[clamp(32px,3.4vw,48px)] ${codeBg[p.code]}`}>
          {initials(p.name)}
          <span className="font-sans text-[13px] leading-snug tracking-normal">{p.tag}</span>
        </span>
      ))}
    </div>
  );
}
