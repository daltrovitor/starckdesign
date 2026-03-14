"use client";

import { motion } from "framer-motion";
import { useTranslation } from "@/lib/TranslationContext";

export default function Contact() {
  const { locale, t } = useTranslation();

  const contactLinks = [
    {
      label: t.contact.email,
      value: t.contact.emailAddress,
      href: `mailto:${t.contact.emailAddress}`,
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
          <polyline points="22,6 12,13 2,6" />
        </svg>
      ),
    },
    {
      label: "Instagram",
      value: "@thiagostark.psd",
      href: "https://www.instagram.com/thiagostark.psd/",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
        </svg>
      ),
    },
    {
      label: "Behance",
      value: "thiagostark12",
      href: "https://www.behance.net/thiagostark12",
      icon: (
        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M22 7h-7v-2h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14h-8.027c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988h-6.466v-14.967h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 8.061-3.207 8.061zm-3.466-8.988h3.584c2.508 0 2.906-3-.312-3h-3.272v3zm3.391 3h-3.391v3.016h3.341c3.055 0 2.868-3.016.05-3.016z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="section-padding bg-zinc-950/50">
      <div className="max-w-[1000px] mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-theme-bg to-theme-card border border-theme-border rounded-[2.5rem] p-10 md:p-16 lg:p-20 text-center relative overflow-hidden shadow-2xl"
        >
          {/* Neon Glow top right corner */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-theme-accent/10 rounded-full blur-[80px]" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-theme-secondary/10 rounded-full blur-[80px]" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white tracking-tight">
              {t.contact.title}
            </h2>
            <p className="mt-4 md:mt-6 text-xl md:text-2xl font-light text-white leading-relaxed max-w-2xl mx-auto">
              {t.contact.subtitle}
            </p>
            <p className="mt-6 text-sm md:text-base text-theme-muted max-w-xl mx-auto mb-12">
              {t.contact.description || "Looking for someone to handle complex photo manipulation? Need visually striking composition? Let's talk about your next big idea."}
            </p>

            <a href={`mailto:${t.contact.emailAddress}?subject=Solicita%C3%A7%C3%A3o%20de%20Or%C3%A7amento`} className="btn-gradient-pink shadow-[0_0_30px_rgba(255,255,255,0.4)] hover:shadow-[0_0_50px_rgba(255,255,255,0.6)] text-lg px-8 py-4">
              {locale === "en" ? "Request a Quote" : "Solicitar Orçamento"}
            </a>

            {/* Social Grid */}
            <div className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl bg-theme-surface/50 border border-theme-border/50 hover:border-theme-accent/50 hover:bg-theme-surface/80 group transition-all duration-300"
                >
                  <div className="text-theme-muted group-hover:text-theme-accent transition-colors duration-300">
                    {link.icon}
                  </div>
                  <div className="text-center group-hover:-translate-y-1 transition-transform duration-300">
                    <span className="block font-medium text-white break-all">
                      {link.label}
                    </span>
                    <span className="block text-xs text-theme-muted mt-1 break-all">
                      {link.value}
                    </span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
