// Costanti della console superadmin; i dati arrivano dal server Armeria (src/lib/console.ts).
// Il flusso è a cascata: azienda → trattativa → (solo se vinta) area nel portale → utenti e ruoli di quell'area.

export const products = ["Viseria", "Prismia", "Chimeria", "Iridium", "Sport"] as const;
export type Product = (typeof products)[number];

/** Lo stesso colore dei servizi sul sito */
export const productBg: Record<Product, string> = {
  Viseria: "bg-ob",
  Prismia: "bg-ps",
  Chimeria: "bg-ac",
  Iridium: "bg-ip",
  Sport: "bg-sand",
};

export const dealStages = ["Primo contatto", "Proposta inviata", "Trattativa", "Vinta", "Persa"] as const;
export type DealStage = (typeof dealStages)[number];

/** Solo una trattativa vinta permette di aprire aree nel portale */
export const canOpenAreas = (stage: DealStage) => stage === "Vinta";

/** Un'area si prepara «In configurazione»; i clienti possono entrare solo quando è «Attiva» */
export const areaStatuses = ["In configurazione", "Attiva", "Sospesa"] as const;
export type AreaStatus = (typeof areaStatuses)[number];
