"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ApiError, clearSession, loginPath, request, setSession, write, type Kind } from "./api";
import { areaCookie } from "./portal-area";

export type FormState = { error?: string; done?: string };

const home = { staff: "/admin", client: "/portal" } as const;

type Login = { token: string; expiresAt: string; user: { id: string; name: string; email: string; kind: Kind } };

export async function login(kind: Kind, _prev: FormState, form: FormData): Promise<FormState> {
  const email = String(form.get("email") ?? "").trim();
  const password = String(form.get("password") ?? "");
  if (!email || !password) return { error: "Inserite email e password." };

  let res: Login;
  try {
    res = await request<Login>("/auth/v0/login", { body: { email, password, kind } });
  } catch (e) {
    if (!(e instanceof ApiError)) throw e;
    if (e.status === 429) return { error: "Troppi tentativi sbagliati. Riprovate fra un quarto d'ora." };
    if (e.status === 401) return { error: "Email o password non corrette." };
    throw e;
  }
  await setSession(kind, res.token, res.expiresAt);

  // Dopo il login si torna alla pagina richiesta, ma solo dentro la stessa area del sito (niente redirect esterni)
  const next = String(form.get("next") ?? "");
  redirect(next.startsWith(home[kind] + "/") || next === home[kind] ? next : home[kind]);
}

export async function logout(kind: Kind) {
  await clearSession(kind);
  if (kind === "client") (await cookies()).set(areaCookie, "", { httpOnly: true, sameSite: "lax", path: "/portal", maxAge: 0 });
  redirect(loginPath[kind]);
}

export async function switchArea(form: FormData) {
  (await cookies()).set(areaCookie, String(form.get("areaId") ?? ""), { httpOnly: true, sameSite: "lax", path: "/portal", maxAge: 60 * 60 * 24 * 365 });
  redirect("/portal");
}

export async function activate(_prev: FormState, form: FormData): Promise<FormState> {
  const token = String(form.get("token") ?? "");
  const password = String(form.get("password") ?? "");
  if (password.length < 10) return { error: "La password deve avere almeno 10 caratteri." };
  if (password !== form.get("confirm")) return { error: "Le due password non coincidono." };

  try {
    await request("/auth/v0/activate", { body: { token, password } });
  } catch (e) {
    if (!(e instanceof ApiError)) throw e;
    if (e.status === 404) return { error: "L'invito è scaduto o è già stato usato. Chiedete un nuovo invito al vostro amministratore." };
    return { error: e.message };
  }
  redirect("/portal/login?activated=1");
}

export async function changePassword(kind: Kind, _prev: FormState, form: FormData): Promise<FormState> {
  const currentPassword = String(form.get("current") ?? "");
  const newPassword = String(form.get("password") ?? "");
  if (newPassword.length < 10) return { error: "La nuova password deve avere almeno 10 caratteri." };
  if (newPassword !== form.get("confirm")) return { error: "Le due password non coincidono." };

  const res = await write(kind, "/auth/v0/change-password", { currentPassword, newPassword });
  if (!res.ok) return { error: res.status === 400 ? "La password attuale non è corretta." : "Non è stato possibile aggiornare la password." };
  return { done: "Password aggiornata." };
}
