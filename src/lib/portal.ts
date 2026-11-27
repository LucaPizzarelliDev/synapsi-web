// Costanti e formattazione del portale, senza dati: assessment, report e utenti arrivano dal server Armeria
// (src/lib/portal-data.ts). Il file resta importabile dai componenti client.

export const stages = ["Pianificato", "Colloqui", "Codifica", "Revisione", "Consegnato"] as const;
export type Stage = (typeof stages)[number];

/** Le date del server sono giorni ("2026-10-02") o istanti ISO con fuso: entrambi mostrati come giorno italiano */
export function formatDate(value: string) {
  const date = new Date(value.length === 10 ? value + "T12:00:00" : value);
  return date.toLocaleDateString("it-IT", { day: "numeric", month: "short", year: "numeric", timeZone: "Europe/Rome" });
}

/** Ultimo accesso al portale, come lo scrive una persona: "Oggi", "Ieri", "3 giorni fa", poi la data */
export function formatLastAccess(value: string | null) {
  if (!value) return "Mai";
  const day = (d: Date) => d.toLocaleDateString("en-CA", { timeZone: "Europe/Rome" });
  const days = Math.round((Date.parse(day(new Date())) - Date.parse(day(new Date(value)))) / 86_400_000);
  if (days <= 0) return "Oggi";
  if (days === 1) return "Ieri";
  if (days < 7) return `${days} giorni fa`;
  return formatDate(value);
}
