import type { ReactNode } from "react";

export type Tone = "dark" | "light" | "neon";

const toneClass: Record<Tone, string> = {
  dark: "bg-bg text-fg border-transparent",
  light: "bg-[#ededed] text-[#050505] border-black/10",
  neon: "bg-brand-neon text-black border-black/10",
};

export function Shell({ id, tone, children }: { id?: string; tone: Tone; children: ReactNode }) {
  return (
    <section id={id} className={`w-full border-b ${toneClass[tone]}`}>
      {children}
    </section>
  );
}

/** Centered content column, like stripe.com: sections sit in a max-width container, only the hero and footer run edge to edge. */
export const pad = "mx-auto w-full max-w-[1360px] px-4 md:px-6";

export function Title({ children, tone = "dark" }: { children: ReactNode; tone?: Tone }) {
  return (
    <h2
      data-gsap="title"
      className={`text-4xl md:text-6xl font-medium tracking-tight leading-[1.05] ${
        tone === "dark" ? "text-fg" : "text-black"
      }`}
    >
      {children}
    </h2>
  );
}

/** Muted body colour that keeps at least 4.5:1 contrast on its background. */
export function muted(tone: Tone): string {
  return tone === "dark" ? "text-fg-2" : "text-black/70";
}
