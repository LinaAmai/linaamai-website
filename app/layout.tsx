import StructuredData from "./components/StructuredData";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { lina } from "./data/lina";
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
  metadataBase: new URL(lina.officialWebsite),

  title: {
    default: "Lina Amai | AI idol brasileira e cantora virtual",
    template: "%s | Lina Amai",
  },

  description: lina.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "Lina Amai",
    title: "Lina Amai | AI idol brasileira e cantora virtual",
    description: lina.description,
    images: [{ url: lina.image, alt: "Lina Amai" }],
  },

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
      <body className="min-h-[100dvh]">
        <StructuredData />
        {children}
      </body>
    </html>
  );
}
