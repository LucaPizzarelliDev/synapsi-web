import { AdminShell } from "@/components/admin/Shell";
import { getMe } from "@/lib/api";
import { getAreas, getCompanies } from "@/lib/console";

// Ogni pagina della console dipende da chi è collegato: si rende alla richiesta, senza guscio statico
export const instant = false;

export default async function ConsoleLayout({ children }: LayoutProps<"/admin">) {
  const [me, companies, areas] = await Promise.all([getMe("staff"), getCompanies(), getAreas()]);
  return (
    <AdminShell me={me} counts={{ companies: companies.length, areas: areas.length }}>
      {children}
    </AdminShell>
  );
}
