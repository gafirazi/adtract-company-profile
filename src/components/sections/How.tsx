"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { copy, type Lang } from "@/content/site";
import { Shell, Title, pad, muted } from "./shared";

export type HowVariant = "H1" | "H2" | "H3" | "H4" | "H5";

export default function How({ lang, variant }: { lang: Lang; variant: HowVariant }) {
  if (variant === "H2") return <Rows lang={lang} />;
  if (variant === "H3") return <Stepper lang={lang} />;
  if (variant === "H4") return <Timeline lang={lang} />;
  if (variant === "H5") return <Pinned lang={lang} />;
  return <Chat lang={lang} />;
}

/* H1: the process as a chat */
function Chat({ lang }: { lang: Lang }) {
  const t = copy[lang].how;
  return (
    <Shell id="how" tone="dark">
      <div className={`${pad} py-16 md:py-24 grid lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
        <div>
          <Title>{t.title}</Title>
          <ol className="mt-10 flex flex-col gap-8">
            {t.steps.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span className="shrink-0 w-9 h-9 rounded-full bg-brand-neon text-black font-semibold flex items-center justify-center">
                  {i + 1}
                </span>
                <div>
                  <h3 className="text-xl md:text-2xl font-medium tracking-tight">{s.title}</h3>
                  <p className={`mt-1 text-base md:text-lg ${muted("dark")}`}>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="w-full max-w-md mx-auto lg:ml-auto">
          <div className="rounded-[2rem] border border-line-2 bg-surface p-4 md:p-5">
            <div className="flex items-center gap-3 pb-4 border-b border-line">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/images/adtract-logo-mark-brand.png" alt="" className="w-8 h-8" />
              <p className="font-medium">{t.chatTitle}</p>
            </div>
            <div className="flex flex-col gap-3 pt-5">
              {t.chat.map((m, i) =>
                m.k === "step" ? (
                  <p key={i} className="self-center my-2 px-3 py-1 rounded-full bg-fg/10 text-sm text-fg-2">
                    {m.t}
                  </p>
                ) : (
                  <p
                    key={i}
                    className={`max-w-[85%] px-4 py-2.5 text-base leading-snug rounded-2xl ${
                      m.k === "me"
                        ? "self-end bg-brand-neon text-black rounded-br-md"
                        : "self-start bg-surface-2 text-fg rounded-bl-md"
                    }`}
                  >
                    {m.t}
                  </p>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* H2: three big rows, each with what you send and what you get */
function Rows({ lang }: { lang: Lang }) {
  const t = copy[lang].how;
  return (
    <Shell id="how" tone="dark">
      <div className={`${pad} pt-16 md:pt-24 pb-10`}>
        <Title>{t.title}</Title>
      </div>
      <ol className="border-t border-line">
        {t.steps.map((s, i) => (
          <li
            key={s.title}
            className={`${pad} py-10 md:py-14 grid md:grid-cols-[1fr_1.2fr] gap-6 md:gap-16 hover:bg-surface transition-colors ${
              i > 0 ? "border-t border-line" : ""
            }`}
          >
            <div>
              <p className="text-accent text-lg font-medium mb-2">{i + 1}</p>
              <h3 className="text-3xl md:text-5xl font-medium tracking-tight leading-[1.05]">{s.title}</h3>
              <p className={`mt-3 text-base md:text-lg max-w-md ${muted("dark")}`}>{s.text}</p>
            </div>
            <dl className="grid sm:grid-cols-2 gap-6">
              <div>
                <dt className="text-base font-medium text-fg">{t.sendLabel}</dt>
                <dd className={`mt-2 text-base md:text-lg ${muted("dark")}`}>{s.send}</dd>
              </div>
              <div>
                <dt className="text-base font-medium text-accent">{t.getLabel}</dt>
                <dd className={`mt-2 text-base md:text-lg ${muted("dark")}`}>{s.get}</dd>
              </div>
            </dl>
          </li>
        ))}
      </ol>
    </Shell>
  );
}

/* H3: a clickable stepper */
function Stepper({ lang }: { lang: Lang }) {
  const t = copy[lang].how;
  const [active, setActive] = useState(0);
  const s = t.steps[active];
  return (
    <Shell id="how" tone="dark">
      <div className={`${pad} py-16 md:py-24`}>
        <Title>{t.title}</Title>
        <div className="mt-10 md:mt-14 grid md:grid-cols-[0.8fr_1.2fr] gap-8 md:gap-16">
          <div role="tablist" aria-label={t.title} className="flex md:flex-col gap-2 md:gap-0 overflow-x-auto">
            {t.steps.map((st, i) => (
              <button
                key={st.title}
                type="button"
                role="tab"
                aria-selected={i === active}
                onClick={() => setActive(i)}
                className={`text-left flex items-center gap-4 px-4 md:px-0 md:py-5 py-3 md:border-l-4 md:pl-6 whitespace-nowrap md:whitespace-normal rounded-full md:rounded-none transition-colors ${
                  i === active
                    ? "bg-brand-neon text-black md:bg-transparent md:text-fg md:border-accent"
                    : "text-fg-2 hover:text-fg md:border-line-2"
                }`}
              >
                <span className="font-semibold">{i + 1}</span>
                <span className="text-lg md:text-2xl font-medium">{st.title}</span>
              </button>
            ))}
          </div>

          <div role="tabpanel" className="border border-line-2 p-6 md:p-10">
            <h3 className="text-2xl md:text-4xl font-medium tracking-tight">{s.title}</h3>
            <p className={`mt-3 text-base md:text-lg ${muted("dark")}`}>{s.text}</p>
            <dl className="mt-8 grid sm:grid-cols-2 gap-6">
              <div>
                <dt className="text-base font-medium">{t.sendLabel}</dt>
                <dd className={`mt-2 text-base md:text-lg ${muted("dark")}`}>{s.send}</dd>
              </div>
              <div>
                <dt className="text-base font-medium text-accent">{t.getLabel}</dt>
                <dd className={`mt-2 text-base md:text-lg ${muted("dark")}`}>{s.get}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </Shell>
  );
}

/* H4: a vertical timeline */
function Timeline({ lang }: { lang: Lang }) {
  const t = copy[lang].how;
  return (
    <Shell id="how" tone="dark">
      <div className={`${pad} py-16 md:py-24`}>
        <Title>{t.title}</Title>
        <ol className="relative mt-12 md:mt-16 flex flex-col gap-12 md:gap-16">
          <span aria-hidden className="absolute top-0 bottom-0 left-5 md:left-1/2 w-px bg-fg/20" />
          {t.steps.map((s, i) => {
            const rightSide = i % 2 === 0;
            return (
              <li
                key={s.title}
                className={`relative pl-16 md:pl-0 md:w-1/2 ${
                  rightSide ? "md:ml-auto md:pl-14" : "md:mr-auto md:pr-14 md:text-right"
                }`}
              >
                <span
                  className={`absolute top-0 left-0 w-10 h-10 rounded-full ${["bg-brand-neon", "bg-brand-2", "bg-brand-3"][i % 3]} text-black font-semibold flex items-center justify-center ${
                    rightSide ? "md:-translate-x-1/2" : "md:left-auto md:right-0 md:translate-x-1/2"
                  }`}
                >
                  {i + 1}
                </span>
                <h3 className="text-2xl md:text-4xl font-medium tracking-tight leading-tight">{s.title}</h3>
                <p className={`mt-2 text-base md:text-lg ${muted("dark")}`}>{s.text}</p>
                <p className={`mt-4 text-base ${muted("dark")}`}>
                  <span className="text-fg font-medium">{t.getLabel}: </span>
                  {s.get}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </Shell>
  );
}

/* H5: pinned, scroll-driven story. The screen stays put, the ruler pill travels, each step draws its own line art. */
const STEP_AT = [0.1, 0.5, 0.9]; // scroll progress that parks on each step (used by the dots)
const stepOf = (v: number) => (v < 0.3 ? 0 : v < 0.7 ? 1 : 2);

const reduceQuery = "(prefers-reduced-motion: reduce)";
const subscribeReduce = (cb: () => void) => {
  const mq = window.matchMedia(reduceQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

function Pinned({ lang }: { lang: Lang }) {
  // The server always renders the story; the browser switches after hydration, so the two never disagree.
  const reduce = useSyncExternalStore(subscribeReduce, () => window.matchMedia(reduceQuery).matches, () => false);
  if (reduce) return <Timeline lang={lang} />;
  return <PinnedStory lang={lang} />;
}

function PinnedStory({ lang }: { lang: Lang }) {
  const t = copy[lang].how;
  const ref = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(stepOf(v)));

  // 0..1 along the ruler: parks on each dot, travels between them
  const pos = useTransform(scrollYProgress, [0, 0.2, 0.4, 0.6, 0.8, 1], [0, 0, 0.5, 0.5, 1, 1]);
  const smooth = useSpring(pos, { stiffness: 140, damping: 22, mass: 0.6 });
  const fill = useTransform(smooth, (v) => `${v * 100}%`);
  const head = useTransform(smooth, (v) => `${v * 100}%`);

  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const dist = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + dist * STEP_AT[i], behavior: "smooth" });
  };

  const s = t.steps[active];

  return (
    <section id="how" ref={ref} className="w-full bg-bg text-fg" style={{ height: "360vh" }}>
      <div className="sticky top-0 h-[100dvh] flex flex-col pb-20 pt-24 md:pb-10 md:pt-28">
        <div className={`${pad} my-auto flex flex-col gap-6 md:gap-8`}>
          <Title>{t.title}</Title>

          <div className="grid md:grid-cols-[1fr_1.1fr] gap-6 md:gap-14 items-center">
            <div className="order-2 md:order-1 min-h-[210px] md:min-h-[280px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={active}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="text-7xl md:text-8xl font-medium tracking-tighter leading-none text-accent tabular-nums">
                    {active + 1}
                  </p>
                  <h3 className="mt-4 text-2xl md:text-4xl font-medium tracking-tight leading-tight">{s.title}</h3>
                  <p className={`mt-3 text-base md:text-lg max-w-md ${muted("dark")}`}>{s.text}</p>
                  <p className={`mt-5 text-base max-w-md ${muted("dark")}`}>
                    <span className="text-fg font-medium">{t.getLabel}: </span>
                    {s.get}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="order-1 md:order-2 relative aspect-[4/3] max-h-[34dvh] md:max-h-[40dvh] w-full bg-surface border border-line glow-bottom [--glow-h:45%]">
              <svg viewBox="0 0 400 300" fill="none" className="relative z-10 h-full w-full p-4 md:p-6" aria-hidden>
                <Art0 on={active === 0} />
                <Art1 on={active === 1} />
                <Art2 on={active === 2} />
              </svg>
            </div>
          </div>

          {/* ruler */}
          <div className="relative mx-[18px] mt-2 h-14 md:mx-0 md:mt-4">
            <div
              aria-hidden
              className="absolute left-0 right-0 top-3 h-2 opacity-40"
              style={{
                backgroundImage: "repeating-linear-gradient(to right, var(--fg) 0 1px, transparent 1px 12px)",
                maskImage: "linear-gradient(to bottom, transparent 0, #000 0)",
              }}
            />
            <div aria-hidden className="absolute left-0 right-0 top-[15px] h-px bg-fg/25" />
            <motion.div aria-hidden className="absolute left-0 top-[13px] h-[5px] bg-brand-neon" style={{ width: fill }} />
            <motion.span
              aria-hidden
              className="absolute top-[5px] -ml-[18px] flex h-[22px] w-9 items-center justify-center bg-brand-neon text-xs font-semibold text-black shadow-[0_4px_14px_rgba(var(--brand-rgb),0.45)]"
              style={{ left: head }}
            >
              {active + 1}
            </motion.span>
            {t.steps.map((st, i) => (
              <button
                key={st.title}
                type="button"
                aria-label={`${i + 1}. ${st.title}`}
                aria-current={i === active ? "step" : undefined}
                onClick={() => goTo(i)}
                className={`absolute top-0 flex flex-col items-center gap-3 ${
                  i === 0 ? "left-0 items-start" : i === 1 ? "left-1/2 -translate-x-1/2" : "right-0 items-end"
                }`}
              >
                <span
                  className={`block h-[30px] w-px ${i <= active ? "bg-transparent" : "bg-fg/40"}`}
                />
                <span
                  className={`hidden sm:block text-sm font-medium transition-colors ${
                    i === active ? "text-fg" : "text-fg-3"
                  }`}
                >
                  {st.title}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Line({ d, on, delay = 0, color = "var(--fg)", w = 2.5 }: { d: string; on: boolean; delay?: number; color?: string; w?: number }) {
  return (
    <motion.path
      d={d}
      stroke={color}
      strokeWidth={w}
      strokeLinecap="round"
      strokeLinejoin="round"
      initial={false}
      animate={{ pathLength: on ? 1 : 0, opacity: on ? 1 : 0 }}
      transition={{ duration: on ? 0.8 : 0.25, delay: on ? delay : 0, ease: "easeOut" }}
    />
  );
}

const C1 = "var(--c1)";
const C2 = "var(--c2)";
const C3 = "var(--c3)";

/* 1: brief goes into a chat */
function Art0({ on }: { on: boolean }) {
  return (
    <g>
      <Line on={on} d="M120 100 h170 v92 h-100 l-26 24 v-24 h-44 z" />
      <Line on={on} delay={0.5} color={C1} d="M142 130 h96" />
      <Line on={on} delay={0.6} d="M142 154 h64" />
      {/* photo */}
      <Line on={on} delay={0.1} d="M24 28 h92 v66 h-92 z" />
      <Line on={on} delay={0.3} color={C3} d="M32 86 l26 -30 l20 22 l14 -14 l16 18" />
      <Line on={on} delay={0.4} color={C2} d="M96 48 a7 7 0 1 0 0.1 0" />
      <Line on={on} delay={0.35} d="M104 98 q24 0 30 14" color={C1} w={2} />
      {/* logo */}
      <Line on={on} delay={0.2} d="M372 62 a32 32 0 1 0 -64 0 a32 32 0 1 0 64 0" />
      <Line on={on} delay={0.45} color={C1} d="M340 44 l8 13 l15 2 l-11 10 l3 15 l-15 -8 l-15 8 l3 -15 l-11 -10 l15 -2 z" />
      <Line on={on} delay={0.4} d="M300 100 q-12 -4 -14 6" color={C1} w={2} />
      {/* document */}
      <Line on={on} delay={0.3} d="M318 188 h62 v92 h-62 z" />
      <Line on={on} delay={0.6} color={C2} d="M328 208 h42 M328 224 h42 M328 240 h26" w={2} />
      <Line on={on} delay={0.5} d="M312 214 q-20 -4 -22 -18" color={C1} w={2} />
      {/* send arrow */}
      <Line on={on} delay={0.9} color={C2} d="M30 250 h70 m-12 -12 l12 12 l-12 12" />
    </g>
  );
}

/* 2: site is designed and goes live */
function Art1({ on }: { on: boolean }) {
  return (
    <g>
      <Line on={on} d="M36 30 h328 v240 h-328 z" />
      <Line on={on} delay={0.15} d="M36 66 h328" />
      <Line on={on} delay={0.2} color={C2} d="M62 48 a5 5 0 1 0 -10 0 a5 5 0 1 0 10 0" w={2} />
      <Line on={on} delay={0.25} color={C3} d="M82 48 a5 5 0 1 0 -10 0 a5 5 0 1 0 10 0" w={2} />
      <Line on={on} delay={0.3} color={C1} d="M102 48 a5 5 0 1 0 -10 0 a5 5 0 1 0 10 0" w={2} />
      <Line on={on} delay={0.35} d="M126 38 h180 v20 h-180 z" w={2} />
      <Line on={on} delay={0.5} color={C1} d="M136 48 h10" w={2} />
      <Line on={on} delay={0.45} d="M60 100 h130 M60 124 h92" w={3} />
      <Line on={on} delay={0.6} color={C1} d="M60 152 h64 v24 h-64 z" />
      <Line on={on} delay={0.55} d="M226 92 h110 v90 h-110 z" />
      <Line on={on} delay={0.7} color={C3} d="M234 174 l30 -36 l24 28 l16 -18 l24 26" />
      <Line on={on} delay={0.65} color={C2} d="M312 112 a8 8 0 1 0 0.1 0" />
      <Line on={on} delay={0.75} d="M60 204 h82 v46 h-82 z M160 204 h82 v46 h-82 z M260 204 h76 v46 h-76 z" w={2} />
      <Line on={on} delay={1} color={C2} d="M290 200 v34 l9 -9 l9 17 l7 -3 l-9 -17 h12 z" />
    </g>
  );
}

/* 3: kept safe and up to date */
function Art2({ on }: { on: boolean }) {
  return (
    <g>
      <Line on={on} d="M200 36 l88 30 v72 c0 54 -38 88 -88 108 c-50 -20 -88 -54 -88 -108 v-72 z" />
      <Line on={on} delay={0.5} color={C1} w={4} d="M160 148 l30 30 l56 -64" />
      <Line on={on} delay={0.3} color={C2} d="M62 168 a62 62 0 0 1 22 -78 M84 90 l-16 2 M84 90 l-2 16" />
      <Line on={on} delay={0.45} color={C3} d="M338 132 a62 62 0 0 1 -22 78 M316 210 l16 -2 M316 210 l2 -16" />
      <Line on={on} delay={0.8} d="M52 244 h50 M52 262 h34" w={2} />
      <Line on={on} delay={0.9} color={C1} d="M298 244 h50 M314 262 h34" w={2} />
    </g>
  );
}
