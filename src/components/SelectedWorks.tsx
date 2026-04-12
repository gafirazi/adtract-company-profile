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
    image: "https://images.unsplash.com/photo-1614036634955-ae5e90f619b5?q=80&w=2664&auto=format&fit=crop"
  }
];

export default function SelectedWorks() {
  return (
    <section id="work" className="w-full bg-[#050505] py-32 px-6 md:px-12 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 md:mb-32">
          <h2 className="text-[12vw] md:text-7xl lg:text-[100px] font-medium leading-[0.9] tracking-tight uppercase">
            SELECTED<br/>
            <span className="text-[#444]">WORKS.</span>
          </h2>
          <p className="mt-8 md:mt-0 max-w-sm text-[#888] text-sm md:text-base leading-relaxed hidden md:block">
            A curated selection of our most impactful digital experiences and brand narratives.
          </p>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-x-24 lg:gap-x-40">
          {projects.map((project, i) => {
            // Apply the massive offset to the right column (even indexes in standard mapping, but here index is 0,1,2,3. So index 1 and 3 are right column)
            const isRightColumn = i % 2 !== 0;
            
            return (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
                className={`group flex flex-col w-full ${isRightColumn ? 'md:mt-32 lg:mt-64' : 'md:mb-32 lg:mb-64'}`}
              >
                {/* Image Container with Hover Zoom */}
                <div className="relative w-full aspect-[4/3] xl:aspect-video object-cover rounded overflow-hidden bg-[#111] mb-8">
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center grayscale group-hover:grayscale-0 scale-105 group-hover:scale-100 transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] saturate-50 group-hover:saturate-100"
                  />
                  
                  {/* Floating Action Button */}
                  <div className="absolute top-6 right-6 z-20 w-12 h-12 rounded-full bg-brand-neon text-black flex items-center justify-center opacity-0 -translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 ease-out shadow-[0_0_30px_rgba(168,255,54,0.4)]">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>

                {/* Typography Block */}
                <div className="flex flex-col border-b border-white/10 pb-6 w-full">
                  <div className="flex justify-between items-center mb-3">
                    <span className="text-brand-neon font-mono text-xs tracking-widest uppercase">{project.service}</span>
                    <span className="text-[#666] font-mono text-xs tracking-widest">{project.year}</span>
                  </div>
                  <h3 className="text-3xl md:text-[40px] font-medium tracking-tight uppercase group-hover:text-white text-white/90 transition-colors duration-300">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            );
          })}
        </div>
        
      </div>
    </section>
  );
}
