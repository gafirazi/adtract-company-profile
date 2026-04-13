"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Moon } from "lucide-react";

export default function Navbar() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      // Indonesia is UTC+7 (WIB)
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: "Asia/Jakarta",
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
      };
      const timeString = new Intl.DateTimeFormat("en-US", options).format(now);
      setTime(timeString);
    };

    updateTime();
    const interval = setInterval(updateTime, 10000); // Update every 10 seconds for precision

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const targetId = id.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });

      // Update URL without jumping
      window.history.pushState(null, "", id);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between bg-[#0a0a0a] border-b border-white/10 px-6 h-20">
      {/* Left Logo */}
      <a
        href="#home"
        onClick={(e) => scrollToSection(e, "#home")}
        className="flex items-center gap-3"
      >
        <div className="grid grid-cols-2 gap-1 w-6 h-6">
          <div className="bg-brand-neon rounded-tl-full rounded-tr-sm rounded-bl-sm rounded-br-sm"></div>
          <div className="bg-white rounded-tr-full rounded-tl-sm rounded-br-sm rounded-bl-sm"></div>
          <div className="bg-brand-neon rounded-bl-full rounded-tl-sm rounded-br-sm rounded-tr-sm"></div>
          <div className="bg-white rounded-br-full rounded-tr-sm rounded-bl-sm rounded-tl-sm"></div>
        </div>
        <span className="text-xl font-bold tracking-tight text-white leading-none">
          adtract
        </span>
      </a>

      {/* Middle Links */}
      <div className="hidden lg:flex items-center text-[#999] text-sm font-medium">
        {[
          { name: "Home", href: "#home" },
          { name: "Services", href: "#services" },
          { name: "Work", href: "#work" },
          { name: "Contact", href: "#contact" },
        ].map((link, index, array) => (
          <span key={link.name}>
            <a
              href={link.href}
              onClick={(e) => scrollToSection(e, link.href)}
              className="inline-block transition-all duration-300 hover:text-brand-neon hover:-translate-y-0.5"
            >
              {link.name}
            </a>
            {index < array.length - 1 && <span className="mr-1">, </span>}
          </span>
        ))}
      </div>

      {/* Right Info & Toggle */}
      <div className="hidden md:flex items-center gap-8">
        <div className="flex flex-col text-xs text-[#999] leading-tight">
          <p className="text-white">Based in Indonesia <span className="text-brand-neon font-medium ml-1">{time || "Loading..."}</span></p>
          <p>AI-First Creative Solutions</p>
        </div>
        <button className="flex items-center justify-end w-[52px] h-[28px] bg-brand-neon rounded-full p-1 cursor-pointer hover:bg-[#92eb29] transition-colors">
          <div className="w-[20px] h-[20px] bg-white rounded-full flex items-center justify-center">
            <Moon className="w-3 h-3 text-brand-neon" fill="currentColor" />
          </div>
        </button>
      </div>
    </nav>
  );
}
