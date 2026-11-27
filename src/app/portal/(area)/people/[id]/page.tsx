import type { Metadata } from "next";
import Link from "next/link";
import { ScoutingCard } from "@/components/graphics";
import { Icon, icons } from "@/components/portal/icons";
import { Card, DownloadLink, Field, PageHeader, StageBadge, StageTrack } from "@/components/portal/ui";
import { CodeTag } from "@/components/ui";
import { formatDate } from "@/lib/portal";
import { getPortal, requireSection } from "@/lib/portal-area";
import { getPerson } from "@/lib/portal-data";

export async function generateMetadata({ params }: PageProps<"/portal/people/[id]">): Promise<Metadata> {
  const { id } = await params;
  await requireSection("people");
  return { title: (await getPerson(id)).name };
}

const nextStep: Record<string, string> = {
  Pianificato: "I colloqui sono in calendario. Vi avviseremo quando inizia la raccolta.",
  Colloqui: "Stiamo raccogliendo gli episodi con la persona e con chi la vede lavorare.",
  Codifica: "Le interviste sono trascritte; ogni frase viene codificata e collegata ai sette fattori.",
  Revisione: "Lo psicologo responsabile sta verificando la codifica e scrivendo il verdetto.",
};

export default async function PersonaPage({ params }: PageProps<"/portal/people/[id]">) {
  const { id } = await params;
  await requireSection("people");
  // Un id sconosciuto o di un'altra area risponde 404 dal server, e diventa la pagina "non trovato"
  const [{ area }, detail] = await Promise.all([getPortal(), getPerson(id)]);
  const { factors, interviews, evidence, verdict } = detail;
  const a = detail;
  const report = area.sections.includes("reports") ? detail.reports[0] : undefined;
  // I punteggi esistono solo dopo la firma dello psicologo
  const scores = factors.map((f) => f.score);
  const delivered = a.stage === "Consegnato" && a.delivered && scores.every((x) => x !== null);

  return (
    <>
      <Link href="/portal/people" className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2.5 text-[14px] text-body transition-colors hover:bg-cream-2 hover:text-ink">
        <span aria-hidden="true">←</span> Persone
      </Link>
      <div className="mt-4">
        <PageHeader
          eyebrow={`Viseria · ${a.department}`}
          title={a.name}
          lead={`${a.role}. Psicologo responsabile: ${a.psychologist.name}.`}
          actions={report && <DownloadLink id={report.id} variant="solid" label="Scarica la Scouting Card" />}
        />
      </div>

      {/* I dati dell'assessment in campi grigi, come la scheda "Contratto" dell'app nel riferimento */}
      <Card title="Assessment" className="mb-4">
        <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          <Field label="Servizio">Viseria</Field>
          <Field label="Reparto">{a.department}</Field>
          <Field label="Ruolo">{a.role}</Field>
          <Field label="Psicologo">{a.psychologist.name}</Field>
          <Field label="Avviato">{formatDate(a.started)}</Field>
        </div>
      </Card>

      <Card className="mb-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
          <div className="flex items-center gap-3">
            <StageBadge stage={a.stage} />
            <span className="text-[14px] text-body">
              Avviato il {formatDate(a.started)}
              {a.delivered && ` · consegnato il ${formatDate(a.delivered)}`}
            </span>
          </div>
          <span className="flex flex-wrap items-center gap-4 text-[14px]">
            {a.profile && (
              <span>
                Assetto attuale prevalentemente <strong className="font-semibold">{a.profile}</strong>
              </span>
            )}
            {a.vgi && (
              <span className="flex items-center gap-2 text-[13px] font-medium">
                <span className={`h-3 w-3 rounded-full ${a.vgi >= 75 ? "bg-ac" : a.vgi >= 60 ? "bg-ob" : "bg-ip"} ring-1 ring-inset ring-ink/25`} aria-hidden="true" />
                Validità del colloquio {a.vgi}/100
              </span>
            )}
          </span>
        </div>
        <StageTrack stage={a.stage} labels />
        {!delivered && <p className="mt-5 rounded-xl bg-lavender px-4 py-3 text-[14px] leading-relaxed text-ink/80">{nextStep[a.stage]}</p>}
      </Card>

      {delivered ? (
        <div className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
          <ScoutingCard
            meta={`${a.role} · ${formatDate(a.delivered!)}`}
            person={scores as number[]}
            role={factors.map((f) => f.roleScore)}
            verdict={verdict ?? undefined}
          />
          <Card title="Fattori: persona e richiesto" flush>
            <table className="w-full text-[14px]">
              <caption className="sr-only">Punteggio della persona e profilo richiesto dal ruolo per ciascuno dei sette fattori</caption>
              <thead className="text-[12px] font-medium text-body">
                <tr className="border-b border-line">
                  <th scope="col" className="px-5 py-2.5 text-left font-semibold">Fattore</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-semibold">Persona</th>
                  <th scope="col" className="px-3 py-2.5 text-right font-semibold">Richiesto</th>
                  <th scope="col" className="px-5 py-2.5 text-right font-semibold">Confidenza</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {factors.map((f) => {
                  const gap = f.score! - f.roleScore;
                  return (
                    <tr key={f.id}>
                      <th scope="row" className="px-5 py-2.5 text-left font-normal">
                        <span className="font-mono text-[12px] text-body">{f.id}</span> {f.name}
                      </th>
                      <td className={`px-3 py-2.5 text-right tabular-nums ${gap < 0 ? "font-semibold underline decoration-orange decoration-2 underline-offset-4" : ""}`}>{f.score} / 5</td>
                      <td className="px-3 py-2.5 text-right tabular-nums text-body">{f.roleScore}</td>
                      <td className="px-5 py-2.5 text-right text-[13px] text-body">{f.confidence}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <p className="border-t border-line bg-cream/60 px-5 py-3 text-[13px] text-body">In arancio i fattori sotto il profilo richiesto dal ruolo. Lettura del funzionamento attuale in questo contesto: non è un test, non è una diagnosi, non è una previsione.</p>
          </Card>
        </div>
      ) : null}

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
        {evidence.length > 0 ? (
          <Card title="Evidenze principali" flush>
            <ul className="divide-y divide-line">
              {evidence.map((e) => (
                <li key={e.text} className="flex gap-3 px-5 py-3.5">
                  <CodeTag code={e.code} className="mt-0.5 shrink-0 self-start" />
                  <div>
                    <p className="text-[14px] leading-snug">{e.text}</p>
                    <p className="mt-1 text-[12px] text-body">
                      {e.factor} · {e.source}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        ) : (
          <Card title="Evidenze principali">
            <p className="flex items-center gap-2.5 text-[14px] text-body">
              <Icon d={icons.lock} className="h-4 w-4" />
              Visibili dopo la firma dello psicologo.
            </p>
          </Card>
        )}

        <Card title="Colloqui" flush>
          <ul className="divide-y divide-line">
            {interviews.map((i) => (
              <li key={i.who + i.date} className="flex items-start gap-3 px-5 py-3.5">
                <span className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${i.done ? "bg-lavender text-violet" : "bg-cream-2 text-body"}`}>
                  <Icon d={i.done ? icons.check : icons.clock} className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-[14px] font-medium">{i.who}</p>
                  <p className="text-[12px] text-body">
                    {formatDate(i.date)} · {i.done ? `${i.minutes} min` : `previsto, ${i.minutes} min`}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </>
  );
}
