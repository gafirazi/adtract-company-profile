"use client";

import { useId, useState } from "react";
import dynamic from "next/dynamic";
import { Check, ChevronDown, X } from "lucide-react";
import { copy, type Lang } from "@/content/site";
import { Shell, Title, pad, muted } from "./shared";

/* ---------- Included in every plan ---------- */

export type IncludedVariant = "B1" | "B2";

export function Included({ lang, variant }: { lang: Lang; variant: IncludedVariant }) {
  const t = copy[lang].included;

  if (variant === "B2") {
    return (
      <Shell tone="dark">
        <div className={`${pad} py-14 md:py-20`}>
          <Title>{t.title}</Title>
          <p data-gsap="fade" data-delay="0.1" className={`mt-4 text-lg max-w-xl ${muted("dark")}`}>{t.sub}</p>
          <ul className="mt-10 grid sm:grid-cols-2 gap-x-12">
            {t.items.map((it) => (
              <li key={it.title} className="flex gap-4 py-5 border-t border-line">
                <Check className="w-5 h-5 mt-1 shrink-0 text-accent" aria-hidden />
                <div>
                  <p className="text-lg font-medium">{it.title}</p>
                  <p className={`text-base ${muted("dark")}`}>{it.desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Shell>
    );
  }

  return (
    <Shell tone="dark">
      <div className={`${pad} py-14 md:py-20`}>
        <Title>{t.title}</Title>
        <p data-gsap="fade" data-delay="0.1" className={`mt-4 text-lg max-w-xl ${muted("dark")}`}>{t.sub}</p>
        <Bento lang={lang} />
      </div>
    </Shell>
  );
}

/* ---------- Bento: plain-language tiles, each with a small scene a non-technical person can read ---------- */

const BentoGlobe = dynamic(() => import("./BentoGlobe"), { ssr: false });

type Tone = "green" | "soft" | "dark";

const tileTone: Record<Tone, string> = {
  green: "text-fg bg-surface border border-line glow-bottom [--glow-h:100%]",
  soft: "text-fg bg-surface-2 border border-line",
  dark: "text-fg bg-surface border border-line",
};

/** A sentence, not a label: the first part is bright, the rest is muted. */
function Tile({ cls, tone, lead, rest, children }: { cls: string; tone: Tone; lead: string; rest: string; children: React.ReactNode }) {
  const glow = tone === "green";
  const text = (
    <p className={`relative text-lg md:text-xl leading-snug tracking-tight max-w-lg ${glow ? "mb-6" : "mt-6"}`}>
      <span className="font-medium">{lead}</span> <span className="text-fg-3">{rest}</span>
    </p>
  );
  return (
    <li data-gsap-item className={`relative overflow-hidden p-5 md:p-6 flex flex-col ${glow ? "" : "justify-between"} ${tileTone[tone]} ${cls}`}>
      {glow && text}
      <div className={`relative ${glow ? "mt-auto" : ""}`} aria-hidden>
        {children}
      </div>
      {!glow && text}
    </li>
  );
}

function Row({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`flex items-center gap-3 bg-fg/[0.06] px-4 py-3 text-base ${className}`}>{children}</div>;
}

function Done({ delay = 0 }: { delay?: number }) {
  return (
    <span className="relative ml-auto h-6 w-6 shrink-0 border border-line-2">
      <span className="bento-tick absolute -inset-px flex items-center justify-center bg-brand-neon text-black" style={{ animationDelay: `${delay}s` }}>
        <Check className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    </span>
  );
}

function Bento({ lang }: { lang: Lang }) {
  const id = lang === "id";
  const domain = id ? "rotirumah.com" : "freshloaf.com";
  const T = id
    ? {
        domain: ["Alamat web atas namamu sendiri.", "Domain .com, .net, atau .web.id sudah termasuk."],
        host: ["Situsmu cepat dibuka dari mana saja,", "lewat jaringan global Cloudflare."],
        sec: ["Situsmu aman tanpa kamu urus,", "dari koneksi terenkripsi sampai pembaruan keamanan."],
        up: ["Kami yang memantau situsmu,", "jadi kalau ada masalah kami yang tahu duluan."],
        ver: ["Salah ubah? Tinggal kembali", "ke versi sebelumnya."],
        mail: ["Email dengan alamat bisnismu,", "diteruskan ke inbox yang sudah kamu pakai."],
        headline: "Roti segar tiap pagi.",
        order: "Pesan sekarang",
        checks: ["Alamat aman (https)", "Spam dan serangan diblokir", "Pembaruan terpasang sendiri"],
        online: "Situsmu sedang online",
        days: ["S", "S", "R", "K", "J", "S", "M"],
        hist: [["Hari ini, 14.20", "Ganti harga"], ["Kemarin, 09.05", "Ganti foto menu"], ["Minggu lalu", "Versi awal"]],
        restore: "Kembalikan",
        toast: "Kembali ke versi kemarin",
        inbox: [["Siti", "Pesan 20 roti untuk Sabtu"], ["Budi", "Tanya harga katering"], ["Rina", "Jam buka hari Minggu?"]],
      }
    : {
        domain: ["A web address in your own name.", "A .com or .net domain is included."],
        host: ["Your site opens fast from anywhere,", "through Cloudflare's global network."],
        sec: ["Your site stays safe without you lifting a finger,", "from the secure connection to security updates."],
        up: ["We keep watch over your site,", "so if something breaks we know first."],
        ver: ["Made a mistake? Just go back", "to the previous version."],
        mail: ["Email at your business address,", "forwarded to the inbox you already use."],
        headline: "Fresh bread every morning.",
        order: "Order now",
        checks: ["Secure address (https)", "Spam and attacks blocked", "Updates install themselves"],
        online: "Your site is online",
        days: ["M", "T", "W", "T", "F", "S", "S"],
        hist: [["Today, 2:20 pm", "Changed prices"], ["Yesterday, 9:05 am", "New menu photo"], ["Last week", "First version"]],
        restore: "Restore",
        toast: "Back to yesterday's version",
        inbox: [["Sarah", "Order for 20 loaves on Saturday"], ["Ben", "Catering prices?"], ["Mia", "Sunday opening hours?"]],
      };

  return (
    <ul data-gsap-group data-from="scale" data-stagger="0.09" className="mt-10 grid grid-cols-1 md:grid-cols-6 md:auto-rows-[minmax(180px,auto)] gap-3">
      {/* Domain */}
      <Tile cls="md:col-span-3 md:row-span-2 min-h-[340px]" tone="green" lead={T.domain[0]} rest={T.domain[1]}>
        <div className="bento-float mx-auto w-full max-w-sm bg-white p-3 text-black shadow-[0_24px_60px_rgba(0,0,0,0.16)]">
          <div className="flex items-center gap-1.5 px-1 pb-2.5">
            <span className="h-2.5 w-2.5 bg-black/15" />
            <span className="h-2.5 w-2.5 bg-black/15" />
            <span className="h-2.5 w-2.5 bg-black/15" />
            <span className="ml-3 flex-1 bg-black/[0.06] px-3 py-1 text-sm">
              <span className="bento-type" style={{ ["--ch" as string]: domain.length }}>{domain}</span>
            </span>
          </div>
          <div className="grid grid-cols-[1.1fr_1fr] gap-3 bg-[#f4f4f7] p-4">
            <div className="flex flex-col justify-center">
              <p className="text-xl font-semibold leading-tight tracking-tight">{T.headline}</p>
              <span className="mt-3 inline-block w-fit bg-black px-3 py-1.5 text-sm text-white">{T.order}</span>
            </div>
            <div className="h-24 bg-[linear-gradient(140deg,#f2b36b,#d9783a)]" />
          </div>
        </div>
      </Tile>

      {/* Hosting */}
      <Tile cls="md:col-span-3 md:row-span-2 min-h-[340px]" tone="soft" lead={T.host[0]} rest={T.host[1]}>
        <div className="mx-auto w-[min(100%,280px)]">
          <BentoGlobe className="w-full" />
        </div>
      </Tile>

      {/* Security */}
      <Tile cls="md:col-span-2" tone="dark" lead={T.sec[0]} rest={T.sec[1]}>
        <div className="flex flex-col gap-2">
          {T.checks.map((c, i) => (
            <Row key={c}>
              <span>{c}</span>
              <Done delay={i * 0.9} />
            </Row>
          ))}
        </div>
      </Tile>

      {/* Uptime */}
      <Tile cls="md:col-span-2" tone="dark" lead={T.up[0]} rest={T.up[1]}>
        <Row className="!bg-transparent border border-line">
          <span className="bento-live h-2.5 w-2.5 bg-brand-2" />
          <span>{T.online}</span>
        </Row>
        <div className="mt-3 flex justify-between px-1">
          {T.days.map((d, i) => (
            <span key={i} className="flex flex-col items-center gap-1.5 text-sm text-fg-3">
              {d}
              <span className="relative h-6 w-6 border border-line-2">
                <span className="bento-tick absolute -inset-px flex items-center justify-center bg-brand-2 text-black" style={{ animationDelay: `${i * 0.35}s` }}>
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              </span>
            </span>
          ))}
        </div>
      </Tile>

      {/* Version history */}
      <Tile cls="md:col-span-2" tone="soft" lead={T.ver[0]} rest={T.ver[1]}>
        <div className="relative flex flex-col gap-1.5">
          <Row className="bento-row-now !py-2">
            <span className="flex flex-col leading-tight">{T.hist[0][0]}<span className="text-sm text-fg-3">{T.hist[0][1]}</span></span>
          </Row>
          <Row className="bento-row-prev !py-2">
            <span className="flex flex-col leading-tight">{T.hist[1][0]}<span className="text-sm text-fg-3">{T.hist[1][1]}</span></span>
            <span className="bento-press ml-auto bg-brand-3 px-3 py-1 text-sm font-medium text-black">{T.restore}</span>
          </Row>
          <span className="bento-toast absolute -bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap bg-white px-4 py-2 text-sm font-medium text-black shadow-[0_8px_24px_rgba(0,0,0,0.4)]">
            <Check className="h-4 w-4 text-accent" strokeWidth={3} />
            {T.toast}
          </span>
        </div>
      </Tile>

      {/* Email */}
      <Tile cls="md:col-span-6" tone="dark" lead={T.mail[0]} rest={T.mail[1]}>
        <div className="grid gap-1.5 md:grid-cols-3">
          {T.inbox.map(([name, subject], i) => (
            <Row key={name} className={`!py-2 ${i === 0 ? "bento-newrow !bg-brand-3/25" : ""}`}>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center bg-fg/15 text-sm font-medium">{name[0]}</span>
              <span className="flex min-w-0 flex-col leading-tight">
                <span>{name}</span>
                <span className="truncate text-sm text-fg-3">{subject}</span>
              </span>
            </Row>
          ))}
        </div>
      </Tile>
    </ul>
  );
}

/* ---------- Not included ---------- */

export function NotIncluded({ lang }: { lang: Lang }) {
  const t = copy[lang].notIncluded;
  return (
    <Shell tone="light">
      <div className={`${pad} py-16 md:py-24 grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16`}>
        <div>
          <Title tone="light">{t.title}</Title>
          <p className={`mt-4 text-lg max-w-sm ${muted("light")}`}>{t.sub}</p>
          <p className="mt-8 text-xl font-medium max-w-sm">{t.foot}</p>
        </div>
        <ul>
          {t.items.map((it, i) => (
            <li key={it.title} className={`flex gap-4 py-5 ${i === 0 ? "" : "border-t border-black/15"}`}>
              <X className="w-5 h-5 mt-1 shrink-0 text-black/60" aria-hidden />
              <div>
                <p className="text-lg md:text-xl font-medium">{it.title}</p>
                <p className="text-base text-black/70">{it.note}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}

/* ---------- FAQ ---------- */

export type FaqVariant = "F1" | "F2";

/** One question. It opens and closes by animating its height (grid rows 0fr to 1fr), so the answer slides instead of jumping. */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const uid = useId();
  return (
    <div className="border-b border-line-2">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${uid}-panel`}
          id={`${uid}-btn`}
          onClick={() => setOpen((o) => !o)}
          className="group flex w-full items-center justify-between gap-4 py-5 text-left cursor-pointer"
        >
          <span className={`text-lg md:text-xl font-medium transition-colors duration-300 ${open ? "text-accent" : "group-hover:text-accent"}`}>{q}</span>
          <ChevronDown
            className={`w-5 h-5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${open ? "rotate-180 text-accent" : ""}`}
            aria-hidden
          />
        </button>
      </h3>
      <div
        id={`${uid}-panel`}
        role="region"
        aria-labelledby={`${uid}-btn`}
        className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none ${
          open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className={`pb-6 text-base md:text-lg max-w-2xl ${muted("dark")}`}>{a}</p>
        </div>
      </div>
    </div>
  );
}

export function Faq({ lang, variant }: { lang: Lang; variant: FaqVariant }) {
  const t = copy[lang].faq;
  const cats = Array.from(new Set(t.items.map((i) => i.cat)));
  const [cat, setCat] = useState<string>("all");
  const items = variant === "F1" && cat !== "all" ? t.items.filter((i) => i.cat === cat) : t.items;

  const tab = (on: boolean) =>
    `px-4 py-2 text-base font-medium border transition-colors ${
      on ? "bg-brand-neon text-black border-accent" : "border-line-2 text-fg-2 hover:border-accent"
    }`;

  return (
    <Shell tone="dark">
      <div className={`${pad} py-16 md:py-24 grid md:grid-cols-[0.8fr_1.2fr] gap-10 md:gap-16`}>
        <div>
          <Title>{t.title}</Title>
          {variant === "F1" && (
            <div data-gsap="fade" data-delay="0.15" className="mt-8 flex flex-wrap gap-2" role="group">
              <button type="button" aria-pressed={cat === "all"} onClick={() => setCat("all")} className={tab(cat === "all")}>
                {t.all}
              </button>
              {cats.map((c) => (
                <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={tab(cat === c)}>
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {variant === "F1" ? (
          <div data-gsap="fade" data-delay="0.1" className="border-t border-line-2">
            {items.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        ) : (
          <div>
            {items.map((f, i) => (
              <div key={f.q} className={`py-6 ${i === 0 ? "" : "border-t border-line-2"}`}>
                <h3 className="text-xl md:text-2xl font-medium tracking-tight">{f.q}</h3>
                <p className={`mt-2 text-base md:text-lg max-w-2xl ${muted("dark")}`}>{f.a}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </Shell>
  );
}
