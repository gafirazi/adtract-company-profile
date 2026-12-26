"use client";

import { useState } from "react";
import { ArrowRight, Check, ChevronDown, Minus } from "lucide-react";
import { contactHref, type Lang, type Plan } from "@/content/site";
import { useCopy } from "@/lib/currency";
import { Shell, Title, pad, muted } from "./shared";

export type PlansVariant = "R1" | "R2" | "R3" | "R4";

export default function Plans({ lang, variant }: { lang: Lang; variant: PlansVariant }) {
  const t = useCopy(lang).plans;
  return (
    <Shell id="plans" tone="dark">
      <div className={`${pad} pt-16 md:pt-24 pb-10`}>
        <Title>{t.title}</Title>
        <p data-gsap="fade" data-delay="0.1" className={`mt-4 text-lg ${muted("dark")}`}>{t.sub}</p>
      </div>

      {variant === "R2" && <AccordionRows lang={lang} />}
      {variant === "R3" && <Selector lang={lang} />}
      {variant === "R4" && <Table lang={lang} />}
      {variant === "R1" && <Cards lang={lang} />}

      <p data-gsap="fade" className={`${pad} py-8 text-base ${muted("dark")}`}>{t.note}</p>
    </Shell>
  );
}

/* R1: four cards */
function Cards({ lang, highlightIndex }: { lang: Lang; highlightIndex?: number }) {
  const t = useCopy(lang).plans;
  const contact = contactHref(lang);
  return (
    <div className={pad}>
    <div data-gsap-group data-stagger="0.12" className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 border border-line divide-y md:divide-y-0 xl:divide-x divide-line">
      {t.items.map((p, i) => {
        const hl = highlightIndex === undefined ? !!p.highlight : i === highlightIndex;
        return (
          <div
            key={p.name}
            data-gsap-item
            className={`flex flex-col px-6 py-8 md:py-10 md:border-b xl:border-b-0 md:border-line ${
              hl ? "grad-pop-2 text-black" : ""
            }`}
          >
            <h3 className="text-2xl font-medium tracking-tight">{p.name}</h3>
            <p className={`mt-1 text-base leading-snug min-h-[48px] ${hl ? "text-black/75" : muted("dark")}`}>{p.tagline}</p>

            <div className="mt-6 mb-6">
              {p.price ? (
                <p className="flex flex-wrap items-baseline gap-x-2">
                  <span className="text-3xl font-bold tracking-tight">{p.price}</span>
                  <span className={`text-base ${hl ? "text-black/75" : muted("dark")}`}>{t.perMonth}</span>
                </p>
              ) : (
                <p className="text-3xl font-bold tracking-tight">{p.priceNote}</p>
              )}
            </div>

            {p.lead && (
              <p className={`text-base font-medium mb-3 ${hl ? "text-black" : "text-accent"}`}>{p.lead}</p>
            )}
            <ul data-gsap-group data-from="left" data-stagger="0.06" data-delay="0.25" className="flex flex-col gap-3 flex-1">
              {p.features.map((f) => (
                <li data-gsap-item key={f} className="flex gap-3 text-base leading-snug">
                  <Check className={`w-5 h-5 mt-0.5 shrink-0 ${hl ? "text-black" : "text-accent"}`} />
                  <span className={hl ? "text-black/90" : "text-fg-2"}>{f}</span>
                </li>
              ))}
            </ul>

            <a
              href={contact}
              className={`mt-8 inline-flex items-center justify-center gap-2 font-medium px-6 py-3 transition-colors ${
                hl ? "bg-black text-white hover:bg-[#1a1a1a]" : "border border-line-2 text-fg hover:border-accent hover:text-accent"
              }`}
            >
              {p.cta}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        );
      })}
    </div>
    </div>
  );
}

/* R2: one expandable row per plan (native details, readable without JS) */
function AccordionRows({ lang }: { lang: Lang }) {
  const t = useCopy(lang).plans;
  const contact = contactHref(lang);
  return (
    <div className="border-t border-line">
      {t.items.map((p) => (
        <details key={p.name} open={p.highlight} className="group border-b border-line last:border-b-0">
          <summary
            className={`${pad} py-6 md:py-8 flex items-center gap-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden hover:bg-surface`}
          >
            <div className="flex-1 min-w-0">
              <h3 className="text-3xl md:text-5xl font-medium tracking-tight">{p.name}</h3>
              <p className={`mt-1 text-base ${muted("dark")}`}>{p.tagline}</p>
            </div>
            <p className="text-xl md:text-3xl font-semibold tabular-nums text-right">
              {p.price ?? p.priceNote}
              {p.price && <span className={`block text-sm font-normal ${muted("dark")}`}>{t.perMonth}</span>}
            </p>
            <ChevronDown className="w-6 h-6 shrink-0 transition-transform group-open:rotate-180" aria-hidden />
          </summary>
          <div className={`${pad} pb-8 grid md:grid-cols-[1fr_auto] gap-6 items-end`}>
            <div>
              {p.lead && <p className="text-base font-medium text-accent mb-3">{p.lead}</p>}
              <ul className="grid sm:grid-cols-2 gap-x-10 gap-y-3 max-w-3xl">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3 text-base leading-snug">
                    <Check className="w-5 h-5 mt-0.5 shrink-0 text-accent" />
                    <span className="text-fg-2">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={contact}
              className="inline-flex items-center justify-center gap-2 bg-brand-neon text-black font-medium px-6 py-3 hover:bg-brand-hover transition-colors"
            >
              {p.cta}
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </details>
      ))}
    </div>
  );
}

