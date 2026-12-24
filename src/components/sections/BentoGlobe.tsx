"use client";

import createGlobe from "cobe";
import { useEffect, useRef } from "react";

// Spinning globe (cobe), based on the one in the pdsim login page, in Adtract green.
// Jakarta sends the page out to cities around the world.
const HOME: [number, number] = [-6.2, 106.8];
const CITIES: [number, number][] = [
  [1.35, 103.8], // Singapore
  [35.7, 139.7], // Tokyo
  [-33.9, 151.2], // Sydney
  [25.2, 55.3], // Dubai
  [51.5, -0.12], // London
  [40.7, -74.0], // New York
];

type RGB = [number, number, number];
const isDark = () => document.documentElement.classList.contains("dark");
// the brand colour comes from CSS (--brand-rgb), so the globe follows the palette and the theme
const brand = (): RGB => {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--brand-rgb").split(",").map((n) => Number(n) / 255);
  return v.length === 3 && v.every((n) => !Number.isNaN(n)) ? (v as RGB) : [1, 0.48, 0.1];
};
const orange = (): RGB => {
  const v = getComputedStyle(document.documentElement).getPropertyValue("--c2-rgb").split(",").map((n) => Number(n) / 255);
  return v.length === 3 && v.every((n) => !Number.isNaN(n)) ? (v as RGB) : [1, 0.24, 0.53];
};
const theme = () => {
  const b = brand();
  return isDark()
    ? { dark: 1, diffuse: 1.3, mapBrightness: 4, baseColor: [0.16, 0.16, 0.16] as RGB, glowColor: [0.1, 0.1, 0.1] as RGB, markerColor: [0.9, 0.9, 0.9] as RGB, arcColor: b, home: orange() }
    : { dark: 0, diffuse: 1.2, mapBrightness: 1.1, baseColor: [0.97, 0.97, 0.99] as RGB, glowColor: [0.9, 0.9, 0.95] as RGB, markerColor: [0.15, 0.15, 0.2] as RGB, arcColor: b, home: orange() };
};
const markersFor = (home: RGB) => [{ location: HOME, size: 0.09, color: home }, ...CITIES.map((location) => ({ location, size: 0.05 }))];

export default function BentoGlobe({ className = "" }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let phi = 3.6;
    let visible = true;
    let raf = 0;
    let alive = true; // React StrictMode mounts twice in dev; never touch a destroyed globe
    let width = el.offsetWidth;

    const th = theme();
    const globe = createGlobe(el, {
      width: width * 2,
      height: width * 2,
      devicePixelRatio: 2,
      phi,
      theta: 0.25,
      mapSamples: 16000,
      ...th,
      markers: markersFor(th.home),
      arcs: CITIES.map((to) => ({ from: HOME, to })),
      arcWidth: 0.6,
      arcHeight: 0.25,
    });

    // follow the light/dark toggle without recreating the globe
    const mo = new MutationObserver(() => {
      if (!alive) return;
      const n = theme();
      globe.update({ ...n, markers: markersFor(n.home) });
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-brand"] });

    const onResize = () => {
      width = el.offsetWidth;
      globe.update({ width: width * 2, height: width * 2 });
    };
    window.addEventListener("resize", onResize);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
    });
    io.observe(el);

    const tick = () => {
      if (!alive) return;
      if (visible && !reduce) {
        phi += 0.004;
        globe.update({ phi, width: width * 2, height: width * 2 });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    el.style.opacity = "1";

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("resize", onResize);
      globe.destroy();
    };
  }, []);

  return <canvas ref={canvas} aria-hidden className={`aspect-square opacity-0 transition-opacity duration-700 ${className}`} />;
}
