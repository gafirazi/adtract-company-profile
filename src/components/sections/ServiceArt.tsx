"use client";

import type { CSSProperties, ReactNode } from "react";

/* Four small vector scenes, one per studio service. Everything is SVG so it stays sharp at any size and every part can move on its own.
   Reveal timings come from one timeline per scene (in seconds), so the whole scene resets together at the end of each loop. */

const delay = (s: number) => ({ "--d": `${s}s` }) as CSSProperties;

type Kind = "pop" | "scale" | "card" | "rise" | "draw" | "bar" | "growx";
const KINDS: Record<Kind, { from: string; to: string; dur: number; ease: string; style?: CSSProperties }> = {
  pop: { from: "opacity:0;transform:translateY(10px)", to: "opacity:1;transform:none", dur: 0.5, ease: "ease-out" },
  scale: { from: "opacity:0;transform:scale(.7)", to: "opacity:1;transform:none", dur: 0.45, ease: "cubic-bezier(.3,1.4,.5,1)" },
  card: { from: "opacity:0;transform:translate(60px,-8px) rotate(8deg)", to: "opacity:1;transform:none", dur: 0.7, ease: "cubic-bezier(.2,.9,.3,1)" },
  rise: { from: "opacity:0;transform:translateY(40px)", to: "opacity:1;transform:none", dur: 0.7, ease: "cubic-bezier(.2,.9,.3,1)" },
  draw: { from: "stroke-dashoffset:1", to: "stroke-dashoffset:0;opacity:1", dur: 0.8, ease: "ease-out", style: { strokeDasharray: 1 } },
  bar: { from: "opacity:1;transform:scaleY(0)", to: "opacity:1;transform:scaleY(1)", dur: 0.6, ease: "cubic-bezier(.3,1.3,.5,1)", style: { transformOrigin: "50% 100%" } },
  growx: { from: "opacity:1;transform:scaleX(0)", to: "opacity:1;transform:scaleX(1)", dur: 0.7, ease: "ease-out", style: { transformOrigin: "0 50%" } },
};

function makeTimeline(period: number) {
  const rules = new Map<string, string>();
  const at = (kind: Kind, start: number): CSSProperties => {
    const k = KINDS[kind];
    const s = (start / period) * 100;
    const e = s + (k.dur / period) * 100;
    const name = `s2k-${kind}-${String(Math.round(start * 100))}-${period}`;
    if (!rules.has(name)) {
      rules.set(
        name,
        `@keyframes ${name}{0%,${s.toFixed(2)}%{${k.from}}${e.toFixed(2)}%,92%{${k.to}}97%,100%{${k.to};opacity:0}}`,
      );
    }
    return {
      animation: `${name} ${period}s ${k.ease} infinite`,
      transformBox: "fill-box",
      transformOrigin: "center",
      ...k.style,
    };
  };
  return { at, css: () => Array.from(rules.values()).join("") };
}

function Scene({ children, css }: { children: ReactNode; css?: string }) {
  return (
    <div className="relative h-56 md:h-64 border-b border-line overflow-hidden bg-surface-2">
      <svg viewBox="0 0 400 240" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet" aria-hidden>
        {css ? <style>{css}</style> : null}
        {children}
      </svg>
    </div>
  );
}

const PAPER = "#ffffff";
const INK = "#15151f";
const MUTE = "#6b6b7a";

