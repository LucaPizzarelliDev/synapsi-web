import Link from "next/link";
import { Icon, icons } from "@/components/portal/icons";
import { ActionLink, Card, CardLink, DownloadLink, Initials, PageHeader, StageBadge, StageTrack, Stat } from "@/components/portal/ui";
import { formatDate } from "@/lib/portal";
import { getPortal } from "@/lib/portal-area";
import { getOverview } from "@/lib/portal-data";

// I conteggi valgono per tutti i ruoli; gli elenchi con nomi e documenti arrivano dal server già filtrati per ruolo,
// e qui i riquadri delle sezioni che il ruolo non apre non compaiono proprio
export default async function PanoramicaPage() {
  const [{ me, area }, o] = await Promise.all([getPortal(), getOverview()]);
  const can = (s: (typeof area.sections)[number]) => area.sections.includes(s);
  const { client, nextInterview: next, active, latestReports: latest, latestCheckup: checkup, activity } = o;
  const showActive = can("people") && active.length > 0;
  const showLatest = can("reports") && latest.length > 0;
  const showCheckup = can("organization") && checkup;
  // Il registro nomina persone e assessment: lo vede solo chi può aprire le schede delle persone
  const showActivity = can("people") && activity.length > 0;

  return (
    <>
      <PageHeader
        eyebrow={client.contract}
        title={`Ciao, ${me.name.split(" ")[0]}`}
        lead={`Lo stato dei lavori per ${client.name}: assessment in corso, report consegnati e prossimi colloqui.`}
        actions={can("reports") && <ActionLink href="/portal/reports" variant="solid">Tutti i report</ActionLink>}
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1.45fr_1fr_1fr_1fr]">
        {/* In evidenza: la prossima cosa che succede */}
        <section aria-label="Prossimo colloquio" className="rounded-xl bg-night p-5 text-white sm:col-span-2 xl:col-span-1">
          <p className="flex items-center gap-2 text-[13px] font-medium text-white/70">
            <Icon d={icons.clock} className="h-4 w-4" />
            Prossimo colloquio
          </p>
          {next ? (
            <>
              <p className="font-semibold tracking-[-0.01em] mt-4 text-[34px] leading-none">{formatDate(next.date).replace(/ \d{4}$/, "")}</p>
              <p className="mt-3 text-[15px] font-medium">{next.person}</p>
              <p className="text-[13px] text-white/70">
                {next.who !== next.person && `${next.who} · `}
                {next.minutes} min
              </p>
            </>
          ) : (
            <p className="mt-4 text-[15px] text-white/80">Nessun colloquio in calendario.</p>
          )}
        </section>
        <Stat tone="bg-ps" icon={icons.people} label="Assessment in corso" value={o.activeAssessments} note={`${o.deliveredAssessments} già consegnati`} />
        <Stat tone="bg-ac" icon={icons.doc} label="Report disponibili" value={o.reportsAvailable} note="Firmati dallo psicologo" />
        <Stat tone="bg-ob" icon={icons.check} label="Colloqui svolti" value={o.interviewsDone} note="Dall'inizio del contratto" />
      </div>

      {(showActive || showLatest) && (
        <div className={`mt-6 grid gap-6 ${showActive && showLatest ? "xl:grid-cols-[1.5fr_1fr]" : ""}`}>
          {showActive && (
            <Card title="Assessment in corso" action={<CardLink href="/portal/people">Vedi tutti</CardLink>} flush>
              <ul className="divide-y divide-line">
                {active.map((a) => (
                  <li key={a.id}>
                    <Link href={`/portal/people/${a.id}`} className="grid gap-3 px-5 py-4 transition-colors hover:bg-cream sm:grid-cols-[1fr_200px] sm:items-center">
                      <span className="flex items-center gap-3">
                        <Initials name={a.name} />
                        <span>
                          <span className="block text-[15px] font-medium">{a.name}</span>
                          <span className="block text-[13px] text-body">
                            {a.role} · {a.department}
                          </span>
                        </span>
                      </span>
                      <span className="flex flex-col gap-2">
                        <span className="flex items-center justify-between gap-2">
                          <StageBadge stage={a.stage} />
                          <span className="text-[12px] text-body">{a.psychologist.short}</span>
                        </span>
                        <StageTrack stage={a.stage} />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Card>
          )}

          {showLatest && (
            <Card title="Ultimi documenti" action={<CardLink href="/portal/reports">Archivio</CardLink>} flush>
              <ul className="divide-y divide-line">
                {latest.map((r) => (
                  <li key={r.id} className="flex items-center gap-3 px-5 py-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-lavender text-violet">
                      <Icon d={icons.doc} />
                    </span>
                    <Link href={`/portal/reports/${r.id}`} className="min-w-0 flex-1 hover:text-violet">
                      <span className="block truncate text-[14px] font-medium">{r.title}</span>
                      <span className="block text-[12px] text-body">
                        {r.product} · {r.kind} · {formatDate(r.date)}
                      </span>
                    </Link>
                    <DownloadLink id={r.id} label="PDF" variant="ghost" />
                  </li>
                ))}
              </ul>
            </Card>
          )}
        </div>
      )}

      {(showCheckup || showActivity) && (
        <div className={`mt-6 grid gap-6 ${showCheckup && showActivity ? "xl:grid-cols-[1fr_1.5fr]" : ""}`}>
          {showCheckup && (
            <Card title="Check-up organizzativo">
              <p className="text-[13px] text-body">Ultimo consegnato</p>
              <p className="font-semibold tracking-[-0.01em] mt-0.5 text-[20px]">{checkup.label}</p>
              <dl className="mt-4 grid grid-cols-3 gap-3">
                {[
                  ["Reparti", checkup.departments, "bg-ob"],
                  ["Colloqui", checkup.interviews, "bg-ps"],
                  ["Criteri", 12, "bg-ac"],
                ].map(([k, v, bg]) => (
                  <div key={k} className={`rounded-xl p-3.5 ${bg}`}>
                    <dt className="text-[11px] font-semibold text-ink/70">{k}</dt>
                    <dd className="font-semibold tracking-[-0.01em] mt-3 text-[32px] leading-none">{v}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4 flex flex-wrap gap-2">
                <ActionLink href="/portal/organization">Apri la mappa</ActionLink>
                {can("reports") && <DownloadLink id={checkup.id} />}
              </div>
            </Card>
          )}

          {showActivity && (
            <Card title="Attività recente">
              <ol className="relative flex flex-col gap-4 border-l border-line pl-5">
                {activity.map((e) => (
                  <li key={e.id} className="relative">
                    <span className="absolute -left-[26px] top-1.5 h-2 w-2 rounded-full bg-violet ring-4 ring-white" aria-hidden="true" />
                    <p className="text-[14px]">{e.text}</p>
                    <p className="text-[12px] text-body">
                      {formatDate(e.date)} · {e.who}
                    </p>
                  </li>
                ))}
              </ol>
            </Card>
          )}
        </div>
      )}
    </>
  );
}
