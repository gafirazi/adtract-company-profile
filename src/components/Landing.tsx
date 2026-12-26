"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";
import { motion, MotionConfig } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Animations from "@/components/Animations";
import Contact from "@/components/Contact";
import Services from "@/components/sections/Services";
import Finder from "@/components/sections/Finder";
import FinderStage from "@/components/sections/FinderStage";
import FinderMap from "@/components/sections/FinderMap";
import FinderNight from "@/components/sections/FinderNight";
import { contactHref, type Lang } from "@/content/site";
import { useCopy } from "@/lib/currency";
import Problem from "@/components/sections/Problem";
import How from "@/components/sections/How";
import Plans from "@/components/sections/Plans";
import { Included, NotIncluded, Faq } from "@/components/sections/Extras";
import HeroWall from "@/components/sections/HeroWall";
import DesignPicker, { DEFAULT_PICK, type Pick } from "@/components/DesignPicker";

const ease = [0.16, 1, 0.3, 1] as const;

function scrollTo(e: React.MouseEvent<HTMLAnchorElement>, id: string) {
  e.preventDefault();
  const el = document.getElementById(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top - document.body.getBoundingClientRect().top - 80;
  window.scrollTo({ top, behavior: "smooth" });
  window.history.pushState(null, "", `#${id}`);
}

const listeners = new Set<() => void>();
function subscribeSearch(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("popstate", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("popstate", cb);
  };
}
const getSearch = () => window.location.search;
const getServerSearch = () => "";

export default function Landing({ lang }: { lang: Lang }) {
  const t = useCopy(lang);
  const contact = contactHref(lang);

  // Section designs can be previewed with ?design=1 (and e.g. &p=P2&h=H3). The picker is hidden otherwise.
  const search = useSyncExternalStore(subscribeSearch, getSearch, getServerSearch);
  const showPicker = new URLSearchParams(search).has("design");
  const pick = useMemo<Pick>(() => {
    const q = new URLSearchParams(search);
    const next = { ...DEFAULT_PICK };
    (Object.keys(next) as (keyof Pick)[]).forEach((k) => {
      const v = q.get(k);
      if (v) (next as Record<string, string>)[k] = v;
    });
    return next;
  }, [search]);

  useEffect(() => {
    document.documentElement.lang = t.htmlLang;
  }, [t.htmlLang]);


  const updatePick = (next: Pick) => {
    const q = new URLSearchParams(window.location.search);
    q.set("design", "1");
    (Object.keys(next) as (keyof Pick)[]).forEach((k) => q.set(k, next[k]));
    window.history.replaceState(null, "", `${window.location.pathname}?${q.toString()}`);
    listeners.forEach((l) => l());
  };

  return (
    <MotionConfig reducedMotion="user">
    <main className="min-h-screen bg-bg text-fg selection:bg-brand-neon selection:text-black overflow-x-clip font-sans">
      <Navbar lang={lang} />

      {pick.x === "X2" && <HeroWall badge={pick.k} lang={lang} contact={contact} onPlans={(e) => scrollTo(e, "plans")} />}

      {pick.x !== "X2" && (
        <>
      <section id="home" className="relative min-h-[100dvh] w-full flex flex-col border-b border-line bg-bg">
        <div className="w-full flex-1 flex flex-col md:flex-row z-10 pt-[80px] border-b border-line min-h-0 overflow-hidden">
          {/* Left text */}
          <div className="w-full md:w-[55%] flex flex-col justify-center px-6 md:px-12 py-10 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.8, delay: 0.2, ease }}
              className="flex flex-col"
            >
              <h1 className="text-[10vw] md:text-[5vw] lg:text-[4.4vw] leading-[1.05] tracking-tight text-fg font-medium">
                {t.hero.h1[0]}
                <br />
                {t.hero.h1[1]}
                <br />
                <span className="text-accent">{t.hero.h1[2]}</span>
              </h1>
              <p className="mt-6 md:mt-8 max-w-md text-fg-2 text-base md:text-lg leading-snug">{t.hero.sub}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#plans"
                  onClick={(e) => scrollTo(e, "plans")}
                  className="inline-flex items-center gap-2 bg-brand-neon text-black font-medium px-6 py-3 hover:bg-brand-hover transition-colors"
                >
                  {t.hero.ctaPrimary}
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href={contact}
                  className="inline-flex items-center gap-2 border border-line-2 text-fg font-medium px-6 py-3 hover:border-accent hover:text-accent transition-colors"
                >
                  {t.hero.ctaSecondary}
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right green panel */}
          <div className="relative w-full md:w-[45%] bg-brand-neon flex min-h-[40vh] md:min-h-0 items-center justify-center overflow-hidden border-t md:border-t-0 border-line">
            <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle_at_center,#000_2px,transparent_2px)] [background-size:28px_28px] mix-blend-multiply"></div>
            <div className="absolute -right-[20vw] -bottom-[20vw] md:-right-[12vw] md:-bottom-[12vw] w-[80vw] h-[80vw] md:w-[42vw] md:h-[42vw] pointer-events-none select-none mix-blend-multiply opacity-20">
              <div className="w-full h-full grid grid-cols-2 gap-4 md:gap-8 animate-[spin_120s_linear_infinite]">
                <div className="bg-bg rounded-tl-full rounded-tr-[5vw] rounded-bl-[5vw] rounded-br-[5vw]"></div>
                <div className="bg-bg rounded-tr-full rounded-tl-[5vw] rounded-br-[5vw] rounded-bl-[5vw]"></div>
                <div className="bg-bg rounded-bl-full rounded-tl-[5vw] rounded-br-[5vw] rounded-tr-[5vw]"></div>
                <div className="bg-bg rounded-br-full rounded-tr-[5vw] rounded-bl-[5vw] rounded-tl-[5vw]"></div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.6, delay: 0.4, ease }}
              className="relative text-black text-center px-6 py-10"
            >
              <p className="font-mono text-xs md:text-sm uppercase tracking-[0.25em] mb-2">{t.hero.badgeTop}</p>
              <p className="text-[28vw] md:text-[13vw] leading-none font-bold tracking-tighter">{t.hero.badgeBig}</p>
              <p className="mt-3 text-base md:text-xl font-medium">{t.hero.badgeBottom}</p>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 0.6, ease }}
          className="w-full flex-none min-h-[18vh] md:min-h-[24vh] relative z-0 flex items-center justify-center p-4"
        >
          <h2 className="text-[20vw] md:text-[12vw] leading-none font-sans font-bold tracking-tighter text-fg whitespace-nowrap text-center">
            adtract
          </h2>
        </motion.div>
      </section>

        </>
      )}

      <Problem lang={lang} variant={pick.p} />
      {pick.s === "S4" ? <FinderNight lang={lang} /> : pick.s === "S3" ? <FinderMap lang={lang} /> : pick.s === "S2" ? <FinderStage lang={lang} /> : <Finder lang={lang} />}
      <How lang={lang} variant={pick.h} />
      <Plans lang={lang} variant={pick.r} />
      <Included lang={lang} variant={pick.b} />
      {pick.t === "T1" && <NotIncluded lang={lang} />}
      <Faq lang={lang} variant={pick.f} />

      <Services lang={lang} />

      <Contact lang={lang} />

      <Footer lang={lang} />
      <Animations />
      {showPicker && <DesignPicker pick={pick} onChange={updatePick} />}
    </main>
    </MotionConfig>
  );
}
