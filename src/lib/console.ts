import { cache } from "react";
import { query, read } from "./api";
import type { AreaStatus, DealStage, Product } from "./admin";

// Le letture della console dal server Armeria. I tipi ricalcano i DTO del server (stessi nomi dei campi).

export type Psychologist = { id: string; name: string; short: string };
export type Contact = { name: string; role: string; email: string };

export type Deal = {
  id: string;
  companyId: string;
  stage: DealStage;
  interest: Product[];
  note: string | null;
  contractEnd: string | null;
  updated: string;
  canOpenAreas: boolean;
};

export type Company = { id: string; name: string; short: string; sector: string; contact: Contact; deal: Deal | null; areasCount: number; created: string };

export type Area = {
  id: string;
  companyId: string;
  companyName: string;
  dealId: string;
  name: string;
  products: Product[];
  status: AreaStatus;
  referent: Psychologist;
  contractLabel: string | null;
  created: string;
  assessments: number;
  usersCount: number;
};

export type Activity = { id: number; date: string; who: string; text: string; companyId: string | null; areaId: string | null };

export type CompanyDetail = Omit<Company, "deal" | "areasCount"> & { deals: Deal[]; areas: Area[]; activity: Activity[]; updated: string };

export type AreaRole = { name: string; note: string };

/** `active` = ha scelto la password dal link d'invito */
export type AreaUser = { userId: string; areaId: string; name: string; email: string; role: string; lastAccess: string | null; active: boolean };

/** Il server restituisce l'area con utenti e ruoli allo stesso livello */
export type AreaDetail = Area & { users: AreaUser[]; roles: AreaRole[] };

export const getCompanies = cache(() => read<Company[]>("staff", "/companies/v0/list"));
export const getCompany = cache((id: string) => read<CompanyDetail>("staff", `/companies/v0/detail${query({ id })}`));
export const getAreas = cache((companyId?: string) => read<Area[]>("staff", `/areas/v0/list${query({ companyId })}`));
export const getArea = cache((id: string) => read<AreaDetail>("staff", `/areas/v0/detail${query({ id })}`));
export const getRoles = cache(() => read<AreaRole[]>("staff", "/areas/v0/roles"));
export const getActivity = cache((params: { companyId?: string; areaId?: string; limit?: number } = {}) =>
  read<Activity[]>("staff", `/activity/v0/list${query(params)}`),
);

/** Gli psicologi che possono fare da referente di un'area */
export const getPsychologists = cache(() => read<Psychologist[]>("staff", "/areas/v0/psychologists"));

/** Date del server: "2026-11-19" (giorno) o ISO completo con ora (timestamp, mostrato all'ora italiana) */
export function formatDay(value: string, { year = true }: { year?: boolean } = {}) {
  const date = new Date(value.length === 10 ? value + "T12:00:00" : value);
  return date.toLocaleDateString("it-IT", { day: "numeric", month: "short", year: year ? "numeric" : undefined, timeZone: "Europe/Rome" });
}

export function formatMoment(value: string) {
  return new Date(value).toLocaleString("it-IT", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Europe/Rome" });
}
