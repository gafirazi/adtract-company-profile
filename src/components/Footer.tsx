"use client";

import { Wordmark } from "@/components/Logo";
import Link from "next/link";
import { copy, EMAIL, WHATSAPP, type Lang } from "@/content/site";
import { pad } from "@/components/sections/shared";
import { rememberLang } from "@/lib/lang";

export default function Footer({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const f = t.footerInfo;
  const nav = [
    { name: t.nav.plans, href: "#plans" },
    { name: t.nav.how, href: "#how" },
    { name: t.nav.studio, href: "#services" },
    { name: t.nav.contact, href: "#contact" },
  ];
  const col = "flex flex-col gap-3 text-base";
  const head = "mb-4 text-sm font-medium text-fg-3";
  const link = "text-fg-2 hover:text-accent transition-colors";

  return (
    <footer className="relative w-full overflow-hidden bg-bg text-fg border-t border-line">
      <div className={`${pad} pt-14 md:pt-20`}>
        <div data-gsap-group data-stagger="0.1" className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_0.7fr]">
          <div data-gsap-item className="max-w-sm">
            <Wordmark className="h-7 w-auto text-fg" />
            <p className="mt-3 text-base text-fg-2 leading-relaxed">{f.desc}</p>
            <p className="mt-6 inline-flex items-center gap-2 border border-line-2 px-3 py-1.5 text-sm text-fg-2">
              <span aria-hidden className="h-2 w-2 rounded-full bg-brand-3" />
              {f.status}
            </p>
          </div>

          <nav data-gsap-item aria-label={f.navTitle}>
            <p className={head}>{f.navTitle}</p>
            <ul className={col}>
              {nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className={link}>
                    {n.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div data-gsap-item>
            <p className={head}>{f.contactTitle}</p>
            <ul className={col}>
              <li>
                <a href={`mailto:${EMAIL}`} className={`${link} break-all`}>
                  {EMAIL}
                </a>
              </li>
              {WHATSAPP && (
                <li>
                  <a href={`https://wa.me/${WHATSAPP}`} className={link}>
                    WhatsApp
                  </a>
                </li>
              )}
            </ul>
          </div>

          <div data-gsap-item>
            <p className={head}>{f.langTitle}</p>
            <ul className={col}>
              <li>
                <Link href="/" onClick={() => rememberLang("id")} className={lang === "id" ? "text-fg font-medium" : link}>
                  Indonesia
                </Link>
              </li>
              <li>
                <Link href="/en" onClick={() => rememberLang("en")} className={lang === "en" ? "text-fg font-medium" : link}>
                  English
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <p data-gsap="fade" className="mt-14 md:mt-20 text-sm text-fg-3">{t.footer}</p>
      </div>

      {/* giant wordmark, cropped by the bottom edge and fading out */}
      <div
        aria-hidden
        className="select-none pointer-events-none mt-2 h-[17vw] max-h-[260px] overflow-hidden"
        style={{ maskImage: "linear-gradient(to bottom, #000 25%, transparent 98%)", WebkitMaskImage: "linear-gradient(to bottom, #000 25%, transparent 98%)" }}
      >
        <p data-gsap="rise" className="text-center font-bold tracking-tighter leading-[0.85] text-[24vw] max-md:text-[26vw] md:text-[min(24vw,360px)] text-fg whitespace-nowrap">
          adtract
        </p>
      </div>
    </footer>
  );
}
