import type { Metadata } from "next";
import { PeopleTable } from "@/components/portal/PeopleTable";
import { PageHeader } from "@/components/portal/ui";
import { getPortal, requireSection } from "@/lib/portal-area";
import { getPeople, getReports } from "@/lib/portal-data";

export const metadata: Metadata = { title: "Persone" };

export default async function PersonePage() {
  await requireSection("people");
  const { area } = await getPortal();
  const [people, reports] = await Promise.all([getPeople(), area.sections.includes("reports") ? getReports() : []]);
  return (
    <>
      <PageHeader
        eyebrow="Viseria"
        title="Persone"
        lead="Gli assessment individuali richiesti, con la fase in cui si trovano. Il report diventa scaricabile solo dopo la revisione e la firma dello psicologo."
      />
      <PeopleTable people={people} reports={reports} />
    </>
  );
}
