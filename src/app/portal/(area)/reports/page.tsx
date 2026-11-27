import type { Metadata } from "next";
import { ReportTable } from "@/components/portal/ReportTable";
import { PageHeader } from "@/components/portal/ui";
import { requireSection } from "@/lib/portal-area";
import { getReports } from "@/lib/portal-data";

export const metadata: Metadata = { title: "Report e documenti" };

export default async function ReportPage() {
  await requireSection("reports");
  const reports = await getReports();
  return (
    <>
      <PageHeader
        eyebrow="Archivio"
        title="Report e documenti"
        lead="Tutti i documenti consegnati, firmati dallo psicologo responsabile. Ogni download viene registrato per la tracciabilità."
      />
      <ReportTable reports={reports} />
    </>
  );
}
