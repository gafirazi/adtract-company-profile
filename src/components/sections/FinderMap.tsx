"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { Search } from "lucide-react";
import { copy, contactHref, type Lang } from "@/content/site";
import { Shell, pad, muted } from "./shared";

/* Variant S3, "map app": the map runs edge to edge and everything floats on it, like a map app. A card on the left carries the headline,
   the pins and site cards light up across the map, and an empty pin pulses at the bottom right: "Usahamu?". */
const wall = (lang: Lang, n: number) => `/images/wall${lang === "en" ? "/en" : ""}/site-${String(n).padStart(2, "0")}.jpg`;
const P = 14;
const SPOTS: [number, number][] = [[44, 24], [57, 12], [70, 22], [83, 14], [47, 50], [61, 42], [76, 46], [89, 38]];
/* Same pins on a phone: two columns in the bottom 460px, under the headline card. */
const MSPOTS: [number, number][] = [[5, 22], [52, 19], [8, 36], [50, 33], [4, 50], [53, 47], [10, 63], [50, 61]];

export default function FinderMap({ lang }: { lang: Lang }) {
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
      `@keyframes fm${n}{0%,${s.toFixed(1)}%{background:var(--surface-2);color:var(--fg-3);border-color:var(--line-2)}${(s + 3).toFixed(1)}%,93%{background:var(--c1);color:#000;border-color:var(--c1)}97%,100%{background:var(--surface-2);color:var(--fg-3);border-color:var(--line-2)}}`,
      `@keyframes fm${n}t{0%,${s.toFixed(1)}%{opacity:0;transform:scale(.6)}${(s + 3).toFixed(1)}%,93%{opacity:1;transform:none}97%,100%{opacity:0}}`,
    );
    return { animation: `fm${n} ${P}s ease-out infinite` };
  };
  const youAt = ((2.4 + 8 * 1.15) / P) * 100;

  return (
    <Shell id="finder" tone="dark">
     <div className="pt-20 md:pt-28">
      <div className="glow-bottom relative w-full overflow-hidden bg-surface-2 [--glow-h:34%] md:h-[760px]">
        <div className="max-md:!relative md:!absolute md:inset-0">
          {/* soft edges: the map melts into the sections above and below instead of cutting off */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-24 md:h-32" style={{ background: "linear-gradient(to bottom, var(--bg), transparent)" }} aria-hidden />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-20 md:h-28" style={{ background: "linear-gradient(to top, var(--bg), transparent)" }} aria-hidden />
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full max-md:hidden" aria-hidden>
            {/* park and river, tinted so it reads as a map at a glance */}
            <rect x="6" y="58" width="20" height="16" fill="rgb(70,170,110)" opacity=".2" />
            <rect x="62" y="8" width="14" height="14" fill="rgb(70,170,110)" opacity=".2" />
            <path d="M-5 90 C25 82 45 98 70 88 S100 82 105 86" fill="none" stroke="rgb(80,150,230)" strokeOpacity=".28" strokeWidth="30" vectorEffect="non-scaling-stroke" />
            {/* roads: a casing line under a lighter fill line */}
            {[
              ["M-5 14 C25 10 55 18 105 12", 6], ["M-5 50 C20 46 50 54 105 48", 6], ["M10 -5 C8 40 14 70 10 105", 6], ["M52 -5 C56 40 48 70 52 105", 6], ["M92 -5 C90 40 96 70 92 105", 6], ["M-5 56 L58 -5", 5],
              ["M-5 30 C20 24 40 36 60 30 S90 22 105 28", 11], ["M-5 70 C25 64 45 76 70 68 S95 66 105 70", 11], ["M30 -5 C26 30 34 60 30 105", 11], ["M72 -5 C76 30 68 60 74 105", 11],
            ].map(([d, w], k) => (
              <g key={k} fill="none" vectorEffect="non-scaling-stroke">
                <path d={d as string} stroke="var(--line-2)" strokeWidth={(w as number) + 2} vectorEffect="non-scaling-stroke" />
                <path d={d as string} stroke="var(--bg)" strokeWidth={w as number} vectorEffect="non-scaling-stroke" />
              </g>
            ))}
          </svg>
          <span className="pointer-events-none absolute left-[34%] top-[27%] -rotate-3 text-[11px] font-medium tracking-wide text-fg-3 max-md:hidden">Jl. Braga</span>
          <span className="pointer-events-none absolute left-[52%] top-[74%] -rotate-2 text-[11px] font-medium tracking-wide text-fg-3 max-md:hidden">Jl. Asia Afrika</span>
          <span className="pointer-events-none absolute left-[7%] top-[63%] text-[11px] font-medium text-fg-3 max-md:hidden">Taman</span>
          <span className="pointer-events-none absolute left-[12%] bottom-[8%] text-[11px] font-medium text-fg-3 max-md:hidden">Sungai</span>

          <div className={`${pad} relative max-md:pb-[470px] md:h-full`}>
            <div className="relative z-30 mt-8 w-full border max-md:mx-auto md:absolute md:left-6 md:top-1/2 md:mt-0 md:w-[420px] md:-translate-y-1/2 md:p-8 border border-line-2 bg-bg p-6 shadow-[0_24px_60px_rgba(var(--shadow-rgb),0.22)]">
              <h2 className="text-3xl font-medium leading-[1.05] tracking-tight md:text-5xl">
                <span data-gsap="fade" className="block text-fg-2">{t.pre}</span>
                <span className="my-1 block h-[1.15em] overflow-hidden" aria-live="off">
                  <span key={i} className="block animate-[finder-in_0.5s_cubic-bezier(0.16,1,0.3,1)_both] text-accent motion-reduce:animate-none">{t.words[i]}</span>
                </span>
                <span data-gsap="fade" data-delay="0.15" className="block">{t.end}</span>
              </h2>
              <p data-gsap="fade" data-delay="0.2" className={`mt-5 text-base ${muted("dark")}`}>{t.sub}</p>
              <a data-gsap="fade" data-delay="0.3" href={contactHref(lang)} className="mt-6 inline-flex items-center bg-brand-neon px-6 py-3 font-medium text-black transition-colors hover:bg-brand-hover">
                {copy[lang].hero.ctaSecondary}
              </a>
            </div>
          </div>

          <div className="absolute inset-x-0 bottom-0 h-[460px] md:inset-0 md:h-auto">
            <svg viewBox="0 0 100 118" preserveAspectRatio="none" className="absolute inset-0 h-full w-full md:hidden" aria-hidden>
              <rect x="4" y="46" width="22" height="22" fill="rgb(70,170,110)" opacity=".2" />
              <path d="M-5 112 C25 104 50 118 105 106" fill="none" stroke="rgb(80,150,230)" strokeOpacity=".28" strokeWidth="26" vectorEffect="non-scaling-stroke" />
              {[["M-5 42 C30 36 60 48 105 40", 12], ["M66 -5 C62 40 72 80 66 125", 12], ["M-5 80 C30 74 60 86 105 78", 12]].map(([d, w], k) => (
                <g key={k} fill="none">
                  <path d={d as string} stroke="var(--line-2)" strokeWidth={(w as number) + 2} vectorEffect="non-scaling-stroke" />
                  <path d={d as string} stroke="var(--bg)" strokeWidth={w as number} vectorEffect="non-scaling-stroke" />
                </g>
              ))}
            </svg>
            <span className="pointer-events-none absolute left-[4%] top-[93%] text-[11px] font-medium text-fg-3 md:hidden">Jl. Braga</span>
            <span className="pointer-events-none absolute right-[4%] top-[88%] text-[11px] font-medium text-fg-3 md:hidden">Jl. Asia Afrika</span>
          <div className="absolute left-1/2 top-5 z-20 flex w-[min(86%,420px)] -translate-x-1/2 items-center gap-2 border border-line-2 bg-bg px-3 py-2.5 text-sm shadow-[0_8px_24px_rgba(var(--shadow-rgb),0.12)] md:left-[62%]">
            <Search className="h-4 w-4 shrink-0 text-fg-3" aria-hidden />
            <span className="min-w-0 overflow-hidden whitespace-nowrap" style={{ animation: `fm-type ${P}s steps(22) infinite` }}>{t.query}</span>
          </div>

          {t.pins.map((p, n) => {
            const [x, y] = SPOTS[n];
            const [mx, my] = MSPOTS[n];
            return (
              <div key={p.label} className="absolute z-10 left-[var(--ml)] top-[var(--mt)] md:left-[var(--dl)] md:top-[var(--dt)]" style={{ "--ml": `${mx}%`, "--mt": `${my}%`, "--dl": `${x}%`, "--dt": `${y + 14}%` } as CSSProperties}>
                <span className="relative block">
                  <span className="finder-anim flex items-center gap-1.5 border bg-surface-2 px-2.5 py-1.5 text-sm font-semibold text-fg-3" style={lit(n)}>
                    <span className="h-2 w-2 bg-current" />{p.label}
                  </span>
                  <span className="finder-anim pointer-events-none absolute left-0 top-full max-md:hidden z-10 mt-1.5 w-[140px] border border-line-2 bg-bg p-1.5 shadow-[0_10px_26px_rgba(var(--shadow-rgb),0.2)]" style={{ animation: `fm${n}t ${P}s ease-out infinite`, transformOrigin: "left top" }}>
                    <span className="block h-[62px] bg-surface-2 bg-cover bg-top" style={{ backgroundImage: `url(${wall(lang, p.img)})` }} />
                    <span className="mt-1 block text-[10px] font-medium text-fg-3">{t.lit} ✓</span>
                  </span>
                </span>
              </div>
            );
          })}

          <div className="absolute z-10 max-md:bottom-12 max-md:left-1/2 max-md:-translate-x-1/2 md:bottom-16 md:right-[8%]">
            <span className="finder-anim relative block" style={{ animation: `fm-you ${P}s ease-out infinite` }}>
              <span className="absolute -inset-6 animate-ping border border-accent motion-reduce:animate-none" />
              <span className="relative flex items-center gap-2 border-2 border-dashed border-accent bg-bg px-4 py-2.5 text-base font-semibold text-accent">
                <span className="h-2.5 w-2.5 bg-brand-neon" />{t.you}
              </span>
            </span>
          </div>
          <p className="absolute bottom-3 right-4 z-20 text-xs text-fg-3">{t.sample}</p>
          </div>
        </div>
      </div>
     </div>
      <style>{`${rules.join("")}@keyframes fm-type{0%,3%{clip-path:inset(0 100% 0 0)}14%,93%{clip-path:inset(0 0 0 0)}97%,100%{clip-path:inset(0 100% 0 0)}}@keyframes fm-you{0%,${youAt.toFixed(1)}%{opacity:0;transform:scale(.7)}${(youAt + 4).toFixed(1)}%,93%{opacity:1;transform:none}97%,100%{opacity:0}}`}</style>
    </Shell>
  );
}
