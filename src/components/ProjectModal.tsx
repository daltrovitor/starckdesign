"use client";

import { motion, AnimatePresence } from "framer-motion";
import BeforeAfterSlider from "./BeforeAfterSlider";
import { useEffect } from "react";
import { useTranslation } from "@/lib/TranslationContext";

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  category: string;
  before: string;
  after: string;
  description: string;
}

export default function ProjectModal({
  isOpen,
  onClose,
  title,
  category,
  before,
  after,
  description,
}: ProjectModalProps) {
  const { locale, t } = useTranslation();

  // Prevent scrolling when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-8 bg-black/95 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 30 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="bg-zinc-900 border border-theme-border/50 md:border-theme-border rounded-none md:rounded-[2.5rem] w-full max-w-7xl h-full md:h-auto md:max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-[0_0_100px_rgba(0,0,0,0.5)] relative"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button Mobile/Global */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 z-[110] p-2 rounded-full bg-black/50 border border-white/10 text-white/70 hover:text-white hover:scale-110 transition-all backdrop-blur-md"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Image Section */}
            <div className="w-full md:w-[60%] lg:w-[65%] h-[45vh] md:h-[auto] relative overflow-hidden bg-black flex items-center justify-center group/slider">
              <BeforeAfterSlider
                beforeSrc={before}
                afterSrc={after}
                beforeLabel={locale === "pt" ? "Antes" : "Before"}
                afterLabel={locale === "pt" ? "Depois" : "After"}
              />
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 px-4 py-2 bg-black/40 backdrop-blur-md border border-white/10 rounded-full text-[10px] uppercase tracking-[0.2em] text-white/50 pointer-events-none transition-opacity group-hover/slider:opacity-0">
                {t.portfolio.modal.dragHint}
              </div>
            </div>

            {/* Content Section */}
            <div className="flex-1 p-8 md:p-12 lg:p-16 overflow-y-auto custom-scrollbar bg-gradient-to-b from-zinc-900 to-black">
              <div className="max-w-xl mx-auto md:mx-0">
                <div className="mb-10">
                  <motion.span 
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block text-theme-accent text-xs font-black tracking-[0.3em] uppercase mb-4"
                  >
                    {category}
                  </motion.span>
                  <motion.h2 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tighter"
                  >
                    {title}
                  </motion.h2>
                  <div className="w-12 h-1 bg-theme-accent mt-6 rounded-full" />
                </div>

                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="space-y-6 text-zinc-400 font-light leading-relaxed text-base md:text-lg"
                >
                  {description.split('\n\n').map((para, i) => {
                    // Check if paragraph is a title (like Overview, Concept, etc.)
                    const isTitle = t.portfolio.modal.titles.some(title => para.trim().toLowerCase() === title.toLowerCase());
                    if (isTitle) {
                      return (
                        <h3 key={i} className="text-white font-bold text-sm uppercase tracking-widest pt-4">
                          {para}
                        </h3>
                      );
                    }
                    return (
                      <p key={i}>
                        {para.split('\n').map((line, j) => (
                          <span key={j} className="block mb-1">{line}</span>
                        ))}
                      </p>
                    );
                  })}
                </motion.div>

                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="mt-16 pt-10 border-t border-white/5"
                >
                  <div className="flex flex-wrap gap-10">
                    <div>
                      <h4 className="text-white/30 font-black text-[10px] uppercase tracking-[0.3em] mb-4">{t.portfolio.modal.software}</h4>
                      <div className="flex items-center gap-3 text-white/90">
                        <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center border border-blue-500/30">
                          <span className="font-black text-[10px] text-blue-400">Ps</span>
                        </div>
                        <span className="text-sm font-bold tracking-tight">Photoshop CC</span>
                      </div>
                    </div>
                    <div>
                      <h4 className="text-white/30 font-black text-[10px] uppercase tracking-[0.3em] mb-4">{t.portfolio.modal.type}</h4>
                      <span className="text-sm font-bold text-white/90 block pt-1">{t.portfolio.modal.digitalManipulation}</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