/* 1. Brand: a logo appears, the colours drop in, then it lands on a card and a coffee cup */
export function BrandScene() {
  const t = makeTimeline(10);
  const chips = ["fill-brand-2", "fill-brand-neon", "fill-brand-3", "fill-fg"];
  const body = (
    <>
      <defs>
        <filter id="b-sh" x="-20%" y="-20%" width="140%" height="160%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" floodColor="#000" floodOpacity="0.16" />
        </filter>
      </defs>

      <g transform="translate(26 28)">
        <g className="s2" style={t.at("scale", 0.4)} filter="url(#b-sh)">
          <rect width="112" height="112" className="fill-brand-neon" />
          <g fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round">
            <path pathLength="1" className="s2" style={t.at("draw", 1)} d="M30 56a26 26 0 0 1 52 0" />
            <path pathLength="1" className="s2" style={t.at("draw", 1.5)} d="M20 56h72" />
            <path pathLength="1" className="s2" style={t.at("draw", 1.9)} d="M32 67h48M42 78h28" />
          </g>
          <text x="56" y="100" textAnchor="middle" className="s2" style={t.at("pop", 2.5)} fontSize="15" fontWeight="600" fill="#000">
            senja
          </text>
        </g>
      </g>

      <g transform="translate(26 158)">
        {chips.map((c, i) => (
          <rect key={c} x={i * 29} width="25" height="25" className={`s2 ${c}`} style={t.at("pop", 1.8 + i * 0.2)} />
        ))}
        <text x="122" y="16" fontSize="8" className="s2 fill-fg-3" style={t.at("pop", 2.7)}>
          Warna brand
        </text>
      </g>
      <g className="s2" style={t.at("pop", 3)}>
        <text x="26" y="222" fontSize="34" fontWeight="500" className="fill-fg">Aa</text>
        <text x="78" y="208" fontSize="8" className="fill-fg-3">Huruf utama</text>
        <text x="78" y="221" fontSize="8" className="fill-fg">Aa Bb Cc 123</text>
      </g>

      {/* business card */}
      <g transform="translate(158 34) rotate(-6)">
        <g className="s2" style={t.at("card", 3.8)} filter="url(#b-sh)">
          <rect width="140" height="84" fill={PAPER} />
          <rect x="12" y="12" width="22" height="22" className="fill-brand-neon" />
          <path d="M17 26a6 6 0 0 1 12 0M15 26h16" stroke="#000" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          <text x="42" y="26" fontSize="11" fontWeight="600" fill={INK}>Kopi Senja</text>
          <text x="42" y="36" fontSize="6.5" fill={MUTE}>Kopi lokal, diseduh pelan</text>
          <path d="M12 50h116" stroke="#e5e5ea" />
          <text x="12" y="62" fontSize="8.5" fontWeight="600" fill={INK}>Rina Sari</text>
          <text x="12" y="71" fontSize="6.5" fill={MUTE}>Pemilik</text>
          <text x="128" y="62" textAnchor="end" fontSize="6.5" fill={MUTE}>+62 812 3456 7890</text>
          <text x="128" y="71" textAnchor="end" fontSize="6.5" fill={MUTE}>kopisenja.id</text>
        </g>
      </g>

      {/* coffee cup */}
      <g transform="translate(306 98)">
        <g className="s2" style={t.at("rise", 4.6)}>
          <ellipse cx="40" cy="136" rx="36" ry="6" fill="rgba(0,0,0,0.14)" />
          <g filter="url(#b-sh)">
            <path d="M6 12H74L66 128Q66 134 60 134H20Q14 134 14 128Z" fill={PAPER} stroke="#e1e1e6" />
            <path d="M60 12H74L66 128H58Z" fill="rgba(0,0,0,0.05)" />
            <path d="M8.6 50H71.4L68.35 94H11.65Z" className="fill-brand-neon" />
            <path d="M30 76a10 10 0 0 1 20 0M26 76h28" stroke="#000" strokeWidth="2.2" strokeLinecap="round" fill="none" />
            <text x="40" y="88" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="#000">senja</text>
            <rect x="2" y="2" width="76" height="10" rx="2" fill="#2b2b31" />
            <rect x="8" y="-4" width="64" height="7" rx="2" fill="#3b3b44" />
          </g>
          <g stroke="#9a9aa6" fill="none" strokeWidth="2" strokeLinecap="round">
            <path className="s2-steam" style={delay(5.6)} d="M28 -10q-5 -9 0 -18q5 -9 0 -18" />
            <path className="s2-steam" style={delay(6.2)} d="M42 -10q-5 -9 0 -18q5 -9 0 -18" />
            <path className="s2-steam" style={delay(6.8)} d="M56 -10q-5 -9 0 -18q5 -9 0 -18" />
          </g>
        </g>
      </g>
    </>
  );
  return <Scene css={t.css()}>{body}</Scene>;
}

