import type { Metadata } from "next";
import { Icon, icons } from "@/components/portal/icons";
import { Card, DownloadLink, PageHeader } from "@/components/portal/ui";
import { formatDate } from "@/lib/portal";
import { getPortal, requireSection } from "@/lib/portal-area";
import { getManagers } from "@/lib/portal-data";

export const metadata: Metadata = { title: "Manager" };

export default async function ManagerPage() {
  await requireSection("managers");
  const [{ area }, cycles] = await Promise.all([getPortal(), getManagers()]);
  const canDownload = area.sections.includes("reports");
  return (
    <>
      <PageHeader
        eyebrow="Prismia"
        title="Manager"
        lead="I cicli di feedback a intervista in corso. La card e il piano di sviluppo appartengono alla persona: li vedete solo se ha dato il consenso scritto. Il capo diretto non ha accesso."
      />

      <div className="flex flex-col gap-6">
        {cycles.length === 0 && (
          <Card>
            <p className="text-[14px] text-body">Nessun ciclo Prismia in quest’area.</p>
          </Card>
        )}
        {cycles.map((c) => {
          const current = c.stageIndex;
          const docs = c.documents;
          return (
            <Card key={c.id} title={`Ciclo ${c.person} · ${c.role}`} action={<span className="rounded-md bg-lavender px-2 py-0.5 text-[12px] font-medium text-violet-dark">{c.psychologist.short}</span>}>
              <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
                <div>
                  <p className="text-[13px] font-medium text-violet">Fase: {c.stage}</p>
                  <div className="mt-2 flex gap-1" role="img" aria-label={`Fase ${current + 1} di ${c.stages.length}: ${c.stage}`}>
                    {c.stages.map((s, i) => (
                      <span key={s} title={s} className={`h-2 flex-1 rounded-full ${i <= current ? "bg-violet" : "bg-line"}`} />
                    ))}
                  </div>
                  <p className="mt-4 inline-block rounded-xl bg-cream px-3 py-2 text-[13px] text-body">
                    fonti raccolte:{" "}
                    {c.sources.map((src, i) => (
                      <span key={src.source}>
                        {i > 0 && " · "}
                        {src.source} {src.collected}/{src.planned}
                      </span>
                    ))}
                  </p>
                  {c.collaboratorsBelowThreshold && (
                    <p className="mt-3 rounded-xl bg-ip px-4 py-3 text-[14px] leading-relaxed text-ink/80">
                      Collaboratori sotto la soglia di tre interviste: finché non si raggiunge, la loro voce non viene restituita.
                    </p>
                  )}
                  {c.followUp && <p className="mt-3 text-[14px] text-body">Follow-up previsto il {formatDate(c.followUp)}.</p>}
                </div>
                <div className="flex flex-col gap-2">
                  {docs.map((r) => (
                    <div key={r.id} className="flex items-center justify-between gap-3 rounded-xl bg-cream-2 px-3.5 py-2.5">
                      <span className="text-[14px]">
                        <span className="block font-medium">{r.kind}</span>
                        <span className="text-[12px] text-body">{formatDate(r.date)}</span>
                      </span>
                      {canDownload && <DownloadLink id={r.id} label="PDF" variant="ghost" />}
                    </div>
                  ))}
                  {!c.consentHR && (
                    <p className="flex items-start gap-2.5 rounded-xl bg-lavender px-3.5 py-3 text-[14px] leading-snug text-violet-dark">
                      <Icon d={icons.lock} className="mt-0.5 h-4 w-4 shrink-0" />
                      Card e piano di sviluppo sono della persona. Visibili all’HR solo con il suo consenso scritto.
                    </p>
                  )}
                  {docs.length === 0 && c.consentHR && <p className="text-[14px] text-body">Nessun documento ancora.</p>}
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <p className="mt-6 max-w-3xl text-[13px] leading-relaxed text-body">
        Prismia si usa per lo sviluppo, mai per decisioni retributive, di promozione o disciplinari. Le trascrizioni non lasciano mai il sistema.
      </p>
    </>
  );
}
