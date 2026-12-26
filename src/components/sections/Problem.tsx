"use client";

import { useState } from "react";
import { cost, oldCost, tpl, type Lang } from "@/content/site";
import { useCopy, useCurrency } from "@/lib/currency";
import { Shell, Title, pad, muted } from "./shared";

export type ProblemVariant = "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7" | "P8";

export default function Problem({ lang, variant }: { lang: Lang; variant: ProblemVariant }) {
  if (variant === "P5") return <Split lang={lang} />;
  if (variant === "P6") return <Stack lang={lang} />;
  if (variant === "P7") return <Bars lang={lang} />;
  if (variant === "P8") return <BigNumbers lang={lang} />;
  if (variant === "P2") return <Chart lang={lang} />;
  if (variant === "P3") return <Statement lang={lang} />;
  if (variant === "P4") return <Story lang={lang} />;
  return <Ledger lang={lang} />;
}

/* P1: a bill that toggles between the usual way and Adtract */
function Ledger({ lang }: { lang: Lang }) {
  const t = useCopy(lang).problem;
  const { cur, m } = useCurrency(lang);
  const c = cost[cur];
  const [mode, setMode] = useState<"old" | "new">("old");
  const oldTotal = c.build + c.monthly * 12;
  const newTotal = c.adtract * 12;

  const btn = (on: boolean) =>
    `px-5 py-2.5 text-base font-medium transition-colors ${
      on ? "bg-black text-white" : "text-black/70 hover:text-black"
    }`;

  return (
    <Shell tone="light">
      <div className={`${pad} py-16 md:py-24 grid md:grid-cols-2 gap-10 md:gap-16 items-start`}>
        <div>
          <Title tone="light">{t.title}</Title>
          <p className={`mt-5 text-lg max-w-md ${muted("light")}`}>{t.lead}</p>

          <div className="mt-8 inline-flex border border-black/20 p-1" role="group">
            <button type="button" aria-pressed={mode === "old"} onClick={() => setMode("old")} className={btn(mode === "old")}>
              {t.ledger.toggleOld}
            </button>
            <button type="button" aria-pressed={mode === "new"} onClick={() => setMode("new")} className={btn(mode === "new")}>
              {t.ledger.toggleNew}
            </button>
          </div>

          <p className="mt-10 text-3xl md:text-4xl font-medium tracking-tight leading-tight">{t.solution}</p>
        </div>

        <div>
          <div className="bg-white border border-black/15 p-6 md:p-8 tabular-nums">
            <p className="text-xl font-medium mb-6">{mode === "old" ? t.ledger.oldTitle : t.ledger.newTitle}</p>

            {mode === "old" ? (
              <>
                <Row label={t.ledger.build} sub={t.ledger.buildSub} amount={m(c.build)} />
                <Row label={t.ledger.maintenance} sub={tpl(t.ledger.maintenanceSub, { monthly: m(c.monthly) })} amount={m(c.monthly * 12)} />
                <Total label={t.ledger.total12} amount={m(oldTotal)} />
                <p className="mt-4 text-sm text-black/70">{tpl(t.ledger.renewalNote, { renewal: m(c.renewal) })}</p>
              </>
            ) : (
              <>
                <Row label={t.ledger.build} sub="" amount={m(0)} />
                <Row label={t.ledger.domainHosting} sub="" amount={t.ledger.included} accent />
                <Row label={t.ledger.care} sub="" amount={t.ledger.included} accent />
                <Total label={t.ledger.total12} amount={m(newTotal)} sub={`12 × ${m(c.adtract)}`} />
                <p className="mt-4 text-sm font-medium">{tpl(t.ledger.diff, { diff: m(oldTotal - newTotal) })}</p>
              </>
            )}
          </div>
          <p className="mt-3 text-sm text-black/70">{t.ledger.caption}</p>
        </div>
      </div>
    </Shell>
  );
}

