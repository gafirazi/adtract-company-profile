"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

const projects = [
  {
    title: "ALPHA PLATFORM",
    service: "Web UX/UI",
    year: "2024",
    image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
  },
  {
    title: "NEXUS IDENTITY",
    service: "Brand Design",
    year: "2023",
    image: "https://images.unsplash.com/photo-1558655146-d09347e92766?q=80&w=2664&auto=format&fit=crop"
  },
  {
    title: "OMNI COMMERCE",
    service: "Development",
    year: "2024",
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2500&auto=format&fit=crop"
  },
  {
    title: "ECLIPSE APP",
    service: "Digital Product",
    year: "2023",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2500&auto=format&fit=crop"
  }
];

export default function SelectedWorks() {
  return (
    <section id="work" className="w-full bg-bg">
      <div className="mx-auto w-full max-w-[1360px] px-4 md:px-6 pb-16">

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 border-t border-line divide-y divide-x-0 md:divide-x md:divide-y-0 divide-line">
          {/* Row 1 */}
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col"
            >
              {/* Typography Block */}
              <div className="px-6 pt-6 pb-4">
                <h3 className="text-xl md:text-2xl font-medium tracking-tight uppercase text-fg/90 group-hover:text-fg transition-colors duration-300 mb-1">
                  {projects[i].title}
                </h3>
                <span className="text-accent font-mono text-xs tracking-widest uppercase">{projects[i].service}</span>
              </div>

              {/* Image Container */}
              <div className="px-6 pb-6">
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded bg-surface">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={projects[i].image}
                    alt={projects[i].title}
                    className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] saturate-50 group-hover:saturate-100"
                  />
                  <div className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-brand-neon text-black flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out shadow-[0_0_30px_rgba(168,255,54,0.4)]">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Row 2 — full-width divider */}
          <div className="col-span-1 md:col-span-2 border-t border-line" />

          {[2, 3].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col"
            >
              {/* Typography Block */}
              <div className="px-6 pt-6 pb-4">
                <h3 className="text-xl md:text-2xl font-medium tracking-tight uppercase text-fg/90 group-hover:text-fg transition-colors duration-300 mb-1">
                  {projects[i].title}
                </h3>
                <span className="text-accent font-mono text-xs tracking-widest uppercase">{projects[i].service}</span>
              </div>

              {/* Image Container */}
              <div className="px-6 pb-6">
                <div className="relative w-full aspect-[4/3] overflow-hidden rounded bg-surface">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={projects[i].image}
                    alt={projects[i].title}
                    className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] saturate-50 group-hover:saturate-100"
                  />
                  <div className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-brand-neon text-black flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out shadow-[0_0_30px_rgba(168,255,54,0.4)]">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
