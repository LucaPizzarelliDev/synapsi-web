import { cache } from "react";
import type { Psychologist } from "./console";
import type { Stage } from "./portal";
import { portalRead } from "./portal-area";

// Le letture del portale dal server Armeria, sempre nell'area corrente. I tipi ricalcano i DTO del server.

export type Contact = { name: string; role: string; email: string };

export type Client = {
  areaId: string;
  areaName: string;
  companyId: string;
  name: string;
  short: string;
  sector: string;
  contract: string;
  products: string[];
  referent: Psychologist;
  user: Contact | null;
};

/** Viseria: un assessment = una persona letta nel suo ruolo, dal colloquio con il committente alla Scouting Card firmata */
export type Assessment = {
  id: string;
  name: string;
  role: string;
  department: string;
  stage: Stage;
  started: string;
  /** Solo quando lo psicologo ha firmato: prima punteggi ed evidenze non sono restituiti */
  delivered: string | null;
  psychologist: Psychologist;
  /** Assetto di sostenibilità: lettura temporanea, senza punteggio */
  profile: string | null;
  /** Indice globale di validità del colloquio, 0–100 */
  vgi: number | null;
  interviewsDone: number;
  interviewsTotal: number;
};

/** Ogni documento è firmato dallo psicologo responsabile; il server restituisce solo quelli che il ruolo può vedere */
export type Report = {
  id: string;
  title: string;
  product: "Viseria" | "Prismia" | "Chimeria" | "Iridium";
  kind: string;
  subject: string;
  date: string;
  pages: number;
  signedBy: Psychologist;
  assessmentId: string | null;
  cycleId: string | null;
};

/** I sette fattori di Viseria nell'ordine dei punteggi: `score` è vuoto finché il report non è consegnato, `roleScore` è il profilo richiesto dal ruolo */
export type FactorScore = { id: string; name: string; question: string; score: number | null; confidence: "Alta" | "Media" | "Bassa" | null; roleScore: number };
export type Interview = { who: string; date: string; minutes: number; done: boolean };
/** Ogni conclusione rimanda a un episodio: il codice (OB osservato, PS schema, AC competenza, IP ipotesi) e la fonte nell'intervista */
export type Evidence = { code: "OB" | "PS" | "AC" | "IP"; factor: string; text: string; source: string };

/** Il server restituisce l'assessment con il dettaglio allo stesso livello */
export type AssessmentDetail = Assessment & {
  verdict: string | null;
  factors: FactorScore[];
  interviews: Interview[];
  evidence: Evidence[];
  reports: Report[];
};

export type PrismiaCycle = {
  id: string;
  person: string;
  role: string;
  stage: string;
  stageIndex: number;
  stages: string[];
  sources: { source: string; collected: number; planned: number }[];
  /**
   * Prismia: il ciclo appartiene alla persona. L'HR vede card e piano solo con il suo consenso scritto; il capo non ha accesso.
   * Il server applica la regola: senza consenso `documents` contiene solo ciò che la persona ha lasciato condividere.
   */
  consentHR: boolean;
  psychologist: Psychologist;
  followUp: string | null;
  /** Sotto le tre interviste ai collaboratori la loro voce non viene restituita, per proteggerne l'anonimato */
  collaboratorsBelowThreshold: boolean;
  documents: Report[];
};

/** `date` è la consegna: vuota finché il check-up è pianificato o in corso */
export type Checkup = { id: string; label: string; status: string; date: string | null; interviews: number; departments: number };
/** `date` è un istante (ISO con fuso), non un giorno */
export type Activity = { id: number; date: string; who: string; text: string };

export type Overview = {
  client: Client;
  activeAssessments: number;
  deliveredAssessments: number;
  reportsAvailable: number;
  interviewsDone: number;
  nextInterview: { assessmentId: string; person: string; who: string; date: string; minutes: number } | null;
  active: Assessment[];
  latestReports: Report[];
  latestCheckup: Checkup | null;
  activity: Activity[];
};

/** `lastAccess` null = non è mai entrato; `active` = ha scelto la password dal link d'invito */
export type AccountUser = { userId: string; name: string; email: string; role: string; lastAccess: string | null; active: boolean };
export type Account = { client: Client; users: AccountUser[]; roles: { name: string; note: string }[] };

export const getOverview = cache(() => portalRead<Overview>("overview"));
export const getAccount = cache(() => portalRead<Account>("account"));
export const getPeople = cache(() => portalRead<Assessment[]>("people/list"));
export const getPerson = cache((id: string) => portalRead<AssessmentDetail>("people/detail", { id }));
export const getManagers = cache(() => portalRead<PrismiaCycle[]>("managers/list"));
export const getOrganization = cache(() => portalRead<{ checkups: Checkup[]; reports: Report[] }>("organization/list"));
export const getReports = cache((product?: string) => portalRead<Report[]>("reports/list", { product }));
export const getReport = cache((id: string) => portalRead<Report>("reports/detail", { id }));