/* 2. Motion: a video editor — the playhead runs, text and photos change under it */
export function MotionScene() {
  const bars = Array.from({ length: 46 }, (_, i) => ({ x: 16 + i * 8, h: 6 + ((i * 37) % 11) + (i % 3) * 2 }));
  const word = (txt: string, x: number, d0: number) => (
    <text key={txt + x} x={x} y="118" fontSize="15" fontWeight="600" fill="#fff" className="s2 s2-word" style={delay(d0)}>
      {txt}
    </text>
  );
  return (
    <Scene>
      <defs>
        <clipPath id="m-prev"><rect x="16" y="32" width="200" height="112" /></clipPath>
        <clipPath id="m-ca"><rect x="16" y="166" width="180" height="24" /></clipPath>
        <clipPath id="m-cb"><rect x="198" y="166" width="186" height="24" /></clipPath>
        <linearGradient id="m-g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity="0.7" />
        </linearGradient>
      </defs>
      <rect x="4" y="4" width="392" height="232" fill="#16171b" />
      <circle cx="16" cy="16" r="3" className="fill-brand-2" />
      <circle cx="28" cy="16" r="3" className="fill-brand-3" />
      <circle cx="40" cy="16" r="3" className="fill-brand-neon" />
      <text x="56" y="19" fontSize="8" fill="#8a8d98">reel-senja.mp4</text>
      <rect x="340" y="9" width="48" height="14" className="fill-brand-neon" />
      <text x="364" y="18.5" textAnchor="middle" fontSize="8" fontWeight="600" fill="#000">Ekspor</text>

      {/* preview */}
      <g clipPath="url(#m-prev)">
        <g className="s2e-a">
          <image href="/images/svc/lake.jpg" x="10" y="26" width="212" height="124" preserveAspectRatio="xMidYMid slice" className="s2e-kb" />
        </g>
        <g className="s2e-b">
          <image href="/images/svc/man.jpg" x="10" y="26" width="212" height="124" preserveAspectRatio="xMidYMid slice" className="s2e-kb" />
        </g>
        <rect x="16" y="70" width="200" height="74" fill="url(#m-g)" />
        {word("Pagi", 24, 0.3)}
        {word("di", 62, 0.6)}
        {word("danau.", 79, 0.9)}
        {word("Tenang,", 24, 4.3)}
        {word("tanpa", 80, 4.6)}
        {word("ribet.", 124, 4.9)}
        <g className="s2 s2-word" style={delay(1.3)}>
          <rect x="24" y="124" width="66" height="13" className="fill-brand-neon" />
          <text x="57" y="133" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#000">Pesan sekarang</text>
        </g>
        <g className="s2 s2-word" style={delay(5.3)}>
          <rect x="24" y="124" width="52" height="13" className="fill-brand-neon" />
          <text x="50" y="133" textAnchor="middle" fontSize="7.5" fontWeight="600" fill="#000">Lihat menu</text>
        </g>
        <g transform="translate(203 128)">
          <path className="s2e-like fill-brand-2" d="M0 5C-9 -2 -7 -9 0 -4C7 -9 9 -2 0 5Z" />
        </g>
      </g>
      <rect x="16" y="32" width="200" height="112" fill="none" stroke="#2c2e36" />

      {/* properties */}
      <rect x="228" y="32" width="156" height="112" fill="#1e2025" />
      <text x="240" y="47" fontSize="8" fill="#8a8d98">Properti</text>
      <text x="240" y="64" fontSize="7.5" fill="#c5c7d0">Transparansi</text>
      <rect x="240" y="70" width="132" height="3" fill="#3a3d46" />
      <rect x="240" y="70" width="60" height="3" className="s2e-f1 fill-brand-neon" />
      <circle cx="300" cy="71.5" r="5" fill="#fff" className="s2e-k1" />
      <text x="240" y="92" fontSize="7.5" fill="#c5c7d0">Skala</text>
      <rect x="240" y="98" width="132" height="3" fill="#3a3d46" />
      <rect x="240" y="98" width="60" height="3" className="s2e-f2 fill-brand-neon" />
      <circle cx="300" cy="99.5" r="5" fill="#fff" className="s2e-k2" />
      <text x="240" y="120" fontSize="7.5" fill="#c5c7d0">Warna teks</text>
      {["fill-brand-2", "fill-brand-neon", "fill-brand-3"].map((c, i) => (
        <rect key={c} x={240 + i * 22} y="126" width="16" height="12" className={c} stroke={i === 1 ? "#fff" : "none"} />
      ))}
      <rect x="306" y="126" width="16" height="12" fill="#fff" />

      {/* timeline */}
      <g stroke="#3a3d46">
        {Array.from({ length: 31 }, (_, i) => (
          <path key={i} d={`M${16 + i * 12.3} ${i % 5 === 0 ? 150 : 154}V158`} />
        ))}
      </g>
      <text x="16" y="149" fontSize="6.5" fill="#8a8d98">0:00</text>
      <text x="198" y="149" fontSize="6.5" fill="#8a8d98">0:04</text>
      <text x="366" y="149" fontSize="6.5" fill="#8a8d98">0:08</text>
      <g clipPath="url(#m-ca)"><image href="/images/svc/lake.jpg" x="16" y="154" width="180" height="48" preserveAspectRatio="xMidYMid slice" /></g>
      <g clipPath="url(#m-cb)"><image href="/images/svc/man.jpg" x="198" y="154" width="186" height="48" preserveAspectRatio="xMidYMid slice" /></g>
      <rect x="16" y="166" width="180" height="24" fill="none" stroke="#000" />
      <rect x="198" y="166" width="186" height="24" fill="none" stroke="#000" />
      <rect x="16" y="194" width="120" height="12" className="fill-brand-neon" />
      <text x="22" y="203" fontSize="7" fontWeight="600" fill="#000">Pagi di danau.</text>
      <rect x="198" y="194" width="130" height="12" className="fill-brand-3" />
      <text x="204" y="203" fontSize="7" fontWeight="600" fill="#000">Tenang, tanpa ribet.</text>
      {bars.map((b, i) => (
        <rect key={i} x={b.x} y={219 - b.h / 2} width="5" height={b.h} fill="#4a4e5a" className="s2 s2-wave" style={delay((i % 7) * 0.12)} />
      ))}
      <g className="s2e-play">
        <path d="M0 148V232" stroke="currentColor" strokeWidth="1.5" className="text-brand-2" />
        <path d="M-4 146h8l-4 6z" className="fill-brand-2" />
      </g>
    </Scene>
  );
}

