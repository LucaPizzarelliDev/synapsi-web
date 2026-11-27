import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { cache } from "react";
import { getMe, query, read, type Section } from "./api";

// Una persona può avere un ruolo in più aree (es. due stabilimenti): il portale ne mostra una alla volta.
// L'area scelta è solo una preferenza in un cookie; il server rifiuta comunque le aree di cui non si è membri.
export const areaCookie = "synapsi_area";

export const getPortal = cache(async () => {
  const me = await getMe("client");
  const chosen = (await cookies()).get(areaCookie)?.value;
  const area = me.areas.find((a) => a.id === chosen) ?? me.areas[0];
  // Il login rifiuta chi non ha aree attive; qui ci si arriva se l'area è stata sospesa durante la sessione
  if (!area) redirect("/portal/login?expired=1");
  return { me, area };
});

/** Lettura del portale, sempre dentro l'area corrente */
export async function portalRead<T>(path: string, params: Record<string, string | undefined> = {}) {
  const { area } = await getPortal();
  return read<T>("client", `/portal/v0/${path}${query({ areaId: area.id, ...params })}`);
}

/** Le sezioni che il ruolo non vede non esistono, per quell'utente: stessa risposta di un indirizzo sbagliato */
export async function requireSection(section: Section) {
  const { area } = await getPortal();
  if (!area.sections.includes(section)) notFound();
}
