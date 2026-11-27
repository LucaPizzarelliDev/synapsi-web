"use client";

import { useActionState, useState } from "react";
import { Icon, icons } from "@/components/portal/icons";
import { Initials, surface } from "@/components/portal/ui";
import { addAreaUser, changeAreaRole, inviteAreaUser, removeAreaUser, type ConsoleState } from "@/lib/console-actions";
import type { AreaRole, AreaUser } from "@/lib/console";
import { field, FormMessage } from "./ui";

/** `last` arriva già formattato dalla pagina («Mai» se non è mai entrato) */
export type AreaUserRow = AreaUser & { last: string };

/**
 * Il link d'invito si vede una volta sola: il server ne conserva solo l'impronta.
 * Lo staff lo copia e lo manda alla persona (oggi nessuna email parte in automatico).
 */
function InviteLink({ link, name }: { link: string; name: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div role="status" className="mt-3 rounded-[20px] bg-ob/60 p-4 text-[14px]">
      <p className="font-medium">Link di attivazione per {name}</p>
      <p className="mt-1 text-[13px] text-body">Mandalo tu alla persona: vale 7 giorni e una sola volta. Non lo rivedrai più; se si perde, crea un nuovo invito.</p>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <input readOnly value={link} aria-label="Link di attivazione" onFocus={(e) => e.currentTarget.select()} className={`${field} mt-0! min-w-0 flex-1 font-mono text-[12px]!`} />
        <button
          type="button"
          onClick={() => navigator.clipboard.writeText(link).then(() => setCopied(true))}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-night px-4 text-[13px] font-medium text-white hover:bg-violet-dark"
        >
          <Icon d={copied ? icons.check : icons.doc} className="h-4 w-4" />
          {copied ? "Copiato" : "Copia"}
        </button>
      </div>
    </div>
  );
}

function UserRow({ areaId, user, roles, suspended }: { areaId: string; user: AreaUserRow; roles: AreaRole[]; suspended: boolean }) {
  const [roleState, roleAction, rolePending] = useActionState<ConsoleState, FormData>(changeAreaRole.bind(null, areaId, user.userId), {});
  const [removeState, removeAction, removing] = useActionState<ConsoleState>(removeAreaUser.bind(null, areaId, user.userId), {});
  const [inviteState, inviteAction, inviting] = useActionState<ConsoleState>(inviteAreaUser.bind(null, areaId, user.userId, user.name), {});
  const [confirming, setConfirming] = useState(false);

  return (
    <li className="px-5 py-3.5">
      <div className="flex flex-wrap items-center gap-3">
        <Initials name={user.name} />
        <div className="min-w-0 flex-1">
          <p className="text-[14px] font-medium">{user.name}</p>
          <p className="truncate text-[13px] text-body">{user.email}</p>
        </div>
        <form action={roleAction}>
          <label className="sr-only" htmlFor={`role-${user.userId}`}>
            Ruolo di {user.name}
          </label>
          <select
            id={`role-${user.userId}`}
            name="role"
            defaultValue={user.role}
            disabled={rolePending || suspended}
            onChange={(e) => e.currentTarget.form?.requestSubmit()}
            className="h-8 rounded-full bg-lavender px-2.5 text-[12px] font-semibold text-violet-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-violet disabled:opacity-60"
          >
            {roles.map((r) => (
              <option key={r.name}>{r.name}</option>
            ))}
          </select>
          <noscript>
            <button type="submit" className="ml-1 text-[12px] underline">
              Salva
            </button>
          </noscript>
        </form>
        <span className={`w-28 text-right text-[12px] ${user.active ? "text-body" : "font-medium text-ink"}`}>{user.active ? user.last : "Invito in attesa"}</span>
      </div>

      <div className="mt-2 flex flex-wrap items-center justify-end gap-1.5 pl-12">
        {!user.active && !suspended && (
          <form action={inviteAction}>
            <button type="submit" disabled={inviting} className="inline-flex min-h-8 items-center rounded-full px-3 text-[13px] font-medium text-violet hover:bg-cream disabled:opacity-60">
              {inviting ? "Creazione…" : "Nuovo invito"}
            </button>
          </form>
        )}
        {confirming ? (
          <form action={removeAction} className="flex items-center gap-1.5">
            <span className="text-[13px] text-body">Togliere l&apos;accesso a quest&apos;area?</span>
            <button type="submit" disabled={removing} className="inline-flex min-h-8 items-center rounded-full bg-ip px-3 text-[13px] font-medium disabled:opacity-60">
              {removing ? "Rimozione…" : "Rimuovi"}
            </button>
            <button type="button" onClick={() => setConfirming(false)} className="inline-flex min-h-8 items-center rounded-full px-3 text-[13px] text-body hover:bg-cream">
              Annulla
            </button>
          </form>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className="inline-flex min-h-8 items-center rounded-full px-3 text-[13px] text-body hover:bg-cream">
            Rimuovi dall&apos;area
          </button>
        )}
      </div>

      <FormMessage state={roleState} />
      <FormMessage state={removeState} />
      <FormMessage state={inviteState} />
      {inviteState.inviteLink && <InviteLink link={inviteState.inviteLink} name={user.name} />}
    </li>
  );
}

