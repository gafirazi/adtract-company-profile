"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { copy, contactHref, type Lang } from "@/content/site";

/* Variant S4, "night in the city": one dark band, edge to edge, no panel. A row of shopfronts under a night sky. The signs and windows
   light up one by one with a business type, and the one dark building in the middle ("Usahamu?") lights up last. */
const P = 14;
const NIGHT = "#0a1032";
const HEIGHTS = [150, 196, 136, 172, 212, 144, 184, 160, 124];
const YOU = 4;
const MOBILE = [2, 3, 4, 5, 6];

/** Small deterministic star field, so server and client render the same. */
const STARS = Array.from({ length: 46 }, (_, k) => ({
  x: (k * 37.7 + 11) % 100,
  y: (k * 23.3 + 5) % 52,
  s: k % 7 === 0 ? 3 : 2,
  d: (k % 9) * 0.6,
}));

export default function FinderNight({ lang }: { lang: Lang }) {
  const t = copy[lang].finder;
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % t.words.length), 1700);
    return () => clearInterval(id);
  }, [t.words.length]);

  const labels = [...t.pins.map((p) => p.label)];
  labels.splice(YOU, 0, t.you);
  const rules: string[] = [];
  const at = (n: number) => 2.2 + (n === YOU ? 8 : n > YOU ? n - 1 : n) * 1.1;

  const anim = (name: string, delay = 0): CSSProperties => ({ animation: `${name} ${P}s ease-out ${delay}s infinite` });
  const defs = (n: number) => {
    const s = (at(n) / P) * 100;
    const on = (a: number) => (s + a).toFixed(1);
    rules.push(
      `@keyframes ns${n}{0%,${s.toFixed(1)}%{background:transparent;color:rgba(255,255,255,.62);border-color:rgba(255,255,255,.28)}${on(3)}%,93%{background:var(--c1);color:#000;border-color:var(--c1);box-shadow:0 0 28px rgba(255,106,0,.55)}97%,100%{background:transparent;color:rgba(255,255,255,.62);border-color:rgba(255,255,255,.28)}}`,
      `@keyframes nw${n}{0%,${on(1.5)}%{background:#111a47;box-shadow:none}${on(4.5)}%,93%{background:var(--c3);box-shadow:0 0 10px rgba(255,180,0,.7)}97%,100%{background:#111a47;box-shadow:none}}`,
    );
  };

  return (
    <section id="finder" className="relative w-full overflow-hidden border-b border-transparent text-white" style={{ background: NIGHT }}>
      {/* sky: stars and moon */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        {STARS.map((s, k) => (
          <span key={k} className="finder-anim absolute bg-white" style={{ left: `${s.x}%`, top: `${s.y}%`, width: s.s, height: s.s, opacity: 0.55, animation: `fn-tw ${3 + (k % 4)}s ease-in-out ${s.d}s infinite` }} />
        ))}
        <svg className="absolute right-[7%] top-8 h-14 w-14 md:top-14 md:h-20 md:w-20" viewBox="0 0 80 80">
          <circle cx="40" cy="40" r="26" fill="#f4ecd8" />
          <circle cx="52" cy="34" r="24" fill={NIGHT} />
        </svg>
      </div>

      <div className="relative mx-auto flex w-full max-w-[1360px] flex-col items-center px-4 pb-[330px] pt-20 text-center md:px-6 md:pb-[360px] md:pt-28">
        <h2 className="text-4xl font-medium leading-[1.05] tracking-tight md:text-7xl">
          <span data-gsap="fade" className="block text-white/70">{t.pre}</span>
          <span className="my-1 block h-[1.15em] overflow-hidden" aria-live="off">
            <span key={i} className="block animate-[finder-in_0.5s_cubic-bezier(0.16,1,0.3,1)_both] text-brand-neon motion-reduce:animate-none">{t.words[i]}</span>
          </span>
          <span data-gsap="fade" data-delay="0.15" className="block">{t.end}</span>
        </h2>
        <p data-gsap="fade" data-delay="0.2" className="mt-6 max-w-xl text-base text-white/70 md:text-lg">{t.sub}</p>
        <a data-gsap="fade" data-delay="0.3" href={contactHref(lang)} className="mt-8 inline-flex items-center bg-brand-neon px-6 py-3 font-medium text-black transition-colors hover:bg-brand-hover">
          {copy[lang].hero.ctaSecondary}
        </a>
      </div>

      {/* street: warm glow from below, buildings, ground */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[300px]" style={{ background: "linear-gradient(to top, rgba(255,106,0,.22), transparent 70%)" }} aria-hidden />
      <div className="absolute inset-x-0 bottom-9 flex items-end justify-center gap-1 px-1 md:gap-1.5 md:px-6">
        {labels.map((label, n) => {
          defs(n);
          const h = HEIGHTS[n];
          const rows = Math.floor((h - 58) / 24);
          const you = n === YOU;
          return (
            <div key={label} className={`relative flex-1 ${MOBILE.includes(n) ? "" : "max-md:hidden"}`} style={{ maxWidth: 150 }}>
              {n % 3 === 0 && <span className="absolute -top-5 left-1/4 h-5 w-8 bg-[#060a22]" aria-hidden />}
              {n % 3 === 1 && <span className="absolute -top-8 right-1/3 h-8 w-0.5 bg-[#060a22]" aria-hidden />}
              <div className="flex flex-col" style={{ height: h, background: n % 2 ? "#070c27" : "#050920" }}>
                <div className="px-1.5 pt-3 md:px-2">
                  <div
                    className={`finder-anim flex h-9 items-center justify-center border px-1 text-center text-[11px] font-semibold leading-tight md:text-sm ${you ? "border-dashed" : ""}`}
                    style={{ ...anim(`ns${n}`), color: "rgba(255,255,255,.62)", borderColor: "rgba(255,255,255,.28)" }}
                  >
                    {label}
                  </div>
                </div>
                <div className="mt-auto grid grid-cols-3 gap-1.5 px-1.5 pb-3 md:gap-2 md:px-2" aria-hidden>
                  {Array.from({ length: rows * 3 }, (_, w) => {
                    const lit = (w * 7 + n * 3) % 5 < 2;
                    return <span key={w} className={`block h-3.5 md:h-4 ${lit ? "finder-anim" : ""}`} style={{ background: "#111a47", ...(lit ? anim(`nw${n}`, 0) : null) }} />;
                  })}
                </div>
              </div>
              {you && <span className="finder-anim pointer-events-none absolute left-1/2 top-2 h-9 w-[86%] -translate-x-1/2 border border-brand-neon" style={{ animation: `ny ${P}s ease-out infinite` }} />}
            </div>
          );
        })}
      </div>
      <div className="absolute inset-x-0 bottom-0 flex h-9 items-center justify-end bg-[#03061a] px-4 md:px-6">
        <p className="text-xs text-white/55">{t.sample}</p>
      </div>
      <style>{`${rules.join("")}@keyframes fn-tw{0%,100%{opacity:.25}50%{opacity:.9}}@keyframes ny{0%,${((at(YOU) / P) * 100 + 3).toFixed(1)}%{opacity:0;transform:translateX(-50%) scale(1)}${((at(YOU) / P) * 100 + 4).toFixed(1)}%{opacity:.9;transform:translateX(-50%) scale(1)}${((at(YOU) / P) * 100 + 14).toFixed(1)}%,100%{opacity:0;transform:translateX(-50%) scale(1.35,1.9)}}`}</style>
    </section>
  );
}
