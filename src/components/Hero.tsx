"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/lib/TranslationContext";
import { useEffect, useState } from "react";

export default function Hero() {
  const { locale, t } = useTranslation();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const [typedText, setTypedText] = useState("");
  const isEnglish = locale === "en";
  const roleText = isEnglish ? "Digital Artist" : "Artista Digital";

  useEffect(() => {
    let currentText = "";
    let currentIndex = 0;
    let typingInterval: NodeJS.Timeout;

    setTypedText("");

    const timeout = setTimeout(() => {
      typingInterval = setInterval(() => {
        if (currentIndex < roleText.length) {
          currentText += roleText[currentIndex];
          setTypedText(currentText);
          currentIndex++;
        } else {
          clearInterval(typingInterval);
        }
      }, 100);
    }, 500);

    return () => {
      clearTimeout(timeout);
      if (typingInterval) clearInterval(typingInterval);
    };
  }, [roleText]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <section className="relative w-full min-h-screen overflow-x-hidden flex items-center pt-32 lg:pt-24 px-6 sm:px-12 md:px-20 lg:px-32 pb-12 lg:pb-0">

      {/* Large radial accent glow on the right like reference */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[800px] h-[800px] z-0 bg-[radial-gradient(circle_at_center,rgba(226,201,126,0.15)_0%,transparent_60%)] pointer-events-none mix-blend-screen blur-[100px] opacity-60" />

      <div className="relative z-10 w-full max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-12 pt-8 md:pt-20">

        {/* Left Content Area */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="w-full md:w-[45%] lg:w-[40%] shrink-0 flex flex-col items-start gap-4 md:gap-6 z-20"
        >
          {/* Typing Role */}
          <div className="flex items-center">
            <h2 className="font-display font-bold text-2xl md:text-3xl text-white tracking-tight min-h-[36px] md:min-h-[40px] flex items-center">
              {typedText}
            </h2>
            <motion.div
              animate={{ opacity: [1, 0, 1] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-1 h-8 ml-1 bg-white"
            />
          </div>

          <h3 className="font-display font-medium text-theme-accent text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight mt-2">
            {locale === "en" ? "Hello, I'm" : "Olá, Eu sou"} <br />
            <span className="font-black text-white text-5xl sm:text-6xl md:text-7xl block mt-1">
              Thiago Stark
            </span>
          </h3>

          <p className="mt-4 text-theme-muted text-base md:text-lg max-w-lg leading-relaxed font-sans font-light">
            {t.hero.description || "Transforming ideas and memories into impactful web experiences — building modern, scalable, and lightning-fast creations that make a difference."}
          </p>

          <div className="flex items-center gap-4 mt-8">
            <a href="#portfolio" className="btn-gradient">
              {locale === "en" ? "View My Work" : "Ver Meu Trabalho"}
            </a>
            <a href="#contact" className="btn-white">
              {locale === "en" ? "My Resume" : "Fale Comigo"}
            </a>
          </div>

          {/* Social Icons exactly like image 1 */}
          <div className="flex items-center gap-6 mt-12 text-theme-muted">
            <a href="https://wa.me/5511978306582" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="WhatsApp">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
            </a>
            <a href="https://instagram.com/thiagostark.psd" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Instagram">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" /></svg>
            </a>
            <a href="https://behance.net/thiagostark12" target="_blank" rel="noreferrer" className="hover:text-white transition-colors" aria-label="Behance">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" /></svg>
            </a>
          </div>
        </motion.div>

        {/* Right Character Image (Big glowing element) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="w-full md:w-[50%] lg:w-[55%] flex justify-center lg:justify-end relative z-20"
        >
          <motion.div
            animate={{
              y: [0, -20, 0],
              x: mousePosition.x * 0.5,
              rotateY: mousePosition.x * 0.5,
            }}
            transition={{ y: { duration: 6, repeat: Infinity, ease: "easeInOut" } }}
            className="relative w-[115%] -ml-[7.5%] md:w-[115%] md:-ml-0 lg:w-[105%] xl:w-full lg:scale-110 origin-center lg:origin-right mt-12 md:mt-0"
          >
            {/* The character image itself */}
            <img
              src="/1topo copiar.jpg.jpeg"
              alt="Thiago Stark Character"
              className="w-full h-auto object-contain filter saturate-110 drop-shadow-[0_0_60px_rgba(226,201,126,0.3)] z-20 relative rounded-xl"
            />
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
