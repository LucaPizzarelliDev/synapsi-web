import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { sessionCookie } from "./api-cookies";

// Il browser non parla mai con il server Armeria: pagine e server action lo chiamano dal server Next,
// con il token di accesso salvato in un cookie httpOnly che il JavaScript della pagina non può leggere.
// Console (staff Synapsi) e portale (clienti) hanno sessioni separate, ognuna limitata al proprio percorso.

export type Kind = "staff" | "client";

export const loginPath = { staff: "/admin/login", client: "/portal/login" } as const;
const sessionPath = { staff: "/admin", client: "/portal" } as const;

/** Errore del server Armeria: `code` è il campo `status` della risposta (es. DEAL_NOT_WON) */
export class ApiError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export async function request<T>(path: string, { token, body }: { token?: string; body?: unknown } = {}): Promise<T> {
  const base = process.env.SYNAPSI_API_URL;
  if (!base) throw new Error("SYNAPSI_API_URL non è impostata: vedi .env.local");
  const headers: Record<string, string> = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(base + path, {
    method: body === undefined ? "GET" : "POST",
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
    cache: "no-store",
  });
  if (!res.ok) {
    // Gli errori del server hanno la forma {status, message, traceId}; un proxy davanti potrebbe rispondere in HTML
    const err = (await res.json().catch(() => null)) as { status?: string; message?: string } | null;
    throw new ApiError(res.status, err?.status ?? String(res.status), err?.message ?? res.statusText);
  }
  return res.json() as Promise<T>;
}

/** Query string senza i parametri vuoti */
export function query(params: Record<string, string | number | undefined>) {
  const q = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "") q.set(k, String(v));
  const s = q.toString();
  return s ? `?${s}` : "";
}

export async function getToken(kind: Kind) {
  return (await cookies()).get(sessionCookie[kind])?.value;
}

export async function setSession(kind: Kind, token: string, expiresAt: string) {
  (await cookies()).set(sessionCookie[kind], token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: sessionPath[kind],
    expires: new Date(expiresAt),
  });
}

export async function clearSession(kind: Kind) {
  // Scade subito, sullo stesso percorso con cui è stato creato (altrimenti il browser lo tiene)
  (await cookies()).set(sessionCookie[kind], "", { httpOnly: true, sameSite: "lax", path: sessionPath[kind], maxAge: 0 });
}

/**
 * Lettura per le pagine: senza sessione, o con un token scaduto o revocato, si torna al login;
 * un id che non esiste (o di un'area non propria, il server risponde allo stesso modo) è un 404,
 * e così una risorsa che il ruolo non può vedere (403): per quell'utente non esiste.
 */
export async function read<T>(kind: Kind, path: string): Promise<T> {
  const token = await getToken(kind);
  if (!token) redirect(loginPath[kind]);
  try {
    return await request<T>(path, { token });
  } catch (e) {
    if (e instanceof ApiError && e.status === 401) redirect(`${loginPath[kind]}?expired=1`);
    if (e instanceof ApiError && (e.status === 404 || e.status === 403)) notFound();
    throw e;
  }
}

/** `error` è il messaggio del server (in inglese, per i log); il modulo mostra un testo italiano scelto da `code` */
export type ActionResult<T = undefined> = { ok: true; data: T } | { ok: false; status: number; code: string; error: string };

/**
 * Scrittura per le server action: la sessione è riletta qui, non presa dal client.
 * Gli errori di dominio (409, 400...) tornano al modulo come messaggio da mostrare.
 */
export async function write<T>(kind: Kind, path: string, body: unknown): Promise<ActionResult<T>> {
  const token = await getToken(kind);
  if (!token) redirect(loginPath[kind]);
  try {
    const res = await request<{ ok: boolean; data: T; message: string }>(path, { token, body });
    return { ok: true, data: res.data };
  } catch (e) {
    if (!(e instanceof ApiError)) throw e;
    if (e.status === 401) redirect(`${loginPath[kind]}?expired=1`);
    return { ok: false, status: e.status, code: e.code, error: e.message };
  }
}

export type Section = "people" | "managers" | "organization" | "reports";

export type MeArea = {
  id: string;
  name: string;
  companyId: string;
  companyName: string;
  role: string;
  status: string;
  products: string[];
  /** Le sezioni del portale che il ruolo può aprire in quest'area */
  sections: Section[];
};

export type Me = { id: string; name: string; email: string; kind: Kind; role: string | null; areas: MeArea[] };

/** Chi è collegato: una sola chiamata per richiesta, anche se la chiedono layout e pagina */
export const getMe = cache((kind: Kind) => read<Me>(kind, "/auth/v0/me"));
