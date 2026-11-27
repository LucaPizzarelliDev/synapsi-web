"use client";

import { useActionState } from "react";
import { changePassword, type FormState } from "@/lib/auth-actions";

const field = "h-11 w-full rounded-xl bg-white px-4 text-[15px] ring-1 ring-inset ring-line transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-violet";

/** Cambio password dal portale: serve quella attuale, la sessione resta aperta */
export function ChangePasswordForm({ email }: { email: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(changePassword.bind(null, "client"), {});
  return (
    <form action={action} className="flex flex-col gap-4">
      {/* Per i gestori di password: l'account a cui appartiene la nuova password */}
      <input type="email" name="email" value={email} autoComplete="username" readOnly hidden />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="current" className="text-[14px] font-medium">
          Password attuale
        </label>
        <input id="current" name="current" type="password" autoComplete="current-password" required className={field} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="new-password" className="text-[14px] font-medium">
          Nuova password
        </label>
        <input
          id="new-password"
          name="password"
          type="password"
          autoComplete="new-password"
          minLength={10}
          required
          aria-describedby="new-password-hint"
          className={field}
        />
        <p id="new-password-hint" className="text-[13px] text-body">
          Almeno 10 caratteri.
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirm" className="text-[14px] font-medium">
          Ripetete la nuova password
        </label>
        <input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={10} required className={field} />
      </div>
      {(state.error || state.done) && (
        <p role={state.error ? "alert" : "status"} className="rounded-xl border border-line bg-cream-2 px-4 py-3 text-[14px]">
          {state.error ?? state.done}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 items-center justify-center self-start rounded-xl bg-violet px-5 text-[14px] font-medium text-white transition-colors hover:bg-violet-dark disabled:opacity-60"
      >
        {pending ? "Aggiornamento…" : "Aggiorna la password"}
      </button>
    </form>
  );
}