/* 3. UI/UX: a design canvas — sketch, colour, then the finished screen, with two designers' cursors */
export function UxScene() {
  const t = makeTimeline(10);
  const wire = { fill: "none", stroke: "#8a8a99", strokeDasharray: "3 2", strokeWidth: 1 } as const;
  const rows = [30, 66, 102];
  const frame = (x: number, children: ReactNode) => (
    <g transform={`translate(${x} 46)`}>
      <rect width="84" height="148" fill={PAPER} stroke="#d9d9e0" />
      {children}
    </g>
  );
  const pointer = (cls: string, name: string, chip: string) => (
    <g className={cls}>
      <path d="M0 0V15L4.2 11.2L7.2 17.5L9.8 16.3L6.9 10.2H12.4Z" className={chip} stroke="#fff" strokeWidth="1" />
      <rect x="11" y="14" width={name.length * 5 + 10} height="13" className={chip} />
      <text x="16" y="23.5" fontSize="8" fontWeight="600" fill="#000">{name}</text>
    </g>
  );
  const body = (
    <>
      <defs>
        <pattern id="u-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="0.9" className="fill-fg-3" opacity="0.35" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="url(#u-dots)" />

      {[["Sketsa", 28, 0.3], ["Desain", 158, 2.6], ["Prototipe", 288, 5.8]].map(([l, x, s]) => (
        <text key={l as string} x={x as number} y="38" fontSize="8" className="s2 fill-fg-3" style={t.at("pop", s as number)}>
          {l}
        </text>
      ))}

      {/* 1 sketch */}
      <g className="s2" style={t.at("pop", 0.4)}>
        {frame(28, (
          <>
            <rect x="8" y="8" width="68" height="14" {...wire} />
            {rows.map((y) => (
              <g key={y}>
                <rect x="8" y={y} width="68" height="30" {...wire} />
                <rect x="12" y={y + 4} width="22" height="22" {...wire} />
                <path d={`M40 ${y + 10}h30M40 ${y + 18}h20`} stroke="#8a8a99" strokeWidth="1" />
              </g>
            ))}
          </>
        ))}
      </g>

      {/* arrow 1 */}
      <path pathLength="1" className="s2" style={t.at("draw", 2.2)} d="M118 120H148M142 114l6 6l-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" color="var(--c1)" />

      {/* 2 colour */}
      <g className="s2" style={t.at("pop", 2.6)}>
        {frame(158, (
          <>
            <rect x="8" y="8" width="68" height="14" {...wire} />
            {rows.map((y) => (
              <g key={y}>
                <rect x="8" y={y} width="68" height="30" {...wire} />
                <rect x="12" y={y + 4} width="22" height="22" {...wire} />
                <path d={`M40 ${y + 10}h30M40 ${y + 18}h20`} stroke="#8a8a99" strokeWidth="1" />
              </g>
            ))}
            <rect x="8" y="8" width="68" height="14" className="s2 fill-brand-neon" style={t.at("growx", 3.5)} />
            <text x="13" y="18" fontSize="7" fontWeight="600" fill="#000" className="s2" style={t.at("pop", 4)}>Jelajah</text>
            <rect x="12" y="34" width="22" height="22" className="s2 fill-brand-3" style={t.at("scale", 4.2)} />
            <path d="M40 40h30" stroke={INK} strokeWidth="2.5" className="s2" style={t.at("growx", 4.6)} />
          </>
        ))}
      </g>

      {/* selection */}
      <g className="s2u-sel" fill="none">
        <rect x="156" y="44" width="88" height="152" stroke="currentColor" strokeWidth="1.2" className="text-fg" />
        {[[156, 44], [244, 44], [156, 196], [244, 196]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x - 2.5} y={y - 2.5} width="5" height="5" fill="#fff" stroke="currentColor" className="text-fg" />
        ))}
        <rect x="170" y="202" width="60" height="12" className="fill-fg" stroke="none" />
        <text x="200" y="211" textAnchor="middle" fontSize="7" fill="#fff" stroke="none">84 × 148</text>
      </g>

      {/* arrow 2 */}
      <path pathLength="1" className="s2" style={t.at("draw", 5.2)} d="M248 120H278M272 114l6 6l-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" color="var(--c1)" />

      {/* 3 finished */}
      <g className="s2" style={t.at("scale", 5.8)}>
        {frame(288, (
          <>
            <rect x="8" y="8" width="68" height="14" className="fill-brand-neon" />
            <text x="13" y="18" fontSize="7" fontWeight="600" fill="#000">Jelajah</text>
            {[["lake.jpg", "Danau", "Rp25rb"], ["beans.jpg", "Kebun", "Rp15rb"], ["man.jpg", "Trekking", "Rp40rb"]].map(([img, name, price], i) => {
              const y = rows[i];
              return (
                <g key={name}>
                  <rect x="8" y={y} width="68" height="30" fill={PAPER} stroke="#e4e4ea" />
                  <image href={`/images/svc/${img}`} x="12" y={y + 4} width="22" height="22" preserveAspectRatio="xMidYMid slice" />
                  <text x="40" y={y + 13} fontSize="7" fontWeight="600" fill={INK}>{name}</text>
                  <text x="40" y={y + 22} fontSize="6" fill={MUTE}>{price}</text>
                </g>
              );
            })}
          </>
        ))}
      </g>

      {/* toolbar + prototype */}
      <g className="s2" style={t.at("pop", 7.6)}>
        <rect x="296" y="8" width="96" height="18" className="fill-fg" />
        <path d="M306 13l8 4l-8 4z" className="fill-brand-neon" />
        <text x="320" y="20" fontSize="8" fontWeight="600" fill="#fff" className="fill-bg">Prototipe</text>
      </g>
      <circle cx="334" cy="176" r="12" fill="none" stroke="currentColor" strokeWidth="1.5" className="s2u-click text-fg" />

      {pointer("s2u-cur1", "Dina", "fill-brand-2")}
      {pointer("s2u-cur2", "Rafi", "fill-brand-3")}
    </>
  );
  return <Scene css={t.css()}>{body}</Scene>;
}

