"use client";

import { useActionState } from "react";
import { activate, type FormState } from "@/lib/auth-actions";

/** Primo accesso: chi è stato invitato sceglie la propria password */
export function ActivateForm({ token, email }: { token: string; email: string }) {
  const [state, action, pending] = useActionState<FormState, FormData>(activate, {});
  const field = "h-12 w-full rounded-xl bg-white px-4 text-[15px] ring-1 ring-inset ring-line transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-violet";
  return (
    <form action={action} className="flex flex-col gap-4">
      <input type="hidden" name="token" value={token} />
      {/* Per i gestori di password: l'account a cui appartiene la nuova password */}
      <input type="email" name="email" value={email} autoComplete="username" readOnly hidden />
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-[14px] font-medium">
          Nuova password
        </label>
        <input id="password" name="password" type="password" autoComplete="new-password" minLength={10} required aria-describedby="password-hint" className={field} />
        <p id="password-hint" className="text-[13px] text-body">
          Almeno 10 caratteri.
        </p>
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="confirm" className="text-[14px] font-medium">
          Ripetete la password
        </label>
        <input id="confirm" name="confirm" type="password" autoComplete="new-password" minLength={10} required className={field} />
      </div>
      {state.error && (
        <p role="alert" className="rounded-xl border border-line bg-cream-2 px-4 py-3 text-[14px]">
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="mt-2 inline-flex h-12 items-center justify-center rounded-xl bg-violet text-[15px] font-medium text-white transition-colors hover:bg-violet-dark disabled:opacity-60"
      >
        {pending ? "Attivazione…" : "Attiva l'accesso"}
      </button>
    </form>
  );
}
