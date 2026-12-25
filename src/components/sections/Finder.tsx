"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Search } from "lucide-react";
import { copy, contactHref, type Lang } from "@/content/site";
import { Shell, pad, muted } from "./shared";

/* One compact scene. Left: "Pelangganmu sedang mencari [kafe / klinik / ...]. Sudah ketemu kamu?" with the middle word changing.
   Right: a city map where grey pins of many kinds of business light up one by one, then an empty pin asks "Usahamu?". */
const wall = (lang: Lang, n: number) => `/images/wall${lang === "en" ? "/en" : ""}/site-${String(n).padStart(2, "0")}.jpg`;
const P = 13; // loop length in seconds
const SPOTS: [number, number][] = [[10, 30], [38, 20], [66, 28], [18, 56], [46, 48], [74, 56], [30, 78], [62, 80]];

export default function Finder({ lang }: { lang: Lang }) {
  const t = copy[lang].finder;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % t.words.length), 1700);
    return () => clearInterval(id);
  }, [t.words.length]);

  const rules: string[] = [];
  const lit = (start: number, tag: string): CSSProperties => {
    const s = (start / P) * 100;
    rules.push(
      `@keyframes ${tag}{0%,${s.toFixed(1)}%{background:var(--surface-2);color:var(--fg-3);border-color:var(--line-2)}${(s + 3).toFixed(1)}%,93%{background:var(--c1);color:#000;border-color:var(--c1)}97%,100%{background:var(--surface-2);color:var(--fg-3);border-color:var(--line-2)}}`,
      `@keyframes ${tag}t{0%,${s.toFixed(1)}%{opacity:0;transform:scale(.6)}${(s + 3).toFixed(1)}%,93%{opacity:1;transform:none}97%,100%{opacity:0}}`,
    );
    return { animation: `${tag} ${P}s ease-out infinite` };
  };
  const tag = (start: number, tag: string): CSSProperties => ({ animation: `${tag}t ${P}s ease-out infinite` , transformOrigin: "left center", ["--s" as string]: start });
  const sN = (n: number) => 2.2 + n * 1.1;

  return (
    <Shell id="finder" tone="dark">
      <div className={`${pad} py-16 md:py-24`}>
        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          <div>
            <h2 className="text-4xl font-medium leading-[1.04] tracking-tight md:text-6xl">
              <span data-gsap="fade" className="block text-fg-2">{t.pre}</span>
              <span className="my-1 block h-[1.15em] overflow-hidden md:my-2" aria-live="off">
                <span key={i} className="block animate-[finder-in_0.5s_cubic-bezier(0.16,1,0.3,1)_both] text-accent motion-reduce:animate-none">{t.words[i]}</span>
              </span>
              <span data-gsap="fade" data-delay="0.15" className="block">{t.end}</span>
            </h2>
            <p data-gsap="fade" data-delay="0.2" className={`mt-6 max-w-md text-lg ${muted("dark")}`}>{t.sub}</p>
            <p data-gsap="fade" data-delay="0.3" className="mt-6 max-w-md text-xl font-medium leading-snug">{t.note}</p>
            <a data-gsap="fade" data-delay="0.4" href={contactHref(lang)} className="mt-8 inline-flex items-center bg-brand-neon px-6 py-3 font-medium text-black transition-colors hover:bg-brand-hover">
              {copy[lang].hero.ctaSecondary}
            </a>
          </div>

          <div data-gsap="fade" className="glow-bottom relative h-[460px] overflow-hidden border border-line-2 bg-surface [--glow-h:55%] md:h-[520px]">
            <div className="!absolute inset-0">
            <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 z-0 h-full w-full" aria-hidden>
              <g fill="none" stroke="currentColor" className="text-fg" opacity=".16" strokeWidth="1.2">
                <path d="M-10 90 C80 70 140 120 230 96 S360 70 410 88" /><path d="M-10 210 C90 190 160 240 250 214 S360 190 410 206" />
                <path d="M70 -10 C60 80 90 160 76 310" /><path d="M200 -10 C214 90 190 180 206 310" /><path d="M320 -10 C306 80 336 170 322 310" />
                <path d="M-10 150 H410" strokeDasharray="3 4" /><path d="M140 -10 L170 310" strokeDasharray="3 4" />
              </g>
              <g className="text-fg" fill="currentColor" opacity=".05"><rect x="86" y="104" width="50" height="40" /><rect x="214" y="104" width="86" height="34" /><rect x="96" y="226" width="80" height="46" /><rect x="228" y="228" width="70" height="40" /></g>
            </svg>

            <div className="absolute left-4 right-4 top-4 z-20 flex items-center gap-2 border border-line-2 bg-bg px-3 py-2.5 text-sm shadow-[0_8px_24px_rgba(var(--shadow-rgb),0.12)]">
              <Search className="h-4 w-4 shrink-0 text-fg-3" aria-hidden />
              <span className="relative min-w-0 overflow-hidden whitespace-nowrap" style={{ animation: `fz-type ${P}s steps(22) infinite` }}>{t.query}</span>
            </div>

            {t.pins.map((p, n) => {
              const [x, y] = SPOTS[n];
              const st = sN(n);
              return (
                <div key={p.label} className="absolute z-10" style={{ left: `${x}%`, top: `${y + 10}%` }}>
                  <span className="relative block">
                    <span className="finder-anim flex items-center gap-1.5 border bg-surface-2 px-2.5 py-1.5 text-xs font-semibold text-fg-3 md:text-sm" style={lit(st, `fp${n}`)}>
                      <span className="h-2 w-2 bg-current" />{p.label}
                    </span>
                    <span
                      className="finder-anim pointer-events-none absolute left-0 top-full z-10 mt-1.5 w-[132px] border border-line-2 bg-bg p-1.5 shadow-[0_10px_26px_rgba(var(--shadow-rgb),0.2)] max-md:hidden"
                      style={tag(st, `fp${n}`)}
                    >
                      <span className="block h-[58px] bg-surface-2 bg-cover bg-top" style={{ backgroundImage: `url(${wall(lang, p.img)})` }} />
                      <span className="mt-1 block text-[10px] font-medium text-fg-3">{t.lit} ✓</span>
                    </span>
                  </span>
                </div>
              );
            })}

            <div className="absolute z-10" style={{ left: "44%", top: "36%" }}>
              <span className="finder-anim relative flex items-center gap-2 border-2 border-dashed border-accent bg-bg px-3 py-2 text-sm font-semibold text-accent" style={{ animation: `fz-you ${P}s ease-out infinite` }}>
                <span className="relative flex h-2.5 w-2.5"><span className="absolute inset-0 animate-ping bg-brand-neon motion-reduce:animate-none" /><span className="relative h-2.5 w-2.5 bg-brand-neon" /></span>
                {t.you}
              </span>
            </div>
            <p className="absolute bottom-3 right-4 z-20 text-xs text-fg-3">{t.sample}</p>
            </div>
          </div>
        </div>
      </div>
      <style>{`${rules.join("")}@keyframes fz-type{0%,3%{clip-path:inset(0 100% 0 0)}14%,93%{clip-path:inset(0 0 0 0)}97%,100%{clip-path:inset(0 100% 0 0)}}@keyframes fz-you{0%,${((2.2 + 8 * 1.1) / P) * 100}%{opacity:0;transform:scale(.7)}${((2.2 + 8 * 1.1) / P) * 100 + 4}%,93%{opacity:1;transform:none}97%,100%{opacity:0}}`}</style>
    </Shell>
  );
}
