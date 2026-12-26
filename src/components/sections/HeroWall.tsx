"use client";

import { useEffect, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { type Lang } from "@/content/site";
import { useCopy } from "@/lib/currency";

/**
 * Hero with two curved walls of sample website pages. The walls drift upward on their own
 * (a vertical marquee), and spread apart and fade as the page is scrolled.
 * Plain CSS 3D, native scroll, no scroll hijacking. Motion is off for "reduce motion".
 */

// Twelve sample sites per language: Indonesian ones in /images/wall, English ones in /images/wall/en.
const wallImages = (lang: Lang) =>
  Array.from({ length: 12 }, (_, i) => `/images/wall${lang === "en" ? "/en" : ""}/site-${String(i + 1).padStart(2, "0")}.jpg`);

// Each column is a drum: 32 tiles on a ring around a horizontal axis, and the drum is placed
// around the viewer (rotateY). Three layers per side, each at a different angle and depth.
const TILES = 60;
// rk: radius factor (smaller = closer to the viewer = on top of the stack), br: brightness of the layer
const LEFT = [
  { a: -54, am: -41, dir: "a", dur: 170, off: 0, rk: 1.1, br: 0.5, wf: 0.48, side: "l" },
  { a: -66, am: -49, dir: "b", dur: 150, off: 5, rk: 1.0, br: 0.75, wf: 0.5, side: "l" },
  { a: -79, am: -57, dir: "a", dur: 190, off: 10, rk: 0.9, br: 1, wf: 0.54, side: "l" },
];
const RIGHT = [
  { a: 54, am: 41, dir: "b", dur: 180, off: 7, rk: 1.1, br: 0.5, wf: 0.48, side: "r" },
  { a: 66, am: 49, dir: "a", dur: 160, off: 2, rk: 1.0, br: 0.75, wf: 0.5, side: "r" },
  { a: 79, am: 57, dir: "b", dur: 200, off: 12, rk: 0.9, br: 1, wf: 0.54, side: "r" },
];

function Column({ images, a, am, dir, dur, off, rk, br, wf, side }: { images: string[]; a: number; am: number; dir: string; dur: number; off: number; rk: number; br: number; wf: number; side: string }) {
  return (
    <div
      aria-hidden
      className={`wall-col wall-${side}${Math.abs(a) === 66 ? " wall-mid" : ""}`}
      style={{ ["--a" as string]: `${a}deg`, ["--am" as string]: `${am}deg`, ["--rk" as string]: rk, ["--br" as string]: br, ["--wf" as string]: wf }}
    >
      <div className={`wall-drum ${dir === "a" ? "drum-a" : "drum-b"}`} style={{ animationDuration: `${dur * 1.9}s` }}>
        {Array.from({ length: TILES }, (_, i) => (
          <div
            key={i}
            className="wall-tile"
            style={{ ["--i" as string]: i, backgroundImage: `url(${images[((i % 12) + off) % images.length]})` }}
          />
        ))}
      </div>
    </div>
  );
}

function HeroBadge({ variant, lang, top, big }: { variant: string; lang: Lang; top: string; big: string }) {
  const id = lang === "id";
  const common = { "data-gsap": "fade", "data-delay": "0.3" } as const;
  if (variant === "K1")
    return (
      <p {...common} className="border-l-2 border-brand-neon pl-3 text-left text-sm text-fg-2">
        {top}: <span className="font-semibold text-fg">{big}</span>
      </p>
    );
  if (variant === "K2")
    return (
      <p {...common} className="inline-flex items-baseline gap-2 border border-line-2 px-3 py-1.5 text-sm text-fg-2">
        {top}
        <span className="font-bold text-brand-neon">{big}</span>
      </p>
    );
  if (variant === "K3")
    return (
      <p {...common} className="text-sm text-fg-2">
        {top} <span className="font-semibold text-fg">{big}</span>, {id ? "semua sudah termasuk" : "everything included"}
      </p>
    );
  if (variant === "K4")
    return (
      <p {...common} className="inline-flex items-baseline gap-2 text-sm text-fg-2">
        <span className="line-through decoration-2">{id ? "Rp2.500.000" : "$250"}</span>
        <span className="font-bold text-brand-neon">{big}</span>
        {top}
      </p>
    );
  return (
    <p {...common} className="inline-flex items-center gap-2 bg-fg/10 px-4 py-1.5 text-sm text-fg-2">
      <span className="w-2 h-2 rounded-full bg-brand-3" aria-hidden />
      {top}: {big}
    </p>
  );
}

export default function HeroWall({
  badge = "K0",
  lang,
  contact,
  onPlans,
}: {
  badge?: "K0" | "K1" | "K2" | "K3" | "K4";
  lang: Lang;
  contact: string;
  onPlans: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const t = useCopy(lang).hero;
  const images = wallImages(lang);
  const root = useRef<HTMLElement>(null);
  const fade = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    const sc = fade.current;
    const wo = world.current;
    if (!el || !sc || !wo) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight * 0.85)));
      // Written straight onto the two layers (not a custom property on the section), so scrolling
      // does not restyle the text and the hundreds of tiles every frame.
      const r = window.innerWidth <= 767 ? 420 : window.innerWidth * 0.625;
      // Fade by covering the walls with a page-coloured sheet. Fading the 3D scene itself with
      // opacity makes the browser render all its layers into one offscreen surface every frame.
      sc.style.opacity = String(Math.min(1, p * 1.1));
      el.classList.toggle("wall-paused", p >= 0.91);
      wo.style.transform = `translateZ(${(r * p * 0.5).toFixed(1)}px)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      id="home"
      ref={root}
      className="hero-wall relative w-full min-h-[100dvh] overflow-hidden border-b border-line bg-bg flex items-center justify-center"
    >
      <div className="wall-scene absolute inset-0 pointer-events-none select-none">
        <div ref={world} className="wall-world">
          {LEFT.map((c) => (
            <Column key={c.a} images={images} {...c} />
          ))}
          {RIGHT.map((c) => (
            <Column key={c.a} images={images} {...c} />
          ))}
        </div>
      </div>
      <div className="wall-blend absolute inset-0 pointer-events-none" />
      <div ref={fade} className="absolute inset-0 bg-bg pointer-events-none opacity-0" aria-hidden />
      <p className="absolute bottom-4 left-1/2 z-10 w-[min(92%,520px)] -translate-x-1/2 text-center text-xs text-fg-3">{t.wallNote}</p>

      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-16 md:max-w-[46vw]">
        <HeroBadge variant={badge} lang={lang} top={t.badgeTop} big={t.badgeBig} />
        <h1 data-gsap="title" data-delay="0.45" className="mt-6 text-[11vw] md:text-[3.9vw] leading-[1.02] tracking-tight font-medium">
          {t.h1[0]} {t.h1[1]}
          <br />
          <span className="hl-swipe">{t.h1[2]}</span>
        </h1>
        <p data-gsap="fade" data-delay="0.9" className="mt-6 max-w-md text-fg-2 text-base md:text-lg leading-snug">{t.sub}</p>
        <div data-gsap="fade" data-delay="1.1" className="mt-8 flex flex-wrap justify-center gap-3">
          <a
            href="#plans"
            onClick={onPlans}
            className="inline-flex items-center gap-2 bg-brand-neon text-black font-medium px-6 py-3 hover:bg-brand-hover transition-colors"
          >
            {t.ctaPrimary}
            <ArrowRight className="w-4 h-4" />
          </a>
          <a
            href={contact}
            className="inline-flex items-center gap-2 border border-line-2 text-fg font-medium px-6 py-3 hover:border-accent hover:text-accent transition-colors"
          >
            {t.ctaSecondary}
          </a>
        </div>
        <p data-gsap="fade" data-delay="1.3" className="mt-5 text-sm text-fg-2">{t.badgeBottom}</p>
      </div>
    </section>
  );
}