/* R3: three questions, then a recommendation, with all the cards below */
function Selector({ lang }: { lang: Lang }) {
  const t = useCopy(lang).plans;
  const s = t.selector;
  const [answers, setAnswers] = useState<(number | null)[]>(() => s.questions.map(() => null));
  const done = answers.every((a) => a !== null);
  const tier = done ? Math.max(...(answers as number[])) : null;
  const rec: Plan | null = tier === null ? null : t.items[tier];

  return (
    <>
      <div className={`${pad} py-10 md:py-14 border-t border-line bg-surface`}>
        <h3 className="text-2xl md:text-3xl font-medium tracking-tight max-w-2xl">{s.title}</h3>
        <div className="mt-8 grid lg:grid-cols-3 gap-8">
          {s.questions.map((q, qi) => (
            <fieldset key={q.q}>
              <legend className="text-lg font-medium mb-3">{q.q}</legend>
              <div className="flex flex-col gap-2">
                {q.options.map((o) => {
                  const on = answers[qi] === o.tier && answers[qi] !== null;
                  return (
                    <button
                      key={o.label}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setAnswers((a) => a.map((v, i) => (i === qi ? o.tier : v)))}
                      className={`text-left px-4 py-3 border text-base transition-colors ${
                        on
                          ? "bg-brand-neon text-black border-accent"
                          : "border-line-2 text-fg-2 hover:border-accent"
                      }`}
                    >
                      {o.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}
        </div>

        {rec && (
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border border-accent px-6 py-5" role="status">
            <p className={`text-base ${muted("dark")}`}>{s.result}</p>
            <p className="text-3xl font-semibold tracking-tight">{rec.name}</p>
            <p className="text-xl text-accent tabular-nums">
              {rec.price ?? rec.priceNote}
              {rec.price && <span className={`text-base ${muted("dark")}`}> {t.perMonth}</span>}
            </p>
            <button
              type="button"
              onClick={() => setAnswers(s.questions.map(() => null))}
              className="ml-auto text-base underline underline-offset-4 text-fg-2 hover:text-fg"
            >
              {s.retake}
            </button>
          </div>
        )}
      </div>
      <Cards lang={lang} highlightIndex={tier ?? undefined} />
    </>
  );
}

/* R4: comparison table */
function Table({ lang }: { lang: Lang }) {
  const t = useCopy(lang).plans;
  const contact = contactHref(lang);
  const cell = (v: string) =>
    v === "yes" ? (
      <Check className="w-5 h-5 text-accent mx-auto" aria-label="yes" />
    ) : v === "no" ? (
      <Minus className="w-5 h-5 text-fg-3 mx-auto" aria-label="no" />
    ) : (
      <span>{v}</span>
    );

  return (
    <div className="border-t border-line overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-base">
        <caption className="sr-only">{t.matrix.header}</caption>
        <thead>
          <tr>
            <th scope="col" className="sticky left-0 z-10 bg-bg w-[28%]" />
            {t.items.map((p) => (
              <th
                key={p.name}
                scope="col"
                className={`px-4 py-6 text-left align-top font-normal ${p.highlight ? "bg-brand-neon text-black" : ""}`}
              >
                <p className="text-2xl font-medium tracking-tight">{p.name}</p>
                <p className="mt-2 text-2xl font-bold tabular-nums">
                  {p.price ?? p.priceNote}
                  {p.price && <span className={`text-sm font-normal ${p.highlight ? "text-black/75" : muted("dark")}`}> {t.perMonth}</span>}
                </p>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {t.matrix.rows.map((r) => (
            <tr key={r.label} className="border-t border-line">
              <th scope="row" className="sticky left-0 z-10 bg-bg min-w-[170px] px-4 md:px-12 py-4 text-left font-normal text-fg-2">
                {r.label}
              </th>
              {r.v.map((v, i) => (
                <td
                  key={i}
                  className={`px-4 py-4 text-center ${t.items[i].highlight ? "bg-brand-neon/15" : ""} text-fg-2`}
                >
                  {cell(v)}
                </td>
              ))}
            </tr>
          ))}
          <tr className="border-t border-line">
            <th scope="row" className="sticky left-0 z-10 bg-bg" />
            {t.items.map((p) => (
              <td key={p.name} className="px-4 py-6 text-center">
                <a
                  href={contact}
                  className="inline-flex items-center justify-center gap-2 border border-line-2 text-fg font-medium px-5 py-2.5 hover:border-accent hover:text-accent transition-colors"
                >
                  {p.cta}
                </a>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
