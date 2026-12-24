"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { copy, contactHref, type Lang } from "@/content/site";
import { Shell, Title, pad, muted } from "./shared";

import { BrandScene, MotionScene, UxScene, WebScene } from "./ServiceArt";

/* Studio services as a carousel of tall cards (layout idea from 21.dev services-card). Each card has a small animated scene. */
const ARTS = [BrandScene, MotionScene, UxScene, WebScene];

export default function Services({ lang }: { lang: Lang }) {
  const t = copy[lang].studio;
  const track = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const label = lang === "id" ? ["Sebelumnya", "Berikutnya"] : ["Previous", "Next"];

  const sync = () => {
    const el = track.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };
  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    el.scrollBy({ left: dir * ((card?.offsetWidth ?? 320) + 16), behavior: "smooth" });
  };
  const arrow =
    "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center bg-bg text-fg border border-line-2 shadow-[0_8px_24px_rgba(var(--shadow-rgb),0.18)] transition-opacity hover:text-accent disabled:pointer-events-none disabled:opacity-0";

  return (
    <Shell id="services" tone="dark">
      <div className={`${pad} py-16 md:py-24`}>
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <Title>
              {t.title[0]}
              <br />
              {t.title[1]}
            </Title>
            <p className={`mt-4 max-w-xl text-lg ${muted("dark")}`}>{t.sub}</p>
          </div>
          <a
            href={contactHref(lang)}
            className="inline-flex shrink-0 items-center gap-2 self-start border border-line-2 px-6 py-3 font-medium text-fg transition-colors hover:border-accent hover:text-accent md:self-auto"
          >
            {t.cta}
            <ArrowRight className="h-4 w-4" aria-hidden />
          </a>
        </div>

        <div className="relative mt-10 md:mt-14">
          <div
            ref={track}
            onScroll={sync}
            role="region"
            aria-roledescription="carousel"
            className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {t.services.map((s, i) => {
              const Art = ARTS[i];
              return (
                <motion.div
                  key={s.title}
                  data-card
                  role="group"
                  aria-roledescription="slide"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="group flex shrink-0 snap-start basis-[86%] sm:basis-[calc(50%-0.5rem)] lg:basis-[calc(33.333%-0.667rem)] flex-col bg-surface border border-line"
                >
                  <Art />
                  <div className="flex flex-1 flex-col justify-between gap-8 p-6 md:p-8">
                    <span className="text-sm text-fg-3">( {String(i + 1).padStart(2, "0")} )</span>
                    <div>
                      <h3 className="mb-2 text-2xl font-medium tracking-tight">{s.title}</h3>
                      <p className={`text-base leading-snug ${muted("dark")}`}>{s.desc}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          <button type="button" aria-label={label[0]} onClick={() => go(-1)} disabled={!canPrev} className={`${arrow} left-3`}>
            <ArrowLeft className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" aria-label={label[1]} onClick={() => go(1)} disabled={!canNext} className={`${arrow} right-3`}>
            <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </div>
    </Shell>
  );
}
