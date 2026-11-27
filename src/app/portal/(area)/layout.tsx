import type { Metadata } from "next";
import { PortalShell } from "@/components/portal/Shell";
import { getAccount, getReports } from "@/lib/portal-data";
import { getPortal } from "@/lib/portal-area";

export const metadata: Metadata = {
  title: { default: "Portale clienti", template: "%s · Portale · Synapsi Analytics" },
  robots: { index: false, follow: false },
};

// Ogni pagina dipende da chi è collegato e dalla sua area: si rende alla richiesta, senza guscio statico
export const instant = false;

export default async function AreaLayout({ children }: LayoutProps<"/portal">) {
  const { me, area } = await getPortal();
  const [account, reports] = await Promise.all([getAccount(), area.sections.includes("reports") ? getReports() : Promise.resolve([])]);
  return (
    <PortalShell client={account.client} me={me} area={area} areas={me.areas} reportsCount={reports.length}>
      {children}
    </PortalShell>
  );
}
