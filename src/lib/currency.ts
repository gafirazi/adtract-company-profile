"use client";

import { useMemo, useSyncExternalStore } from "react";
import { copy, cost, defaultCur, localize, money, PRICES, type Cur, type Lang } from "@/content/site";

/**
 * The visitor's currency comes from the "cur" cookie that the edge worker sets from their country
 * (Indonesia = idr, everywhere else = usd). It does not depend on the language they chose.
 * Until the cookie is read (the first render, which matches the static HTML) prices are blank.
 * With no cookie at all (local dev, crawlers) the language's own currency is used.
 */
const read = (): Cur | "none" => {
  const m = /(?:^|;\s*)cur=(idr|usd)\b/.exec(document.cookie);
  return m ? (m[1] as Cur) : "none";
};
const subscribe = () => () => {};
const GAP = "\u2007\u2007\u2007\u2007\u2007\u2007\u2007\u2007"; // figure spaces: keeps the line height while the price is not known yet

export function useCurrency(lang: Lang) {
  const raw = useSyncExternalStore(subscribe, read, () => "pending" as const);
  const ready = raw !== "pending";
  const cur: Cur = raw === "idr" || raw === "usd" ? raw : defaultCur(lang);
  const m = (n: number) => (ready ? money(cur, n) : GAP);
  return { cur, ready, m };
}

/** The page copy with prices in the visitor's currency. */
export function useCopy(lang: Lang) {
  const { cur, ready } = useCurrency(lang);
  return useMemo(() => {
    const prices = ready ? PRICES[cur] : { zero: GAP, starter: GAP, growth: GAP, pro: GAP };
    return localize(copy[lang], prices);
  }, [lang, cur, ready]);
}

export { cost };