function Row({ label, sub, amount, accent }: { label: string; sub: string; amount: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline justify-between gap-4 py-4 border-b border-dashed border-black/25">
      <div>
        <p className="text-lg">{label}</p>
        {sub && <p className="text-sm text-black/70">{sub}</p>}
      </div>
      <p className={`text-lg font-medium shrink-0 ${accent ? "bg-brand-neon px-2 rounded" : ""}`}>{amount}</p>
    </div>
  );
}

function Total({ label, amount, sub }: { label: string; amount: string; sub?: string }) {
  return (
    <div className="flex items-end justify-between gap-4 pt-6">
      <div>
        <p className="text-lg font-medium">{label}</p>
        {sub && <p className="text-sm text-black/70">{sub}</p>}
      </div>
      <p className="text-3xl md:text-4xl font-bold tracking-tight">{amount}</p>
    </div>
  );
}

/* P2: cumulative cost over 24 months, drawn as a line chart */
function Chart({ lang }: { lang: Lang }) {
  const t = useCopy(lang).problem;
  const { cur, m } = useCurrency(lang);
  const c = cost[cur];
  const W = 640;
  const H = 320;
  const L = 16;
  const R = 16;
  const T = 24;
  const B = 40;
  const months = 24;
  const maxY = oldCost(c, months);
  const x = (mo: number) => L + (mo / months) * (W - L - R);
  const y = (v: number) => H - B - (v / maxY) * (H - T - B);
  const pts = (fn: (mo: number) => number) =>
    Array.from({ length: months + 1 }, (_, i) => `${x(i).toFixed(1)},${y(fn(i)).toFixed(1)}`).join(" ");
  const oldEnd = oldCost(c, months);
  const newEnd = c.adtract * months;

  return (
    <Shell tone="dark">
      <div className={`${pad} py-16 md:py-24 grid lg:grid-cols-[0.8fr_1.2fr] gap-10 lg:gap-16 items-center`}>
        <div>
          <Title>{t.title}</Title>
          <p className={`mt-5 text-lg max-w-md ${muted("dark")}`}>{t.lead}</p>
          <dl className="mt-8 flex flex-col gap-5">
            <div>
              <dt className="flex items-center gap-2 text-base text-fg-2">
                <span className="inline-block w-5 h-[3px] bg-white" aria-hidden />
                {t.chart.old}
              </dt>
              <dd className="text-3xl md:text-4xl font-semibold tracking-tight tabular-nums">{m(oldEnd)}</dd>
            </div>
            <div>
              <dt className="flex items-center gap-2 text-base text-fg-2">
                <span className="inline-block w-5 h-[3px] bg-brand-neon" aria-hidden />
                {t.chart.now}
              </dt>
              <dd className="text-3xl md:text-4xl font-semibold tracking-tight tabular-nums text-accent">{m(newEnd)}</dd>
            </div>
          </dl>
          <p className="mt-6 text-sm text-fg-2">{t.chart.total}. {t.chart.caption}</p>
        </div>

        <figure>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={tpl(t.chart.alt, { old: m(oldEnd), now: m(newEnd) })}
            className="w-full h-auto"
          >
            {[0.25, 0.5, 0.75, 1].map((g) => (
              <line key={g} x1={L} x2={W - R} y1={y(maxY * g)} y2={y(maxY * g)} stroke="#ffffff" strokeOpacity="0.1" />
            ))}
            <line x1={L} x2={W - R} y1={y(0)} y2={y(0)} stroke="#ffffff" strokeOpacity="0.4" />
            <polyline points={pts((mo) => oldCost(c, mo))} fill="none" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
            <polyline points={pts((mo) => c.adtract * mo)} fill="none" stroke="var(--brand)" strokeWidth="4" strokeLinejoin="round" />
            {[0, 12, 24].map((mo) => (
              <text key={mo} x={x(mo)} y={H - 12} fill="#b5b5b5" fontSize="14" textAnchor={mo === 0 ? "start" : mo === 24 ? "end" : "middle"}>
                {mo} {mo === 24 ? t.chart.months : ""}
              </text>
            ))}
          </svg>
        </figure>
      </div>
    </Shell>
  );
}

