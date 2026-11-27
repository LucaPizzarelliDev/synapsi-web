"use client";

import Link from "next/link";
import { useState } from "react";
import { formatDate } from "@/lib/portal";
import type { Assessment, Report } from "@/lib/portal-data";
import { DownloadLink, Initials, StageBadge, StageTrack, surface } from "./ui";

const filters = ["Tutti", "In corso", "Consegnati"] as const;

/** `reports` è vuoto per i ruoli che non aprono l'archivio: per loro il link al PDF non compare */
export function PeopleTable({ people, reports }: { people: Assessment[]; reports: Report[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Tutti");
  const rows = people.filter((a) =>
    filter === "Tutti" ? true : filter === "Consegnati" ? a.stage === "Consegnato" : a.stage !== "Consegnato",
  );

  return (
    <section className={`overflow-hidden ${surface}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3.5">
        <div role="tablist" aria-label="Filtra assessment" className="flex flex-wrap gap-2">
          {filters.map((f) => (
            <button
              key={f}
              role="tab"
              type="button"
              aria-selected={filter === f}
              onClick={() => setFilter(f)}
              className={`min-h-9 rounded-lg px-3.5 text-[14px] font-medium transition-colors ${filter === f ? "bg-lilac ring-1 ring-inset ring-lilac-dark" : "bg-cream-2 hover:bg-sand"}`}
            >
              {f}
            </button>
          ))}
        </div>
        <p className="text-[13px] text-body">{rows.length} persone</p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[820px] text-left text-[14px]">
          <thead className="text-[12px] font-medium text-body">
            <tr className="border-b border-line">
              <th scope="col" className="px-5 py-3 font-semibold">Persona</th>
              <th scope="col" className="px-3 py-3 font-semibold">Stato</th>
              <th scope="col" className="w-[180px] px-3 py-3 font-semibold">Avanzamento</th>
              <th scope="col" className="px-3 py-3 font-semibold">Psicologo</th>
              <th scope="col" className="px-3 py-3 font-semibold">Avvio</th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">Report</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.map((a) => {
              const report = reports.find((r) => r.assessmentId === a.id);
              return (
                <tr key={a.id} className="transition-colors hover:bg-cream">
                  <td className="px-5 py-3.5">
                    <Link href={`/portal/people/${a.id}`} className="flex items-center gap-3">
                      <Initials name={a.name} />
                      <span>
                        <span className="block font-medium hover:underline">{a.name}</span>
                        <span className="block text-[13px] text-body">
                          {a.role} · {a.department}
                        </span>
                      </span>
                    </Link>
                  </td>
                  <td className="px-3 py-3.5">
                    <StageBadge stage={a.stage} />
                  </td>
                  <td className="px-3 py-3.5">
                    <StageTrack stage={a.stage} />
                  </td>
                  <td className="px-3 py-3.5 text-body">{a.psychologist.short}</td>
                  <td className="px-3 py-3.5 text-body">{formatDate(a.started)}</td>
                  <td className="px-5 py-3.5 text-right">
                    {report ? <DownloadLink id={report.id} label="PDF" variant="ghost" /> : <span className="text-[13px] text-body">Non ancora</span>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
