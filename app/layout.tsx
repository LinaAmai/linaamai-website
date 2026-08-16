import StructuredData from "./components/StructuredData";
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
  metadataBase: new URL("https://linaamai.com"),

  title: {
    default: "Lina Amai",
    template: "%s | Lina Amai",
  },

  description:
    "Site oficial de Lina Amai, AI Idol, artista musical e presença digital brasileira que conecta pessoas por meio da música, da arte e da inteligência artificial.",

  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="h-[100dvh] overflow-hidden">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}