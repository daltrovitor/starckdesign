"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/lib/TranslationContext";
import BeforeAfterSlider from "./BeforeAfterSlider";

interface PortfolioItem {
  key: string;
  before: string;
  after: string;
}

const portfolioItems: PortfolioItem[] = [
  {
    key: "chocofy",
    before: "/Imagens e Descrição/Chocofy/chocofy antes.jpg",
    after: "/Imagens e Descrição/Chocofy/chocofy.jpg",
  },
  {
    key: "earth",
    before: "/Imagens e Descrição/Earth/E antes.jpg",
    after: "/Imagens e Descrição/Earth/E copiar.jpg",
  },
  {
    key: "pregnant",
    before: "/Imagens e Descrição/Pregnant/pregnant antes.jpg",
    after: "/Imagens e Descrição/Pregnant/pregnant copiar.jpg",
  },
  {
    key: "ritual",
    before: "/Imagens e Descrição/Ritual/Ritual antes.jpg",
    after: "/Imagens e Descrição/Ritual/R-Ritual.jpg",
  },
  {
    key: "sp",
    before: "/Imagens e Descrição/SP/F antes.jpg",
    after: "/Imagens e Descrição/SP/F copiar.jpg",
  },
  {
    key: "skin",
    before: "/Imagens e Descrição/Skin/M antes.jpg",
    after: "/Imagens e Descrição/Skin/M.jpg",
  },
];

export default function Portfolio() {
  const { t } = useTranslation();

  return (
    <section id="portfolio" className="section-padding bg-zinc-950/50 relative">
      <div className="max-w-[1400px] mx-auto text-center">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            {t.portfolio.title || "Selected Works"}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-theme-accent to-[#c9a84c] mx-auto rounded-full" />
        </motion.div>

        {/* CSS Grid of Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {portfolioItems.map((item, index) => {
            const itemTranslation =
              t.portfolio.items[item.key as keyof typeof t.portfolio.items];

            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card flex flex-col items-start text-left p-0 overflow-hidden group"
              >
                {/* Image Section */}
                <div className="w-full h-64 md:h-72 bg-black relative">
                  <BeforeAfterSlider
                    beforeSrc={item.before}
                    afterSrc={item.after}
                    beforeLabel="Before"
                    afterLabel="After"
                  />
                  {/* Subtle overlay when hovered */}
                  <div className="absolute inset-0 bg-theme-accent/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10" />
                </div>

                {/* Text Content */}
                <div className="p-6 md:p-8 w-full">
                  <h3 className="text-xl md:text-2xl font-bold text-white">
                    {itemTranslation.title}
                  </h3>
                  <p className="text-theme-muted mt-2 text-sm">
                    {itemTranslation.category}
                  </p>
                  
                  <div className="mt-6 flex items-center justify-between">
                    <span className="text-xs font-medium px-3 py-1 bg-theme-bg rounded-full text-white/70 border border-theme-border flex items-center gap-2">
                       <span className="w-1.5 h-1.5 rounded-full bg-theme-accent inline-block"></span> Photoshop
                    </span>
                    <a href="#" className="text-theme-accent text-sm font-semibold hover:text-white transition-colors">
                      View Project →
                    </a>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
