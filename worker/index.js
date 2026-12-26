// Runs in front of the static site on Cloudflare, only for "/" and "/en" (see run_worker_first in wrangler.jsonc).
// Every page response carries a "cur" cookie (idr in Indonesia, usd elsewhere). The page reads it to show
// prices, so the currency follows the visitor's location and not the language they picked.
// Visitors outside Indonesia who have not chosen a language yet are sent to /en (English, global prices).
// Indonesian visitors stay on "/" (Indonesian, rupiah). A language the visitor picked is remembered in the "lang" cookie.

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless/i;

export const currencyFor = (country) => (country === "ID" ? "idr" : "usd");
// Without a country (local dev) no cookie is set and the page falls back to its language's currency.
const curCookie = (country) =>
  country ? `cur=${currencyFor(country)}; Path=/; Max-Age=86400; SameSite=Lax` : null;

export function decide({ country, cookie = "", userAgent = "" }) {
  if (BOT.test(userAgent)) return "stay"; // search engines and link previews always get the page they asked for
  const chosen = /(?:^|;\s*)lang=(id|en)\b/.exec(cookie)?.[1];
  if (chosen) return chosen === "en" ? "en" : "stay";
  if (country && country !== "ID") return "en";
  return "stay";
}

const worker = {
  async fetch(request, env) {
    const url = new URL(request.url);
    const isPage = url.pathname === "/" || url.pathname === "/en";
    if (!isPage || (request.method !== "GET" && request.method !== "HEAD")) return env.ASSETS.fetch(request);

    const country = request.cf?.country;
    const cookie = curCookie(country);

    if (url.pathname === "/") {
      const go = decide({
        country,
        cookie: request.headers.get("Cookie") ?? "",
        userAgent: request.headers.get("User-Agent") ?? "",
      });
      if (go === "en") {
        const headers = new Headers({ Location: `/en${url.search}`, "Cache-Control": "private, no-store", Vary: "Cookie" });
        if (cookie) headers.append("Set-Cookie", cookie);
        return new Response(null, { status: 302, headers });
      }
    }

    const res = await env.ASSETS.fetch(request);
    if (!cookie) return res;
    const out = new Response(res.body, res);
    out.headers.append("Set-Cookie", cookie);
    out.headers.set("Cache-Control", "private, no-store");
    return out;
  },
};

export default worker;