/** Utenti dell'area: si creano qui e il ruolo vale solo per questa area */
export function AreaUsers({ areaId, areaName, users, roles, suspended }: { areaId: string; areaName: string; users: AreaUserRow[]; roles: AreaRole[]; suspended: boolean }) {
  const [adding, setAdding] = useState(false);
  const [state, action, pending] = useActionState<ConsoleState, FormData>(addAreaUser.bind(null, areaId), {});
  // Il primo utente di solito è l'amministratore del cliente
  const defaultRole = users.length ? (roles.find((r) => r.name.startsWith("HR"))?.name ?? roles[0]?.name) : roles[0]?.name;

  return (
    <section className={`overflow-hidden ${surface}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 pb-1 pt-4">
        <h2 className="text-[15px] font-semibold">Utenti di «{areaName}»</h2>
        {!suspended && !adding && (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-violet px-3.5 text-[14px] font-medium text-white transition-colors hover:bg-violet-dark"
          >
            <Icon d={icons.plus} className="h-4 w-4" />
            Aggiungi utente
          </button>
        )}
      </div>

      {adding && (
        <form key={state.inviteLink ?? state.done ?? "new"} action={action} className="mx-5 mt-3 rounded-[24px] bg-cream p-4">
          <div className="grid gap-3 md:grid-cols-[1fr_1fr_220px]">
            <label className="block text-[13px] font-medium">
              Nome e cognome
              <input name="name" required autoFocus className={field} autoComplete="off" />
            </label>
            <label className="block text-[13px] font-medium">
              Email aziendale
              <input name="email" required type="email" className={field} autoComplete="off" />
            </label>
            <label className="block text-[13px] font-medium">
              Ruolo in quest&apos;area
              <select name="role" defaultValue={defaultRole} className={field}>
                {roles.map((r) => (
                  <option key={r.name}>{r.name}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button type="submit" disabled={pending} className="inline-flex min-h-9 items-center rounded-full bg-violet px-3.5 text-[14px] font-medium text-white hover:bg-violet-dark disabled:opacity-60">
              {pending ? "Creazione…" : "Crea utente e link d'invito"}
            </button>
            <button type="button" onClick={() => setAdding(false)} className="inline-flex min-h-9 items-center rounded-full px-3.5 text-[14px] text-body hover:bg-white">
              Chiudi
            </button>
          </div>
        </form>
      )}

      <div className="mx-5">
        <FormMessage state={state} />
        {state.inviteLink && state.inviteFor && <InviteLink link={state.inviteLink} name={state.inviteFor} />}
      </div>

      {users.length ? (
        <ul className="mt-2 divide-y divide-line">
          {users.map((u) => (
            <UserRow key={u.userId} areaId={areaId} user={u} roles={roles} suspended={suspended} />
          ))}
        </ul>
      ) : (
        <p className="px-5 pb-5 pt-3 text-[14px] text-body">Nessun utente. Il primo di solito è l&apos;amministratore del cliente.</p>
      )}

      {suspended && <p className="border-t border-line px-5 py-3 text-[13px] text-body">Area sospesa: nessun utente può accedere e non se ne possono aggiungere.</p>}
    </section>
  );
}
