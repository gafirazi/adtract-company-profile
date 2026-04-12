"use client";

import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";
import Marquee from "@/components/Marquee";
import SelectedWorks from "@/components/SelectedWorks";
import { ArrowRight, Star, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-brand-dark text-white selection:bg-brand-neon selection:text-black overflow-hidden font-sans">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-[100dvh] w-full flex flex-col border-b border-[#222] bg-[#050505]">

        {/* Top Content Area */}
        <div className="w-full flex-1 flex flex-col md:flex-row z-10 pt-[80px] border-b border-white/10 min-h-0 overflow-hidden">

          {/* Left Text Container */}
          <div className="w-full md:w-[45%] flex flex-col justify-center px-6 md:px-12 pb-8 md:pb-12">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col"
            >
              <h1 className="text-[11vw] md:text-[5.5vw] lg:text-[4.8vw] leading-[1.05] tracking-tight text-white font-medium">
                DESIGN STUDIO<span className="inline-block w-3 h-3 md:w-4 md:h-4 bg-brand-neon rounded-full ml-2 relative -top-4 md:-top-6"></span><br />
                FOR TIMELESS<br />
                STRATEGY.
              </h1>
            </motion.div>
          </div>

          {/* Right Side - Solid Green Panel */}
          <div className="w-full md:w-[55%] bg-brand-neon hidden md:flex items-center justify-center relative overflow-hidden h-full">
            
            {/* Subtle Accents */}
            <div className="absolute inset-0 opacity-[0.15] bg-[radial-gradient(circle_at_center,#000_2px,transparent_2px)] [background-size:28px_28px] mix-blend-multiply"></div>
            
            {/* Massive Brand Logo Accent */}
            <div className="absolute -right-[15vw] -bottom-[15vw] w-[50vw] h-[50vw] pointer-events-none select-none mix-blend-multiply opacity-20">
              <div className="w-full h-full grid grid-cols-2 gap-4 md:gap-8 animate-[spin_120s_linear_infinite]">
                <div className="bg-[#050505] rounded-tl-full rounded-tr-[5vw] rounded-bl-[5vw] rounded-br-[5vw]"></div>
                <div className="bg-[#050505] rounded-tr-full rounded-tl-[5vw] rounded-br-[5vw] rounded-bl-[5vw]"></div>
                <div className="bg-[#050505] rounded-bl-full rounded-tl-[5vw] rounded-br-[5vw] rounded-tr-[5vw]"></div>
                <div className="bg-[#050505] rounded-br-full rounded-tr-[5vw] rounded-bl-[5vw] rounded-tl-[5vw]"></div>
              </div>
            </div>

            {/* Asset Hidden as requested (kept in code) */}
            <div className="opacity-0 pointer-events-none absolute inset-0 flex items-center justify-center" style={{ perspective: '1200px' }}>
              <motion.div
                initial={{ opacity: 0, y: 80, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 2.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-[280px] h-[280px] flex items-center justify-center group"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="relative w-full h-full flex items-center justify-center transition-transform duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] custom-3d-tilt"
                  style={{ transformStyle: 'preserve-3d', transform: 'rotateX(55deg) rotateZ(-35deg)' }}>
                  {/* 1. Base Layer - Logo Design */}
                  <div className="absolute inset-0 bg-[#090909] border border-white/20 rounded-3xl p-3 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_30px_60px_rgba(0,0,0,0.9)] overflow-hidden">
                    <div className="w-full h-full relative rounded-2xl overflow-hidden border border-white/5 opacity-70 group-hover:opacity-100 transition-opacity">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/images/logo_asset.png" alt="Logo Design" className="object-cover object-center w-full h-full" />
                      <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-500"></div>
                    </div>
                    <div className="absolute bottom-5 left-5 z-10 bg-[#050505]/95 px-3 py-1.5 rounded-lg text-[9px] tracking-[0.2em] text-[#999] font-mono border border-white/10 uppercase backdrop-blur-md shadow-xl flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-brand-neon rounded-full"></div>
                      Logo
                    </div>
                  </div>

                  {/* 2. Mid Layer - Web Design */}
                  <div className="absolute inset-0 bg-[#111]/90 backdrop-blur-md border border-white/20 rounded-3xl p-3 transition-all duration-700 group-hover:duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] shadow-[0_20px_40px_rgba(0,0,0,0.7)] group-hover:-translate-x-6 group-hover:-translate-y-6"
                    style={{ transform: 'translateZ(60px)' }}>
                    <div className="w-full h-full relative rounded-2xl overflow-hidden border border-white/10 opacity-80 group-hover:opacity-100 transition-opacity bg-black">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/images/web_asset.png" alt="Web Design" className="object-cover object-top w-full h-full" />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-500"></div>
                    </div>
                    <div className="absolute bottom-5 right-5 z-10 bg-[#111]/95 px-3 py-1.5 rounded-lg text-[9px] tracking-[0.2em] text-[#aaa] font-mono uppercase border border-white/10 backdrop-blur-md shadow-xl flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                      Web Design
                    </div>
                  </div>

                  {/* 3. Top Layer - Brand Strategy */}
                  <div className="absolute inset-0 bg-[#161616] backdrop-blur-xl border border-brand-neon/50 shadow-[-20px_20px_50px_rgba(0,0,0,0.8)] rounded-3xl p-3 transition-all duration-700 group-hover:duration-1000 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-x-12 group-hover:-translate-y-12"
                    style={{ transform: 'translateZ(120px)' }}>

                    <div className="w-full h-full relative rounded-2xl overflow-hidden border border-brand-neon/20">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src="/images/brand_asset.png" alt="Brand Strategy" className="object-cover object-center w-full h-full" />
                    </div>

                    <div className="absolute -top-4 -right-4 z-10 bg-brand-neon px-4 py-2 rounded-lg text-[10px] tracking-[0.2em] text-black font-black uppercase shadow-[0_0_20px_rgba(168,255,54,0.4)] flex items-center gap-2">
                      <div className="w-2 h-2 bg-black rounded-full animate-pulse"></div>
                      Strategy
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Bottom Giant Text Box */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full flex-none min-h-[25vh] md:min-h-[30vh] relative z-0 flex items-center justify-center p-4"
        >
          <h2 className="text-[20vw] md:text-[14vw] leading-none font-sans font-bold tracking-tighter text-white whitespace-nowrap text-center">
            adtract
          </h2>
        </motion.div>
      </section>

      {/* Services Section */}
      <section id="services" className="w-full bg-[#050505] border-t border-white/10">
        <div className="w-full flex flex-col md:flex-row">

          {/* Left Column (30% Sticky Header) */}
          <div className="w-full md:w-[35%] lg:w-[30%] px-6 md:px-12 py-10 md:py-16 border-b md:border-b-0 md:border-r border-white/10 relative">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
              className="sticky top-24 md:top-32"
            >
              <div className="w-2 h-2 bg-brand-neon rounded-full mb-6 relative"></div>
              <h2 className="text-[11vw] md:text-5xl lg:text-[64px] font-medium leading-[1.05] tracking-tight text-white">
                OUR<br />
                <span className="text-[#555]">SERVICES.</span>
              </h2>
              <p className="mt-8 text-[#777] text-sm leading-relaxed max-w-[200px] hidden md:block">
                Strategy-led solutions transforming your core ideas into digital reality.
              </p>
            </motion.div>
          </div>

          {/* Right Column (70% Items List) */}
          <div className="w-full md:w-[65%] lg:w-[70%] flex flex-col">
            {[
              {
                title: "Brand Design",
                desc: "Strategy-led brand identities built with clarity and consistency. AI-supported research and exploration help us test directions faster while keeping creative decisions intentional.",
                tags: ["Identity Design", "Product Design", "Brand Assets", "Packaging"]
              },
              {
                title: "Graphic Design & Motion",
                desc: "Performance-driven visual content created using modern production pipelines. AI-assisted workflows support faster iteration, scalable output, and platform-native formats without losing visual quality.",
                tags: ["Visual Identity", "Digital Art Direction", "Marketing Assets", "Social Content"]
              },
              {
                title: "UI/UX",
                desc: "User-first digital experiences designed through research, structure, and iteration. AI-assisted analysis and prototyping help refine flows, validate ideas, and accelerate design cycles.",
                tags: ["User Research", "UI/UX Design", "Micro Interaction", "Prototyping"]
              },
              {
                title: "Web",
                desc: "High-performance websites and applications built for clarity and interaction. AI-enhanced development workflows support faster builds, smarter optimisation, and scalable digital systems.",
                tags: ["Front-end Development", "Creative Coding", "Performance Optimisation", "CMS Systems"]
              }
            ].map((srv, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 1.5, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-full px-6 md:px-12 py-8 md:py-10 border-b border-white/10 hover:bg-[#0a0a0a] transition-colors duration-500"
              >
                <h3 className="text-3xl md:text-[48px] font-medium tracking-tight text-white mb-2 md:mb-3 leading-none">
                  {srv.title}
                </h3>
                <p className="text-[#888] text-sm md:text-[15px] max-w-2xl mb-5 md:mb-6 leading-[1.3] md:leading-snug">
                  {srv.desc}
                </p>
                <div className="flex flex-wrap gap-x-6 md:gap-x-10 gap-y-1">
                  {srv.tags.map((tag, j) => (
                    <span key={j} className="text-[#ccc] text-xs md:text-sm uppercase tracking-widest font-mono">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </section>

      {/* Marquee Banner */}
      <div className="py-12 border-y border-white/10 bg-black">
        <Marquee text="Featured Works" inverted={false} />
      </div>

      {/* Featured Works Section */}
      <SelectedWorks />

      {/* Footer CTA */}
      <section id="contact" className="py-40 px-6 md:px-12 bg-brand-neon text-black flex flex-col items-center justify-center text-center">
        <h2 className="text-[12vw] md:text-[8vw] font-black leading-none tracking-tighter uppercase mb-8">
          Let's Work<br />Together.
        </h2>
        <p className="max-w-xl text-black/70 text-xl md:text-2xl font-medium mb-12">
          Ready to elevate your brand? Reach out and let's create something extraordinary.
        </p>
        <a href="mailto:adtract.indonesia@gmail.com" className="text-2xl md:text-4xl font-bold border-b-4 border-black pb-2 hover:text-white hover:border-white transition-colors duration-300">
          adtract.indonesia@gmail.com
        </a>
      </section>

      {/* Bottom Footer */}
      <footer className="py-8 px-6 md:px-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-brand-muted text-sm font-medium">
        <p>© 2026 Adtract Agency. All rights reserved.</p>
        <div className="flex gap-8">
          <Link href="#" className="hover:text-brand-neon transition-colors">Instagram</Link>
          <Link href="#" className="hover:text-brand-neon transition-colors">Twitter</Link>
          <Link href="#" className="hover:text-brand-neon transition-colors">LinkedIn</Link>
        </div>
      </footer>
    </main>
  );
}
