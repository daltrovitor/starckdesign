import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thiago Stark | Estúdio Criativo de Design e Edição de Imagens",
  description: "Thiago Stark Design é o portfólio profissional de Thiago Stark, especializado em manipulação de imagens, restauração de fotos, design gráfico e projetos visuais.",
  keywords: ["design gráfico", "manipulação de imagens", "restauração de fotos", "edição profissional de imagens", "photoshop profissional", "designer gráfico Brasil", "tratamento de imagem", "edição criativa", "design para redes sociais"],
  authors: [{ name: "Thiago Stark" }],
  creator: "Thiago Stark",
  openGraph: {
    title: "Thiago Stark | Estúdio Criativo de Design e Edição de Imagens",
    description: "Portfólio profissional especializado em manipulação e restauração de imagens.",
    url: "https://thiagostark.com",
    siteName: "Thiago Stark Design",
    images: [{ url: "/thiago-stark.png", width: 1200, height: 630 }],
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thiago Stark | Edição de Imagens Premium",
    description: "Manipulação de imagens, restauração de fotos, design gráfico e mais.",
    images: ["/thiago-stark.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.png",
    apple: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "name": "Thiago Stark Design",
    "image": "https://thiagostark.com/thiago-stark.png",
    "description": "Estúdio Criativo de Design e Edição de Imagens. Especializado em manipulação de imagens, restauração de fotos e design gráfico.",
    "url": "https://thiagostark.com",
    "telephone": "+5511978306582",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "BR"
    },
    "founder": {
      "@type": "Person",
      "name": "Thiago Stark"
    },
    "sameAs": [
      "https://www.instagram.com/thiagostark.psd/",
      "https://www.behance.net/thiagostark12",
      "https://wa.me/5511978306582"
    ]
  };

  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />

        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="antialiased bg-theme-bg text-theme-text font-sans selection:bg-theme-accent selection:text-black">
        {children}
      </body>
    </html>
  );
}
