"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import Link from "next/link";
import type { Lang } from "@/content/site";
import { copy, contactHref } from "@/content/site";
import { rememberLang } from "@/lib/lang";

const themeListeners = new Set<() => void>();
function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  return () => {
    themeListeners.delete(cb);
  };
}
const isDark = () => document.documentElement.classList.contains("dark");

function ThemeToggle({ lang }: { lang: Lang }) {
  const dark = useSyncExternalStore(subscribeTheme, isDark, () => false);
  const label = lang === "id" ? (dark ? "Ganti ke mode terang" : "Ganti ke mode gelap") : dark ? "Switch to light mode" : "Switch to dark mode";
  const toggle = () => {
    const next = !isDark();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      /* storage unavailable */
    }
    themeListeners.forEach((l) => l());
  };
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      className="flex h-10 w-10 shrink-0 items-center justify-center text-fg-2 transition-colors hover:text-accent"
    >
      {dark ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
    </button>
  );
}

export default function Navbar({ lang }: { lang: Lang }) {
  const t = copy[lang];
  const contact = contactHref(lang);
  const [active, setActive] = useState("");

  const links = [
    { name: t.nav.plans, href: "#plans", always: true },
    { name: t.nav.how, href: "#how", always: true },
    { name: t.nav.studio, href: "#services", always: false },
    { name: t.nav.contact, href: "#contact", always: false },
  ];

  // Highlight the section that is in the middle of the screen.
  useEffect(() => {
    const ids = ["plans", "how", "services", "contact"];
    const els = ids.map((id) => document.getElementById(id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    const onScroll = () => {
      if (window.scrollY < 200) setActive("");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id.replace("#", ""));
    if (element) {
      const top = element.getBoundingClientRect().top - document.body.getBoundingClientRect().top - 24;
      window.scrollTo({ top, behavior: "smooth" });
      window.history.pushState(null, "", id);
    }
  };

  const other = lang === "id" ? { href: "/en", label: "EN", name: "English" } : { href: "/", label: "ID", name: "Indonesia" };

  return (
    <nav aria-label="Main" className="fixed left-1/2 top-3 z-50 max-w-[calc(100vw-1rem)] -translate-x-1/2 md:top-4">
      <div className="flex items-stretch gap-1 border border-line-2 bg-bg/90 p-1 shadow-[0_10px_40px_rgba(var(--shadow-rgb),0.18)] backdrop-blur">
        <a
          href="#home"
          onClick={(e) => scrollToSection(e, "#home")}
          aria-label="adtract"
          className="flex h-10 w-10 shrink-0 items-center justify-center"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/adtract-logo-mark-brand.png" alt="" className="h-8 w-8" />
        </a>

        <div className="flex items-center gap-0.5 bg-surface-2 px-0.5">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              onClick={(e) => scrollToSection(e, l.href)}
              aria-current={active === l.href ? "true" : undefined}
              className={`${l.always ? "inline-flex" : "hidden md:inline-flex"} h-9 items-center px-3 text-sm font-medium whitespace-nowrap transition-colors md:px-4 ${
                active === l.href ? "bg-bg text-fg shadow-[0_1px_2px_rgba(var(--shadow-rgb),0.12)]" : "text-fg-3 hover:text-fg"
              }`}
            >
              {l.name}
            </a>
          ))}
        </div>

        <div className="flex items-center">
          <Link
            href={other.href}
            onClick={() => rememberLang(lang === "id" ? "en" : "id")}
            hrefLang={other.label.toLowerCase()}
            aria-label={other.name}
            title={other.name}
            className="flex h-10 w-9 items-center justify-center text-xs font-semibold text-fg-2 transition-colors hover:text-accent"
          >
            {other.label}
          </Link>
          <ThemeToggle lang={lang} />
        </div>

        <a
          href={contact}
          className="hidden h-10 items-center whitespace-nowrap bg-brand-neon px-5 text-sm font-medium text-black transition-colors hover:bg-brand-hover sm:inline-flex"
        >
          {t.hero.ctaSecondary}
        </a>
      </div>
    </nav>
  );
}
