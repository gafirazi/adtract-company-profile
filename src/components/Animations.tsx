"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* Scroll animations for the whole landing page, driven by data attributes so the sections stay plain markup:
   data-gsap="title"  headline: lines rise out of a mask
   data-gsap="fade"   a block drifts up and fades in (data-delay in seconds)
   data-gsap="pop"    something small spins and scales in
   data-gsap="count"  a number counts up to the text it already contains
   data-gsap="rise"   a big word rises from a clipped floor
   data-gsap-group    its [data-gsap-item] children come in one after another (data-from: up | left | right | scale, data-stagger)
   Content is hidden by CSS only while this runs (html.gsap-ready), so without JS or with reduced motion everything is just visible. */

const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 48 },
  left: { x: -40 },
  right: { x: 80 },
  scale: { scale: 0.94, y: 24 },
};

function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const m = text.match(/\d[\d.,]*\d|\d/);
  if (!m) return null;
  const digits = m[0];
  const sep = digits.includes(".") && !digits.includes(",") ? "." : digits.includes(",") ? "," : "";
  const target = Number(digits.replace(/[.,]/g, ""));
  if (!Number.isFinite(target)) return null;
  const fmt = (n: number) => {
    const s = String(Math.round(n));
    return sep ? s.replace(/\B(?=(\d{3})+(?!\d))/g, sep) : s;
  };
  const before = text.slice(0, m.index);
  const after = text.slice((m.index ?? 0) + digits.length);
  const o = { v: 0 };
  return { o, target, render: () => (el.textContent = before + fmt(o.v) + after), final: text };
}

export default function Animations() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.documentElement.classList.remove("gsap-ready");
      return;
    }
    (window as unknown as { __gsapOk?: boolean }).__gsapOk = true;

    let ctx: gsap.Context | undefined;
    let cancelled = false;

    const start = () => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        const trig = (el: Element, at = "top 88%") => ({ trigger: el, start: at, once: true });
        const delayOf = (el: HTMLElement) => Number(el.dataset.delay ?? 0);

        document.querySelectorAll<HTMLElement>('[data-gsap="title"]').forEach((el) => {
          gsap.set(el, { opacity: 1 });
          SplitText.create(el, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) => {
              // The line masks clip at the line box, which cuts descenders (y, g, p) at tight leading.
              // Give each mask room underneath and pull the layout back with a negative margin.
              self.masks.forEach((m) => Object.assign((m as HTMLElement).style, { paddingBottom: "0.2em", marginBottom: "-0.2em" }));
              return gsap.from(self.lines, {
                yPercent: 125,
                duration: 0.9,
                ease: "power4.out",
                stagger: 0.1,
                delay: delayOf(el),
                scrollTrigger: trig(el),
              });
            },
          });
        });

        document.querySelectorAll<HTMLElement>('[data-gsap="fade"]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 24 },
            { opacity: 1, y: 0, duration: 0.8, ease: "power3.out", delay: delayOf(el), scrollTrigger: trig(el, "top 92%") },
          );
        });

        document.querySelectorAll<HTMLElement>('[data-gsap="pop"]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, scale: 0.3, rotate: -90 },
            { opacity: 1, scale: 1, rotate: 0, duration: 1, ease: "back.out(1.6)", delay: delayOf(el), scrollTrigger: trig(el, "top 95%") },
          );
        });

        document.querySelectorAll<HTMLElement>('[data-gsap="rise"]').forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 1, yPercent: 105 },
            { yPercent: 0, duration: 1.4, ease: "power4.out", scrollTrigger: trig(el.parentElement ?? el, "top 98%") },
          );
        });

        document.querySelectorAll<HTMLElement>('[data-gsap="count"]').forEach((el) => {
          const c = countUp(el);
          gsap.set(el, { opacity: 1 });
          if (!c) return;
          c.render();
          gsap.to(c.o, {
            v: c.target,
            duration: 1.8,
            ease: "power2.out",
            onUpdate: c.render,
            onComplete: () => (el.textContent = c.final),
            scrollTrigger: trig(el, "top 90%"),
          });
        });

        document.querySelectorAll<HTMLElement>("[data-gsap-group]").forEach((group) => {
          const items = Array.from(group.querySelectorAll<HTMLElement>("[data-gsap-item]")).filter(
            (i) => i.closest("[data-gsap-group]") === group,
          );
          if (!items.length) return;
          const stagger = Number(group.dataset.stagger ?? 0.1);
          const dflt = group.dataset.from ?? "up";
          const delay = delayOf(group);
          const tl = gsap.timeline({ scrollTrigger: trig(group, "top 88%") });
          items.forEach((item, i) => {
            tl.fromTo(
              item,
              { opacity: 0, ...(FROM[item.dataset.from ?? dflt] ?? FROM.up) },
              { opacity: 1, x: 0, y: 0, scale: 1, duration: 0.8, ease: "power3.out", clearProps: "transform" },
              delay + i * stagger,
            );
          });
        });
      });
      ScrollTrigger.refresh();
    };

    document.fonts.ready.then(start);
    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return null;
}