/* 4. Web: a small custom app — numbers, chart and orders build up, then a new order comes in */
export function WebScene() {
  const t = makeTimeline(10);
  const heights = [22, 34, 28, 44, 38, 52, 60];
  const rows = [
    { y: 148, n: "Dina", a: "Rp85.000", s: "Diproses", c: "fill-brand-3", at: 3.2 },
    { y: 168, n: "Bagas", a: "Rp120.000", s: "Selesai", c: "fill-brand-neon", at: 3.6 },
    { y: 188, n: "Maya", a: "Rp64.000", s: "Selesai", c: "fill-brand-neon", at: 4 },
  ];
  const body = (
    <>
      <rect x="6" y="6" width="388" height="228" className="fill-bg stroke-line-2" />
      <path d="M6 30H394" className="stroke-line" />
      <circle cx="18" cy="18" r="3" className="fill-brand-2" />
      <circle cx="30" cy="18" r="3" className="fill-brand-3" />
      <circle cx="42" cy="18" r="3" className="fill-brand-neon" />
      <rect x="70" y="11" width="150" height="14" className="fill-surface-2" />
      <text x="80" y="21" fontSize="8" className="fill-fg-3">app.kopisenja.id</text>
      <circle cx="350" cy="18" r="3" className="s2-pulse fill-brand-neon" />
      <text x="357" y="21" fontSize="8" fontWeight="600" className="fill-fg">Live</text>

      {/* sidebar */}
      <rect x="6" y="30" width="58" height="204" className="fill-surface-2" />
      <rect x="14" y="38" width="16" height="16" className="fill-brand-neon" />
      <text x="36" y="49" fontSize="9" fontWeight="600" className="fill-fg">senja</text>
      {["Ringkasan", "Pesanan", "Menu", "Pelanggan", "Laporan"].map((l, i) => (
        <g key={l}>
          {i === 0 && <rect x="10" y="64" width="50" height="14" className="fill-brand-neon" opacity="0.25" />}
          <rect x="15" y={68 + i * 18} width="6" height="6" className={i === 0 ? "fill-fg" : "fill-fg-3"} />
          <text x="26" y={74 + i * 18} fontSize="7.5" fontWeight={i === 0 ? 600 : 400} className={i === 0 ? "fill-fg" : "fill-fg-3"}>{l}</text>
        </g>
      ))}

      {/* header */}
      <text x="76" y="46" fontSize="11" fontWeight="600" className="fill-fg">Ringkasan hari ini</text>
      <text x="76" y="56" fontSize="7" className="fill-fg-3">Kamis, 25 Desember</text>

      {/* KPI */}
      {[["Pesanan", "128", "+12%"], ["Pendapatan", "Rp12,4jt", "+8%"], ["Pelanggan baru", "18", "+3"]].map(([l, v, g], i) => (
        <g key={l} className="s2" style={t.at("pop", 0.5 + i * 0.3)}>
          <rect x={76 + i * 107} y="62" width="97" height="38" className="fill-bg stroke-line-2" />
          <text x={84 + i * 107} y="74" fontSize="7" className="fill-fg-3">{l}</text>
          <text x={84 + i * 107} y="91" fontSize="13" fontWeight="600" className="fill-fg">{v}</text>
          <rect x={150 + i * 107} y="80" width="20" height="10" className="fill-brand-3" opacity="0.5" />
          <text x={160 + i * 107} y="87.5" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#000">{g}</text>
        </g>
      ))}

      {/* chart */}
      <rect x="76" y="108" width="150" height="76" className="fill-bg stroke-line-2" />
      <text x="84" y="120" fontSize="7.5" fontWeight="600" className="fill-fg">Penjualan minggu ini</text>
      {heights.map((h, i) => (
        <g key={i}>
          <rect x={86 + i * 20} y={172 - h} width="13" height={h} className={`s2 ${i === 6 ? "fill-brand-2" : "fill-brand-neon"}`} style={t.at("bar", 1.6 + i * 0.12)} />
          <text x={92.5 + i * 20} y="181" textAnchor="middle" fontSize="5.5" className="fill-fg-3">{"SSRKJSM"[i]}</text>
        </g>
      ))}

      {/* top products */}
      <rect x="76" y="190" width="150" height="40" className="fill-bg stroke-line-2" />
      {[["Kopi susu", 118, 2.6], ["Roti bakar", 80, 2.9]].map(([l, w, s], i) => (
        <g key={l as string}>
          <text x="84" y={204 + i * 15} fontSize="7" className="fill-fg">{l}</text>
          <rect x="130" y={198 + i * 15} width="86" height="7" className="fill-surface-2" />
          <rect x="130" y={198 + i * 15} width={((w as number) / 118) * 86} height="7" className="s2 fill-brand-neon" style={t.at("growx", s as number)} />
        </g>
      ))}

      {/* orders */}
      <rect x="234" y="108" width="152" height="122" className="fill-bg stroke-line-2" />
      <text x="242" y="120" fontSize="7.5" fontWeight="600" className="fill-fg">Pesanan terbaru</text>
      <g className="s2" style={t.at("pop", 6.6)}>
        <rect x="235" y="126" width="150" height="20" className="fill-brand-3" opacity="0.18" />
        <circle cx="248" cy="136" r="5" className="fill-brand-2" />
        <text x="258" y="139" fontSize="7.5" className="fill-fg">Dina</text>
        <text x="324" y="139" textAnchor="end" fontSize="6.5" className="fill-fg-3">Rp250.000</text>
        <rect x="330" y="130" width="46" height="12" className="fill-brand-2" />
        <text x="353" y="138.5" textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#000">Baru</text>
      </g>
      <rect x="235" y="126" width="150" height="20" className="s2w-flash fill-brand-3" />
      {rows.map((r) => (
        <g key={r.n} className="s2" style={t.at("pop", r.at)}>
          <path d={`M242 ${r.y - 1}H378`} className="stroke-line" />
          <circle cx="248" cy={r.y + 10} r="5" className="fill-fg-3" opacity="0.5" />
          <text x="258" y={r.y + 13} fontSize="7.5" className="fill-fg">{r.n}</text>
          <text x="324" y={r.y + 13} textAnchor="end" fontSize="6.5" className="fill-fg-3">{r.a}</text>
          <rect x="330" y={r.y + 4} width="46" height="12" className={r.c} />
          <text x="353" y={r.y + 12.5} textAnchor="middle" fontSize="6.5" fontWeight="600" fill="#000">{r.s}</text>
        </g>
      ))}

      {/* toast */}
      <g className="s2w-toast">
        <rect x="238" y="36" width="148" height="34" className="fill-fg" />
        <rect x="246" y="44" width="18" height="18" className="fill-brand-neon" />
        <path d="M251 53l3 3l6 -7" stroke="#000" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <text x="272" y="51" fontSize="8.5" fontWeight="600" className="fill-bg">Pesanan baru</text>
        <text x="272" y="62" fontSize="7" className="fill-bg" opacity="0.7">Rp250.000 · Dina</text>
      </g>
    </>
  );
  return <Scene css={t.css()}>{body}</Scene>;
}
