"use client";
import { motion } from "framer-motion";

export default function Marquee({ text, inverted = false }: { text: string; inverted?: boolean }) {
  const items = Array.from({ length: 6 }).fill(text);
  
  return (
    <div className={`relative flex overflow-x-hidden ${inverted ? 'bg-brand-neon text-black' : 'bg-black text-brand-neon'}`}>
      <div className="animate-marquee whitespace-nowrap py-12 flex items-center">
        {items.map((item, index) => (
          <span key={index} className="flex items-center text-7xl md:text-9xl font-extrabold uppercase tracking-tighter mix-blend-difference opacity-50 px-8">
            {item as string}
            <span className="mx-8 font-light">*</span>
          </span>
        ))}
      </div>
      <div className="animate-marquee whitespace-nowrap py-12 flex items-center absolute top-0">
        {items.map((item, index) => (
          <span key={index} className="flex items-center text-7xl md:text-9xl font-extrabold uppercase tracking-tighter mix-blend-difference opacity-50 px-8">
            {item as string}
            <span className="mx-8 font-light">*</span>
          </span>
        ))}
      </div>
    </div>
  );
}
