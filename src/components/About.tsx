"use client";

import { motion, useInView, animate } from "framer-motion";
import { useTranslation } from "@/lib/TranslationContext";
import { useEffect, useRef, useState } from "react";

function AnimatedStat({ value, suffix, isInfinity }: { value: number; suffix: string; isInfinity?: boolean }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView && !isInfinity) {
      const controls = animate(0, value, {
        duration: 2.5,
        ease: "easeOut",
        onUpdate(v) {
          setDisplayValue(Math.floor(v));
        }
      });
      return () => controls.stop();
    }
  }, [isInView, value, isInfinity]);

  return (
    <span ref={ref}>
      {isInfinity ? "∞" : displayValue}
      {!isInfinity && suffix}
    </span>
  );
}

export default function About() {
  const { locale, t } = useTranslation();

  return (
    <section id="about" className="section-padding relative bg-theme-bg overflow-hidden">
      {/* Decorative Blur Backgrounds */}
      <div className="absolute top-1/4 left-10 w-[400px] h-[400px] bg-theme-accent/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[300px] h-[300px] bg-theme-secondary/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center gap-16 relative z-10">

        {/* Left Side: Avatar/Photo */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-[45%] lg:w-[40%] flex justify-center"
        >
          <div className="relative group w-full max-w-sm rounded-3xl overflow-hidden glass-card p-4 border-theme-border flex items-center justify-center">
            {/* Neon glow effect on hover */}
            <div className="absolute inset-0 bg-gradient-to-tr from-theme-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

            <img
              src="/thiago-stark.png"
              alt="Thiago Stark Profile"
              className="w-full h-auto object-cover rounded-2xl filter contrast-125 rounded-2xl shadow-[0_0_20px_rgba(0,0,0,0.5)] z-10"
            />

            {/* Tech HUD overlay labels */}
            <div className="absolute bottom-8 left-8 z-20 bg-theme-surface/80 backdrop-blur-md px-4 py-2 border border-theme-accent/30 rounded-full text-xs font-bold text-white uppercase tracking-wider shadow-[0_4px_15px_rgba(226,201,126,0.2)]">
              Digital Artist
            </div>
            <div className="absolute top-8 right-8 z-20 w-3 h-3 rounded-full bg-theme-secondary shadow-[0_0_10px_rgba(255,255,255,0.8)] animate-pulse" />
          </div>
        </motion.div>

        {/* Right Side: Text & Stats */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-[55%] lg:w-[60%] flex flex-col gap-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-theme-accent/10 border border-theme-accent/20 rounded-full text-theme-accent font-semibold text-xs uppercase tracking-widest w-max mb-2">
            <span className="w-2 h-2 rounded-full bg-theme-accent animate-pulse" />
            {locale === "en" ? "About Me" : "Sobre Mim"}
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight">
            {t.about.title}
          </h2>

          <div className="space-y-4 text-theme-muted text-base md:text-lg leading-relaxed font-light">
            <p>{t.about.p1}</p>
            <p>{t.about.p2}</p>
            <p>{t.about.p3}</p>
          </div>

          {/* Stats Bar */}
          <div className="mt-8 grid grid-cols-3 gap-6 pt-8 border-t border-theme-border">
            <div>
              <span className="block text-4xl md:text-5xl font-black text-white group relative w-fit">
                <span className="absolute -inset-2 bg-theme-accent/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <AnimatedStat value={100} suffix="+" />
              </span>
              <span className="block text-xs uppercase tracking-widest text-theme-muted mt-2 font-medium">
                {locale === "en" ? "Projects" : "Projetos"}
              </span>
            </div>
            <div>
              <span className="block text-4xl md:text-5xl font-black text-white group relative w-fit">
                <span className="absolute -inset-2 bg-theme-accent/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <AnimatedStat value={100} suffix="%" />
              </span>
              <span className="block text-xs uppercase tracking-widest text-theme-muted mt-2 font-medium">
                {locale === "en" ? "Focus" : "Foco"}
              </span>
            </div>
            <div>
              <span className="block text-4xl md:text-5xl font-black text-white group relative w-fit">
                <span className="absolute -inset-2 bg-theme-secondary/20 blur opacity-0 group-hover:opacity-100 transition-opacity"></span>
                <AnimatedStat value={0} suffix="" isInfinity={true} />
              </span>
              <span className="block text-xs uppercase tracking-widest text-theme-muted mt-2 font-medium">
                {locale === "en" ? "Creativity" : "Criatividade"}
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
