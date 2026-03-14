export type Locale = "en" | "pt";

export const translations = {
  en: {
    nav: {
      portfolio: "Portfolio",
      about: "About",
      contact: "Contact",
    },
    hero: {
      name: "Thiago Stark",
      services:
        "Image Manipulation • Photo Restoration • Digital Art • Professional Photo Editing",
      tagline:
        "Transforming ideas and memories into impactful and cinematic images.",
      description:
        "Specialist in advanced image manipulation, visual composition and professional photo restoration.",
      cta: "View Portfolio",
      quote: "Request a Quote",
    },
    portfolio: {
      title: "Portfolio",
      dragHint: "Drag to compare",
      viewProject: "View Project",
      modal: {
        software: "Software",
        type: "Type",
        digitalManipulation: "Digital Manipulation",
        dragHint: "Drag to compare",
        titles: ["Overview", "Concept", "Process", "Result", "Techniques"]
      },
      items: {
        chocofy: {
          title: "Chocofy — Chocolate Experience",
          category: "Photo Manipulation / Advertising Concept",
        },
        earth: {
          title: "Vision from Space",
          category: "Photo Manipulation / Cinematic Concept Art",
        },
        pregnant: {
          title: "Special Pregnancy",
          category: "Photo Manipulation / Emotional Concept Art",
        },
        ritual: {
          title: "Ritual Ancestral",
          category: "Photo Manipulation / Cinematic Concept Art",
        },
        sp: {
          title: "Submerged São Paulo",
          category: "Photo Manipulation / Surreal Cinematic Concept",
        },
        skin: {
          title: "Natural Skin Retouch",
          category: "Creative Retouch / Beauty Photography",
        },
      },
    },
    about: {
      title: "About the Artist",
      p1: "My name is Thiago Stark, a designer specialized in image manipulation, photo editing and photo restoration.",
      p2: "My work combines advanced editing techniques, creativity and attention to detail to create unique and impactful images.",
      p3: "Each project is developed with a focus on visual quality, narrative and professional aesthetics.",
    },
    contact: {
      title: "Contact",
      subtitle: "Let's create something incredible together",
      description:
        "If you need image manipulation, photo restoration or professional editing, get in touch.",
      whatsapp: "WhatsApp",
      phone: "+55 11 97830-6582",
      email: "Email",
      emailAddress: "thiagostark51@gmail.com",
    },
    footer: {
      rights: "All rights reserved.",
    },
  },
  pt: {
    nav: {
      portfolio: "Portfólio",
      about: "Sobre",
      contact: "Contato",
    },
    hero: {
      name: "Thiago Stark",
      services:
        "Manipulação de Imagens • Restauração Fotográfica • Arte Digital • Edição Fotográfica Profissional",
      tagline:
        "Transformando ideias e memórias em imagens impactantes e cinematográficas.",
      description:
        "Especialista em manipulação avançada de imagens, composição visual e restauração profissional de fotografias.",
      cta: "Ver Portfólio",
      quote: "Solicitar Orçamento",
    },
    portfolio: {
      title: "Portfólio",
      dragHint: "Arraste para comparar",
      viewProject: "Ver Projeto",
      modal: {
        software: "Software",
        type: "Tipo",
        digitalManipulation: "Manipulação Digital",
        dragHint: "Arraste para comparar",
        titles: ["Overview", "Concept", "Process", "Result", "Técnicas Utilizadas", "Visão Geral", "Conceito", "Processo", "Resultado"]
      },
      items: {
        chocofy: {
          title: "Chocofy — Chocolate Experience",
          category: "Manipulação Fotográfica / Conceito Publicitário",
        },
        earth: {
          title: "Vision from Space",
          category: "Manipulação Fotográfica / Concept Art Cinematográfica",
        },
        pregnant: {
          title: "Special Pregnancy",
          category: "Manipulação Fotográfica / Concept Art Emocional",
        },
        ritual: {
          title: "Ritual Ancestral",
          category: "Manipulação Fotográfica / Concept Art Cinematográfica",
        },
        sp: {
          title: "São Paulo Submersa",
          category: "Manipulação Fotográfica / Conceito Cinematográfico Surreal",
        },
        skin: {
          title: "Retoque Natural de Pele",
          category: "Retoque Criativo / Fotografia de Beleza",
        },
      },
    },
    about: {
      title: "Sobre o Artista",
      p1: "Meu nome é Thiago Stark, designer especializado em manipulação de imagens, edição fotográfica e restauração de fotografias.",
      p2: "Meu trabalho combina técnica avançada de edição, criatividade e atenção aos detalhes para criar imagens únicas e impactantes.",
      p3: "Cada projeto é desenvolvido com foco em qualidade visual, narrativa e estética profissional.",
    },
    contact: {
      title: "Contato",
      subtitle: "Vamos criar algo incrível juntos",
      description:
        "Se você precisa de manipulação de imagens, restauração fotográfica ou edição profissional, entre em contato.",
      whatsapp: "WhatsApp",
      phone: "+55 11 97830-6582",
      email: "Email",
      emailAddress: "thiagostark51@gmail.com",
    },
    footer: {
      rights: "Todos os direitos reservados.",
    },
  },
};

export function t(locale: Locale) {
  return translations[locale];
}
