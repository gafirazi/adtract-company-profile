// Runs in front of the static site on Cloudflare, only for "/" (see run_worker_first in wrangler.jsonc).
// Visitors outside Indonesia who have not chosen a language yet are sent to /en (English, global prices).
// Indonesian visitors stay on "/" (Indonesian, rupiah). A language the visitor picked is remembered in the "lang" cookie.

const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embedly|preview|lighthouse|headless/i;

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
    if (url.pathname === "/" && (request.method === "GET" || request.method === "HEAD")) {
      const go = decide({
        country: request.cf?.country,
        cookie: request.headers.get("Cookie") ?? "",
        userAgent: request.headers.get("User-Agent") ?? "",
      });
      if (go === "en") {
        return new Response(null, {
          status: 302,
          headers: { Location: `/en${url.search}`, "Cache-Control": "private, no-store", Vary: "Cookie" },
        });
      }
    }
    return env.ASSETS.fetch(request);
  },
};

export default worker;
