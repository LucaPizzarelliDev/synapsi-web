"use client";

import { useActionState } from "react";
import type { Kind } from "@/lib/api";
import { login, type FormState } from "@/lib/auth-actions";

/** Accesso a portale (clienti) e console (staff): stesso modulo, sessioni diverse */
export function LoginForm({ kind, next, dark = false }: { kind: Kind; next?: string; dark?: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(login.bind(null, kind), {});
  const field = `h-12 w-full rounded-xl px-4 text-[15px] ring-1 ring-inset transition-shadow focus:outline-none focus-visible:ring-2 ${
    dark ? "bg-white/[0.06] text-white ring-white/15 focus-visible:ring-ac" : "bg-white ring-line focus-visible:ring-violet"
  }`;
  return (
    <form action={action} className="flex flex-col gap-4">
      {next && <input type="hidden" name="next" value={next} />}
      <div className="flex flex-col gap-1.5">
        <label htmlFor="email" className="text-[14px] font-medium">
          {kind === "staff" ? "Email Synapsi" : "Email aziendale"}
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required className={field} />
      </div>
      <div className="flex flex-col gap-1.5">
        <label htmlFor="password" className="text-[14px] font-medium">
          Password
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={field} />
      </div>
      {state.error && (
        <p role="alert" className={`rounded-xl px-4 py-3 text-[14px] ${dark ? "bg-white/[0.08] text-white" : "border border-line bg-cream-2"}`}>
          {state.error}
        </p>
      )}
      <button
        type="submit"
        disabled={pending}
        className={`mt-2 inline-flex h-12 items-center justify-center rounded-xl text-[15px] font-medium transition-colors disabled:opacity-60 ${
          dark ? "bg-orange text-ink hover:bg-orange-dark" : "bg-violet text-white hover:bg-violet-dark"
        }`}
      >
        {pending ? "Accesso in corso…" : "Accedi"}
      </button>
    </form>
  );
}
