import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Footi AI - Transforme o Futebol na sua Segunda Fonte de Renda",
  description: "A Footi AI indica; você apenas copia e lucra. Descubra como transformar suas apostas esportivas em uma fonte de renda consistente com nossa IA especializada em futebol.",
  keywords: "apostas esportivas, footi ai, futebol, renda extra, apostas inteligentes, ia apostas",
  authors: [{ name: "Footi AI" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
  openGraph: {
    title: "Footi AI - Transforme o Futebol na sua Segunda Fonte de Renda",
    description: "A Footi AI indica; você apenas copia e lucra. Descubra como transformar suas apostas esportivas em uma fonte de renda consistente.",
    type: "website",
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Footi AI - Transforme o Futebol na sua Segunda Fonte de Renda",
    description: "A Footi AI indica; você apenas copia e lucra. Descubra como transformar suas apostas esportivas em uma fonte de renda consistente.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
