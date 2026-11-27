import type { Metadata } from "next";
import { NewAreaForm } from "@/components/admin/NewAreaForm";
import { PageHeader } from "@/components/portal/ui";
import { getCompanies, getPsychologists } from "@/lib/console";

export const metadata: Metadata = { title: "Nuova area" };

export default async function NuovaAreaPage({ searchParams }: PageProps<"/admin/areas/new">) {
  const [{ company }, companies, psychologists] = await Promise.all([searchParams, getCompanies(), getPsychologists()]);
  // Si possono aprire aree solo per le aziende con la trattativa vinta (il server lo ricontrolla)
  const clients = companies.filter((c) => c.deal?.canOpenAreas);
  return (
    <>
      <PageHeader
        eyebrow="Console superadmin"
        title="Nuova area"
        lead="Un'area si apre per un'azienda con la trattativa vinta. Scegli prodotti e psicologo referente; gli utenti e i loro ruoli si aggiungono poi dentro l'area."
      />
      {/* L'azienda può arrivare già scelta dalla sua scheda (?company=…) */}
      <NewAreaForm clients={clients} psychologists={psychologists} preset={typeof company === "string" ? company : undefined} />
    </>
  );
}
