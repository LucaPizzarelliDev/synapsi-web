"use client";

import { useActionState } from "react";
import { areaStatuses, type AreaStatus } from "@/lib/admin";
import { changeAreaStatus, type ConsoleState } from "@/lib/console-actions";
import { FormMessage } from "./ui";

const hint: Record<AreaStatus, string> = {
  "In configurazione": "Si preparano prodotti e utenti: i clienti non possono ancora entrare.",
  Attiva: "Gli utenti dell'area entrano nel portale.",
  Sospesa: "Nessuno entra; dati e report restano conservati.",
};

/** Lo stato decide se i clienti possono entrare: il login del portale accetta solo aree attive */
export function AreaStatusForm({ areaId, status }: { areaId: string; status: AreaStatus }) {
  const [state, action, pending] = useActionState<ConsoleState, FormData>(changeAreaStatus.bind(null, areaId), {});
  return (
    <div>
      <p className="text-[13px] text-body">{hint[status]}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {areaStatuses
          .filter((s) => s !== status)
          .map((s) => (
            <form key={s} action={action}>
              <input type="hidden" name="status" value={s} />
              <button
                type="submit"
                disabled={pending}
                className={`inline-flex min-h-9 items-center rounded-full px-3.5 text-[13px] font-medium transition-colors disabled:opacity-60 ${
                  s === "Attiva" ? "bg-violet text-white hover:bg-violet-dark" : "bg-cream text-ink hover:bg-cream-2"
                }`}
              >
                {s === "Attiva" ? "Attiva l'area" : s === "Sospesa" ? "Sospendi" : "Rimetti in configurazione"}
              </button>
            </form>
          ))}
      </div>
      <FormMessage state={state} />
    </div>
  );
}