/* P3: a giant statement, the old costs struck out */
function Statement({ lang }: { lang: Lang }) {
  const t = useCopy(lang).problem;
  return (
    <Shell tone="neon">
      <div className={`${pad} py-16 md:py-28`}>
        <h2 className="sr-only">{t.title}</h2>
        <div className="flex flex-col gap-2 md:gap-3">
          {t.statement.map((line) => (
            <p
              key={line}
              className="text-[9vw] md:text-[5.2vw] leading-[1.05] font-medium tracking-tight text-black/50 line-through decoration-black decoration-[0.07em]"
            >
              {line}
            </p>
          ))}
          <p className="mt-6 md:mt-10 text-[11vw] md:text-[7.5vw] leading-[1] font-bold tracking-tighter">{t.solution}</p>
        </div>
        <p className="mt-8 text-lg md:text-xl max-w-xl text-black/80">{t.lead}</p>
      </div>
    </Shell>
  );
}

/* P4: two businesses side by side */
function Story({ lang }: { lang: Lang }) {
  const t = useCopy(lang).problem;
  const { cur, m } = useCurrency(lang);
  const c = cost[cur];
  const vars = {
    build: m(c.build),
    monthly: m(c.monthly),
    renewal: m(c.renewal),
    adtract: m(c.adtract),
    oldTotal: m(oldCost(c, 24)),
    newTotal: m(c.adtract * 24),
  };

  return (
    <Shell tone="light">
      <div className={`${pad} py-16 md:py-24`}>
        <Title tone="light">{t.story.title}</Title>

        <div className="mt-10 md:mt-14 border border-black/15 bg-white">
          <div className="hidden md:grid grid-cols-[0.7fr_1.3fr_1.3fr] border-b border-black/15">
            <div />
            <p className="px-6 py-4 text-lg font-medium">{t.story.colA}</p>
            <p className="px-6 py-4 text-lg font-medium bg-brand-neon">{t.story.colB}</p>
          </div>
          {t.story.rows.map((r, i) => {
            const last = i === t.story.rows.length - 1;
            return (
              <div
                key={r.when}
                className={`grid md:grid-cols-[0.7fr_1.3fr_1.3fr] ${i > 0 ? "border-t border-black/15" : ""}`}
              >
                <p className="px-6 pt-5 md:py-5 text-base font-medium text-black/70">{r.when}</p>
                <div className="px-6 py-3 md:py-5">
                  <p className="md:hidden text-sm text-black/70">{t.story.colA}</p>
                  <p className={`tabular-nums ${last ? "text-2xl md:text-3xl font-bold" : "text-lg"}`}>{tpl(r.a, vars)}</p>
                </div>
                <div className="px-6 pb-5 pt-3 md:py-5 md:bg-brand-neon/40">
                  <p className="md:hidden text-sm text-black/70">{t.story.colB}</p>
                  <p className={`tabular-nums ${last ? "text-2xl md:text-3xl font-bold" : "text-lg"}`}>{tpl(r.b, vars)}</p>
                </div>
              </div>
            );
          })}
        </div>
        <p className="mt-3 text-sm text-black/70">{t.story.caption}</p>
      </div>
    </Shell>
  );
}

/* Shared figures for the first-view comparisons (nothing to click) */
function useFigures(lang: Lang) {
  const { cur, m } = useCurrency(lang);
  const c = cost[cur];
  return { c, m, oldEnd: oldCost(c, 24), newEnd: c.adtract * 24 };
}

