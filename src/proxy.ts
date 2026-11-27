import { NextResponse, type NextRequest } from "next/server";
import { sessionCookie } from "@/lib/api-cookies";

// Console e portale: senza cookie di sessione si va subito al login, con la pagina richiesta in `next`.
// È solo un filtro veloce: la verifica vera del token la fa il server Armeria a ogni chiamata.
const areas = [
  { prefix: "/admin", cookie: sessionCookie.staff, login: "/admin/login", open: ["/admin/login"] },
  { prefix: "/portal", cookie: sessionCookie.client, login: "/portal/login", open: ["/portal/login", "/portal/activate"] },
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const url = request.nextUrl.clone();

  const area = areas.find((a) => pathname === a.prefix || pathname.startsWith(a.prefix + "/"));
  if (area) {
    if (area.open.includes(pathname) || request.cookies.has(area.cookie)) return;
    url.pathname = area.login;
    url.search = `?next=${encodeURIComponent(pathname + request.nextUrl.search)}`;
    return NextResponse.redirect(url);
  }

  // L'italiano è servito senza prefisso: /viseria viene riscritto su /it/viseria.
  // Chi apre /it/... viene rimandato all'indirizzo senza prefisso, che è quello canonico.
  if (pathname === "/it" || pathname.startsWith("/it/")) {
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/en" || pathname.startsWith("/en/")) return;

  url.pathname = pathname === "/" ? "/it" : `/it${pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Fuori: asset di Next, route handler e file statici
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
