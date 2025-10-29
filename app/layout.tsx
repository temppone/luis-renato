import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luís Renato - Eletricista em São João Nepomuceno e Região",
  description:
    "Serviços elétricos profissionais em São João Nepomuceno: automação residencial, instalação de interfone, quadro de circuito, troca de tomadas, instalação de ventiladores e padrão Energisa. Atendimento rápido e de qualidade.",
  keywords: [
    "eletricista",
    "São João Nepomuceno",
    "eletricista São João Nepomuceno",
    "automação residencial",
    "instalação elétrica",
    "manutenção elétrica",
    "quadro de circuito",
    "padrão Energisa",
    "interfone",
    "ventilador de teto",
    "troca de tomadas",
  ],
  authors: [{ name: "Luís Renato" }],
  openGraph: {
    title: "Luís Renato - Eletricista Profissional",
    description:
      "Serviços elétricos de qualidade em São João Nepomuceno e região. Atendimento especializado e confiável.",
    type: "website",
    locale: "pt_BR",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <a href="#main-content" className="skip-to-main">
          Pular para o conteúdo principal
        </a>
        {children}

        {/* Structured Data for Local Business */}
        <Script
          id="structured-data"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Electrician",
              name: "Luís Renato - Eletricista",
              description:
                "Serviços elétricos profissionais em São João Nepomuceno e região",
              address: {
                "@type": "PostalAddress",
                addressLocality: "São João Nepomuceno",
                addressRegion: "MG",
                addressCountry: "BR",
              },
              telephone: "+55-32-99917-2054",
              priceRange: "$$",
              areaServed: {
                "@type": "City",
                name: "São João Nepomuceno",
              },
              serviceType: [
                "Automação Residencial",
                "Instalação de Interfone",
                "Instalação e Manutenção de Quadro de Circuito",
                "Troca de Tomadas e Interruptores",
                "Instalação de Ventiladores",
                "Instalação de Padrão de Energia Energisa",
              ],
            }),
          }}
        />
      </body>
    </html>
  );
}