/* P5: split screen, usual way against Adtract, both totals in view at once */
function Split({ lang }: { lang: Lang }) {
  const t = useCopy(lang).problem;
  const { c, m } = useFigures(lang);
  const oldEnd = c.build + c.monthly * 12 + c.renewal;
  const newEnd = c.adtract * 12;
  const vars = { build: m(c.build), monthly: m(c.monthly), renewal: m(c.renewal), adtract: m(c.adtract) };
  const sp = t.split;
  return (
    <Shell tone="dark">
      <div className={`${pad} pt-16 md:pt-24 pb-10`}>
        <Title>{t.title}</Title>
        <p data-gsap="fade" data-delay="0.1" className={`mt-5 text-lg max-w-xl ${muted("dark")}`}>{t.lead}</p>
      </div>
      <div className={`${pad} pb-8`}>
      <div data-gsap-group data-stagger="0.18" className="grid md:grid-cols-2 border border-line">
        <div data-gsap-item data-from="left" className="px-6 md:px-10 py-10 md:py-12 md:border-r border-line">
          <p className="text-lg font-medium text-fg-2">{sp.colA}</p>
          <p data-gsap="count" className="mt-4 text-5xl md:text-7xl font-bold tracking-tighter tabular-nums">{m(oldEnd)}</p>
          <p className="mt-1 text-base text-fg-2">{t.split.total}</p>
          <ul data-gsap-group data-from="left" data-stagger="0.12" data-delay="0.3" className="mt-8 flex flex-col">
            {sp.rows.map((r) => (
              <li data-gsap-item key={r.label} className="grid grid-cols-[7.5rem_1fr] md:grid-cols-[9rem_1fr] gap-4 py-3 border-t border-line text-base">
                <span className="text-fg-2">{r.label}</span>
                <span>{tpl(r.a, vars)}</span>
              </li>
            ))}
          </ul>
        </div>
        <div data-gsap-item data-from="right" className="px-6 md:px-10 pt-10 md:pt-12 pb-64 bg-surface text-fg glow-bottom [--glow-h:16rem]">
          <p className="text-lg font-medium">{sp.colB}</p>
          <p data-gsap="count" className="mt-4 text-5xl md:text-7xl font-bold tracking-tighter tabular-nums">{m(newEnd)}</p>
          <p className="mt-1 text-base text-fg-2">{t.split.total}</p>
          <ul data-gsap-group data-from="left" data-stagger="0.12" data-delay="0.5" className="mt-8 flex flex-col">
            {sp.rows.map((r) => (
              <li data-gsap-item key={r.label} className="grid grid-cols-[7.5rem_1fr] md:grid-cols-[9rem_1fr] gap-4 py-3 border-t border-line text-base">
                <span className="text-fg-2">{r.label}</span>
                <span>{tpl(r.b, vars)}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p data-gsap="fade" className="mt-3 text-sm text-fg-3">{sp.caption}</p>
      </div>
    </Shell>
  );
}

/* P6: the usual bills piled up on the left, one single bill on the right */
function Stack({ lang }: { lang: Lang }) {
  const t = useCopy(lang).problem;
  const { c, m, oldEnd } = useFigures(lang);
  const bills = [
    { label: t.ledger.build, amount: m(c.build), tilt: "-rotate-2 md:-rotate-3", shift: "" },
    { label: t.ledger.maintenance, amount: m(c.monthly * 12), tilt: "rotate-1 md:rotate-2", shift: "ml-4 md:ml-10 mt-3" },
    { label: t.story.rows[2].when, amount: m(c.renewal), tilt: "-rotate-1", shift: "ml-1 md:ml-4 mt-3" },
  ];
  return (
    <Shell tone="light">
      <div className={`${pad} py-16 md:py-24 grid md:grid-cols-2 gap-14 md:gap-16 items-center`}>
        <div>
          <Title tone="light">{t.title}</Title>
          <div className="mt-10 max-w-md">
            {bills.map((b) => (
              <div
                key={b.label}
                className={`bg-white border border-black/20 px-5 py-4 flex items-baseline justify-between gap-4 tabular-nums shadow-[4px_4px_0_#050505] ${b.tilt} ${b.shift}`}
              >
                <p className="text-lg">{b.label}</p>
                <p className="text-xl font-semibold shrink-0">{b.amount}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-base text-black/70">
            {t.chart.total}: <span className="font-semibold text-black tabular-nums">{m(oldEnd)}</span>
          </p>
        </div>
        <div className="bg-brand-neon border border-black p-8 md:p-12">
          <p className="text-lg font-medium">{t.chart.now}</p>
          <p className="mt-4 text-5xl md:text-7xl font-bold tracking-tighter tabular-nums">{m(c.adtract)}</p>
          <p className="mt-1 text-base text-black/75">{t.story.rows[1].b.replace("{adtract}, ", "").replace("{adtract}", "")}</p>
          <p className="mt-8 text-2xl md:text-3xl font-medium tracking-tight leading-tight">{t.solution}</p>
          <p className="mt-6 text-sm text-black/75">{t.ledger.caption}</p>
        </div>
      </div>
    </Shell>
  );
}

/* P7: two bars drawn to the same scale, the difference is visible at a glance */
function Bars({ lang }: { lang: Lang }) {
  const t = useCopy(lang).problem;
  const { m, oldEnd, newEnd } = useFigures(lang);
  const pct = Math.round((newEnd / oldEnd) * 100);
  return (
    <Shell tone="dark">
      <div className={`${pad} py-16 md:py-24`}>
        <Title>{t.title}</Title>
        <p className={`mt-5 text-lg max-w-xl ${muted("dark")}`}>{t.lead}</p>
        <p className="mt-10 text-base text-fg-2">{t.chart.title}</p>

        <div className="mt-4 flex flex-col gap-4" role="img" aria-label={tpl(t.chart.alt, { old: m(oldEnd), now: m(newEnd) })}>
          <div className="bg-white text-black h-24 md:h-32 flex items-center justify-between gap-4 px-5 md:px-8">
            <p className="text-lg md:text-2xl font-medium">{t.chart.old}</p>
            <p className="text-3xl md:text-6xl font-bold tracking-tighter tabular-nums">{m(oldEnd)}</p>
          </div>
          <div style={{ width: `max(${pct}%, 220px)` }} className="bg-brand-neon text-black h-24 md:h-32 flex items-center justify-between gap-4 px-5 md:px-8">
            <p className="text-lg md:text-2xl font-medium">{t.chart.now}</p>
            <p className="text-3xl md:text-6xl font-bold tracking-tighter tabular-nums">{m(newEnd)}</p>
          </div>
        </div>

        <div className="mt-10 grid md:grid-cols-[1fr_auto] gap-6 items-end">
          <p className="text-3xl md:text-5xl font-medium tracking-tight leading-tight max-w-2xl">{t.solution}</p>
          <p className="text-sm text-fg-2 max-w-xs">{t.chart.caption}</p>
        </div>
      </div>
    </Shell>
  );
}

/* P8: huge typographic numbers, old total struck out, new total below */
function BigNumbers({ lang }: { lang: Lang }) {
  const t = useCopy(lang).problem;
  const { m, oldEnd, newEnd } = useFigures(lang);
  return (
    <Shell tone="light">
      <div className={`${pad} py-16 md:py-24`}>
        <Title tone="light">{t.title}</Title>
        <div className="mt-10 md:mt-14 grid md:grid-cols-[auto_1fr] gap-x-10 gap-y-2 items-baseline">
          <p className="text-base text-black/70">{t.story.colA}</p>
          <p className="text-[13vw] md:text-[9vw] leading-none font-bold tracking-tighter tabular-nums text-black/45 line-through decoration-black decoration-[0.05em]">
            {m(oldEnd)}
          </p>
          <p className="mt-6 md:mt-0 text-base font-medium">{t.story.colB}</p>
          <p className="text-[15vw] md:text-[11vw] leading-none font-bold tracking-tighter tabular-nums">
            <span className="bg-brand-neon px-3 -mx-3">{m(newEnd)}</span>
          </p>
        </div>
        <div className="mt-10 flex flex-wrap items-baseline justify-between gap-4 border-t border-black/20 pt-6">
          <p className="text-2xl md:text-3xl font-medium tracking-tight">{t.solution}</p>
          <p className="text-sm text-black/70">
            {t.chart.total}. {t.chart.caption}
          </p>
        </div>
      </div>
    </Shell>
  );
}
