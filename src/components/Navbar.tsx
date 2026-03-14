"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/lib/TranslationContext";
import { useState, useEffect } from "react";

export default function Navbar() {
  const { locale, setLocale, t } = useTranslation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled 
          ? "bg-theme-bg/80 backdrop-blur-md border-b border-theme-border py-4" 
          : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 flex items-center justify-between">
        
        {/* Left - Logo mimicking image 2: thin circle + bold text */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-8 h-8 flex items-center justify-center">
            <svg viewBox="0 0 100 100" className="w-full h-full text-white group-hover:text-theme-accent transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="4">
               <circle cx="50" cy="50" r="46" />
               <text x="50" y="52" dominantBaseline="middle" textAnchor="middle" fill="currentColor" stroke="none" fontFamily="Poppins, sans-serif" fontWeight="bold" fontSize="48">T</text>
            </svg>
          </div>
          <span className="font-display text-xl font-bold tracking-tight text-white group-hover:text-theme-accent transition-colors duration-300">
            ThiagoStark
          </span>
        </a>

        {/* Center - Menu Icon (Hamburger) like the reference */}
        <div className="hidden md:flex flex-col gap-[5px] cursor-pointer hover:opacity-70 transition-opacity p-2 group">
          <div className="w-7 h-[2px] bg-white group-hover:bg-theme-accent transition-colors" />
          <div className="w-7 h-[2px] bg-white group-hover:bg-theme-accent transition-colors" />
          <div className="w-5 h-[2px] bg-white group-hover:bg-theme-accent transition-colors" />
        </div>

        {/* Right - CTA Button (Pink gradient "Reach Out") + Language Toggle */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => setLocale(locale === "en" ? "pt" : "en")}
            className="text-xs font-medium text-theme-muted hover:text-white transition-colors"
          >
            {locale === "en" ? "PT-BR" : "EN"}
          </button>
          <a href="#contact" className="hidden sm:inline-block btn-gradient-pink text-sm px-6">
            {locale === "en" ? "Reach Out" : "Fale Comigo"}
          </a>
        </div>

      </div>
    </motion.nav>
  );
}
