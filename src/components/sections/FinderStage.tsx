"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Search } from "lucide-react";
import { copy, contactHref, type Lang } from "@/content/site";
import { Shell, pad, muted } from "./shared";

/* Variant S2, "stage": a centred headline with a changing word, then one full-width map where tags of many kinds of business
   light up one by one and an empty pin pulses like a radar: "Usahamu?". */
const wall = (lang: Lang, n: number) => `/images/wall${lang === "en" ? "/en" : ""}/site-${String(n).padStart(2, "0")}.jpg`;
const P = 14;
const SPOTS: [number, number][] = [[6, 30], [24, 14], [42, 28], [60, 12], [76, 30], [12, 58], [62, 56], [82, 54]];

export default function FinderStage({ lang }: { lang: Lang }) {
  const t = copy[lang].finder;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % t.words.length), 1700);
    return () => clearInterval(id);
  }, [t.words.length]);

  const rules: string[] = [];
  const st = (n: number) => 2.4 + n * 1.15;
  const lit = (n: number): CSSProperties => {
    const s = (st(n) / P) * 100;
    rules.push(
      `@keyframes fs${n}{0%,${s.toFixed(1)}%{background:var(--surface-2);color:var(--fg-3);border-color:var(--line-2)}${(s + 3).toFixed(1)}%,93%{background:var(--c1);color:#000;border-color:var(--c1)}97%,100%{background:var(--surface-2);color:var(--fg-3);border-color:var(--line-2)}}`,
      `@keyframes fs${n}t{0%,${s.toFixed(1)}%{opacity:0;transform:scale(.6)}${(s + 3).toFixed(1)}%,93%{opacity:1;transform:none}97%,100%{opacity:0}}`,
    );
    return { animation: `fs${n} ${P}s ease-out infinite` };
  };
  const youAt = ((2.4 + 8 * 1.15) / P) * 100;

  return (
    <Shell id="finder" tone="dark">
      <div className={`${pad} py-16 md:py-24`}>
        <h2 className="mx-auto max-w-4xl text-center text-4xl font-medium leading-[1.04] tracking-tight md:text-7xl">
          <span data-gsap="fade" className="block text-fg-2">{t.pre}</span>
          <span className="my-1 block h-[1.15em] overflow-hidden md:my-2" aria-live="off">
            <span key={i} className="block animate-[finder-in_0.5s_cubic-bezier(0.16,1,0.3,1)_both] text-accent motion-reduce:animate-none">{t.words[i]}</span>
          </span>
          <span data-gsap="fade" data-delay="0.15" className="block">{t.end}</span>
        </h2>
        <p data-gsap="fade" data-delay="0.2" className={`mx-auto mt-6 max-w-2xl text-center text-lg ${muted("dark")}`}>{t.sub}</p>

        <div data-gsap="fade" className="glow-bottom relative mt-12 h-[440px] overflow-hidden border border-line-2 bg-surface [--glow-h:50%] md:h-[560px]">
          <div className="!absolute inset-0">
            <svg viewBox="0 0 800 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
              <g fill="none" stroke="currentColor" className="text-fg" opacity=".15" strokeWidth="1.2">
                <path d="M-10 90 C140 60 260 130 420 96 S700 60 810 92" /><path d="M-10 214 C160 184 300 244 470 212 S700 186 810 208" />
                <path d="M110 -10 C96 80 140 170 118 310" /><path d="M330 -10 C352 90 312 190 336 310" /><path d="M560 -10 C540 80 584 180 562 310" /><path d="M720 -10 C736 90 706 190 724 310" />
                <path d="M-10 152 H810" strokeDasharray="3 4" /><path d="M230 -10 L262 310" strokeDasharray="3 4" /><path d="M450 -10 L420 310" strokeDasharray="3 4" />
              </g>
              <g className="text-fg" fill="currentColor" opacity=".05"><rect x="140" y="104" width="80" height="40" /><rect x="360" y="106" width="130" height="34" /><rect x="590" y="104" width="100" height="40" /><rect x="150" y="228" width="120" height="46" /><rect x="470" y="230" width="100" height="40" /></g>
            </svg>

            <div className="absolute left-1/2 top-4 z-20 flex w-[min(92%,460px)] -translate-x-1/2 items-center gap-2 border border-line-2 bg-bg px-3 py-2.5 text-sm shadow-[0_8px_24px_rgba(var(--shadow-rgb),0.12)]">
              <Search className="h-4 w-4 shrink-0 text-fg-3" aria-hidden />
              <span className="min-w-0 overflow-hidden whitespace-nowrap" style={{ animation: `fz2-type ${P}s steps(22) infinite` }}>{t.query}</span>
            </div>

            {t.pins.map((p, n) => {
              const [x, y] = SPOTS[n];
              return (
                <div key={p.label} className="absolute z-10" style={{ left: `${x}%`, top: `${y + 14}%` }}>
                  <span className="relative block">
                    <span className="finder-anim flex items-center gap-1.5 border bg-surface-2 px-2.5 py-1.5 text-xs font-semibold text-fg-3 md:text-sm" style={lit(n)}>
                      <span className="h-2 w-2 bg-current" />{p.label}
                    </span>
                    <span className="finder-anim pointer-events-none absolute left-0 top-full z-10 mt-1.5 w-[140px] border border-line-2 bg-bg p-1.5 shadow-[0_10px_26px_rgba(var(--shadow-rgb),0.2)] max-md:hidden" style={{ animation: `fs${n}t ${P}s ease-out infinite`, transformOrigin: "left top" }}>
                      <span className="block h-[62px] bg-surface-2 bg-cover bg-top" style={{ backgroundImage: `url(${wall(lang, p.img)})` }} />
                      <span className="mt-1 block text-[10px] font-medium text-fg-3">{t.lit} ✓</span>
                    </span>
                  </span>
                </div>
              );
            })}

            <div className="absolute z-10 -translate-x-1/2" style={{ left: "46%", top: "72%" }}>
              <span className="finder-anim relative block" style={{ animation: `fz2-you ${P}s ease-out infinite` }}>
                <span className="absolute -inset-6 animate-ping border border-accent motion-reduce:animate-none" />
                <span className="relative flex items-center gap-2 border-2 border-dashed border-accent bg-bg px-4 py-2.5 text-base font-semibold text-accent">
                  <span className="h-2.5 w-2.5 bg-brand-neon" />{t.you}
                </span>
              </span>
            </div>
            <p className="absolute bottom-3 right-4 z-20 text-xs text-fg-3">{t.sample}</p>
          </div>
        </div>

        <div className="mt-10 text-center">
          <p data-gsap="fade" className="mx-auto max-w-xl text-xl font-medium leading-snug md:text-2xl">{t.note}</p>
          <a data-gsap="fade" data-delay="0.1" href={contactHref(lang)} className="mt-7 inline-flex items-center bg-brand-neon px-6 py-3 font-medium text-black transition-colors hover:bg-brand-hover">
            {copy[lang].hero.ctaSecondary}
          </a>
        </div>
      </div>
      <style>{`${rules.join("")}@keyframes fz2-type{0%,3%{clip-path:inset(0 100% 0 0)}14%,93%{clip-path:inset(0 0 0 0)}97%,100%{clip-path:inset(0 100% 0 0)}}@keyframes fz2-you{0%,${youAt.toFixed(1)}%{opacity:0;transform:scale(.7)}${(youAt + 4).toFixed(1)}%,93%{opacity:1;transform:none}97%,100%{opacity:0}}`}</style>
    </Shell>
  );
}
