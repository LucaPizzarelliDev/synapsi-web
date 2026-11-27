"use server";

import { refresh } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { write, type ActionResult } from "./api";
import type { AreaDetail, AreaUser, CompanyDetail, Deal } from "./console";

// Le scritture della console. Ogni action rilegge la sessione (in `write`) e il server registra l'autore nel registro.

export type ConsoleState = { error?: string; done?: string; inviteLink?: string; inviteFor?: string };

/** Il server spiega l'errore con un codice: qui diventa una frase per chi usa la console */
function message(res: Extract<ActionResult<unknown>, { ok: false }>) {
  switch (res.code) {
    case "DEAL_NOT_WON":
      return "Si possono aprire aree solo per una trattativa vinta.";
    case "DEAL_HAS_AREAS":
      return "La trattativa ha aree aperte nel portale: sospendi le aree invece di cambiare fase.";
    case "RESOURCE_ALREADY_EXISTS":
      return "Esiste già: controlla sigla, nome dell'area o email.";
    case "ALREADY_ACTIVE":
      return "Questa persona ha già scelto la sua password: non serve un nuovo invito.";
    case "RESOURCE_NOT_FOUND":
      return "Non trovato: forse è stato appena rimosso. Ricarica la pagina.";
    case "CONSTRAINT_VIOLATION":
    case "BAD_REQUEST":
      return "Alcuni dati non sono validi: controlla i campi e riprova.";
    default:
      return "Non è stato possibile salvare. Riprova fra poco.";
  }
}

const text = (form: FormData, name: string) => String(form.get(name) ?? "").trim();
const optional = (form: FormData, name: string) => text(form, name) || null;

/** Il link d'invito punta a questo stesso sito, qualunque sia l'indirizzo da cui si usa la console */
async function inviteLink(token: string) {
  const h = await headers();
  const proto = h.get("x-forwarded-proto") ?? "http";
  return `${proto}://${h.get("host")}/portal/activate?token=${encodeURIComponent(token)}`;
}

/** "Stabilimento di Brescia" -> "stabilimento-di-brescia" */
function slug(value: string) {
  return value
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function createCompany(_prev: ConsoleState, form: FormData): Promise<ConsoleState> {
  const res = await write<CompanyDetail>("staff", "/companies/v0/create", {
    name: text(form, "name"),
    short: text(form, "short").toUpperCase(),
    sector: text(form, "sector"),
    contact: { name: text(form, "contactName"), role: text(form, "contactRole"), email: text(form, "contactEmail").toLowerCase() },
    deal: { stage: text(form, "stage"), interest: form.getAll("interest").map(String), note: optional(form, "note") },
  });
  if (!res.ok) return { error: message(res) };
  redirect(`/admin/companies/${res.data.id}`);
}

export async function updateCompany(id: string, _prev: ConsoleState, form: FormData): Promise<ConsoleState> {
  const res = await write<CompanyDetail>("staff", "/companies/v0/update", {
    id,
    name: text(form, "name"),
    short: text(form, "short").toUpperCase(),
    sector: text(form, "sector"),
    contact: { name: text(form, "contactName"), role: text(form, "contactRole"), email: text(form, "contactEmail").toLowerCase() },
  });
  if (!res.ok) return { error: message(res) };
  refresh();
  return { done: "Dati aggiornati." };
}

/** Nuova trattativa per un'azienda che non ne ha una aperta (es. dopo una persa) */
export async function createDeal(companyId: string, _prev: ConsoleState, form: FormData): Promise<ConsoleState> {
  const res = await write<Deal>("staff", "/deals/v0/create", {
    companyId,
    stage: text(form, "stage"),
    interest: form.getAll("interest").map(String),
    note: optional(form, "note"),
  });
  if (!res.ok) return { error: message(res) };
  refresh();
  return { done: "Trattativa aperta." };
}

export async function changeDealStage(dealId: string, _prev: ConsoleState, form: FormData): Promise<ConsoleState> {
  const res = await write<Deal>("staff", "/deals/v0/change-stage", {
    dealId,
    stage: text(form, "stage"),
    note: optional(form, "note"),
    contractEnd: optional(form, "contractEnd"),
  });
  if (!res.ok) return { error: message(res) };
  refresh();
  return { done: `Fase aggiornata: ${text(form, "stage")}.` };
}

export async function createArea(_prev: ConsoleState, form: FormData): Promise<ConsoleState> {
  const companyId = text(form, "companyId");
  const name = text(form, "name");
  const products = form.getAll("products").map(String);
  if (products.length === 0) return { error: "Scegli almeno un prodotto." };

  const res = await write<AreaDetail>("staff", "/areas/v0/create", {
    // L'id compare negli indirizzi e nel registro: azienda + nome, come «ome-plant»
    id: `${companyId}-${slug(name)}`.slice(0, 60),
    companyId,
    name,
    products,
    referentId: text(form, "referentId"),
    status: "In configurazione",
  });
  if (!res.ok) return { error: message(res) };
  redirect(`/admin/areas/${res.data.id}`);
}

export async function changeAreaStatus(id: string, _prev: ConsoleState, form: FormData): Promise<ConsoleState> {
  const res = await write<AreaDetail>("staff", "/areas/v0/update", { id, status: text(form, "status") });
  if (!res.ok) return { error: message(res) };
  refresh();
  return { done: `Stato aggiornato: ${text(form, "status")}.` };
}

export async function addAreaUser(areaId: string, _prev: ConsoleState, form: FormData): Promise<ConsoleState> {
  const name = text(form, "name");
  const res = await write<AreaUser & { inviteToken: string | null }>("staff", "/area-users/v0/add", {
    areaId,
    name,
    email: text(form, "email").toLowerCase(),
    role: text(form, "role"),
  });
  if (!res.ok) return { error: message(res) };
  refresh();
  // Chi ha già una password (è utente di un'altra area) entra subito, senza invito
  if (!res.data.inviteToken) return { done: `${name} aggiunto: ha già un accesso al portale e vedrà quest'area al prossimo login.` };
  return { done: `${name} aggiunto.`, inviteLink: await inviteLink(res.data.inviteToken), inviteFor: name };
}

export async function changeAreaRole(areaId: string, userId: string, _prev: ConsoleState, form: FormData): Promise<ConsoleState> {
  const res = await write<AreaUser>("staff", "/area-users/v0/change-role", { areaId, userId, role: text(form, "role") });
  if (!res.ok) return { error: message(res) };
  refresh();
  return { done: "Ruolo aggiornato." };
}

export async function removeAreaUser(areaId: string, userId: string): Promise<ConsoleState> {
  const res = await write("staff", "/area-users/v0/remove", { areaId, userId });
  if (!res.ok) return { error: message(res) };
  refresh();
  return { done: "Utente rimosso dall'area." };
}

export async function inviteAreaUser(areaId: string, userId: string, name: string): Promise<ConsoleState> {
  const res = await write<{ inviteToken: string }>("staff", "/area-users/v0/invite", { areaId, userId });
  if (!res.ok) return { error: message(res) };
  return { inviteLink: await inviteLink(res.data.inviteToken), inviteFor: name };
}
