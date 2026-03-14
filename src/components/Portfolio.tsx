"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "@/lib/TranslationContext";
import BeforeAfterSlider from "./BeforeAfterSlider";
import ProjectModal from "./ProjectModal";
import { projectDescriptions, enProjectDescriptions } from "@/lib/projectData";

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
  const { locale, t } = useTranslation();
  const [selectedProject, setSelectedProject] = useState<PortfolioItem | null>(null);

  const handleOpenProject = (item: PortfolioItem) => {
    setSelectedProject(item);
  };

  const handleCloseProject = () => {
    setSelectedProject(null);
  };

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
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-glow">
            {t.portfolio.title || "Selected Works"}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-theme-accent to-[#c9a84c] mx-auto rounded-full" />
        </motion.div>

        {/* CSS Grid of Glass Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {portfolioItems.map((item, index) => {
            const itemTranslation =
              t.portfolio.items[item.key as keyof typeof t.portfolio.items];

            return (
              <motion.div
                key={item.key}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="glass-card flex flex-col items-start text-left p-0 overflow-hidden group cursor-pointer border-white/5 hover:border-theme-accent/30 transition-all duration-500"
                onClick={() => handleOpenProject(item)}
              >
                {/* Image Section */}
                <div className="w-full aspect-square bg-black/20 relative">
                  <BeforeAfterSlider
                    beforeSrc={item.before}
                    afterSrc={item.after}
                    beforeLabel={locale === "pt" ? "Antes" : "Before"}
                    afterLabel={locale === "pt" ? "Depois" : "After"}
                  />
                  {/* Subtle overlay when hovered */}
                  <div className="absolute inset-0 bg-theme-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10" />
                </div>

                {/* Text Content */}
                <div className="p-8 w-full">
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-theme-accent mb-2 block">
                      {itemTranslation.category}
                    </span>
                    <span className="text-[10px] font-medium px-2 py-0.5 bg-white/5 rounded text-white/40 border border-white/5">
                      Photoshop
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-black text-white leading-tight group-hover:text-theme-accent transition-colors">
                    {itemTranslation.title}
                  </h3>
                  
                  <div className="mt-8 flex items-center justify-between">
                    <span className="text-xs font-bold text-white/30 group-hover:text-white/60 transition-colors flex items-center gap-2">
                      {t.portfolio.viewProject} 
                      <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal
          isOpen={!!selectedProject}
          onClose={handleCloseProject}
          title={t.portfolio.items[selectedProject.key as keyof typeof t.portfolio.items].title}
          category={t.portfolio.items[selectedProject.key as keyof typeof t.portfolio.items].category}
          before={selectedProject.before}
          after={selectedProject.after}
          description={
            locale === "en" 
              ? enProjectDescriptions[selectedProject.key as keyof typeof enProjectDescriptions]
              : projectDescriptions[selectedProject.key as keyof typeof projectDescriptions]
          }
        />
      )}
    </section>
  );
}
