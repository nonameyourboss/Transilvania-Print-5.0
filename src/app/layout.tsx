import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Transilvania Print — Tipografie Profesională Bistrița",
  description:
    "Tipografie profesională în Bistrița. Broșuri, pliante, bannere, mesh-uri, autocolante și print digital de mare format. Calitate offset și digital la standarde europene, livrare în 24h.",
  keywords: [
    "tipografie Bistrița",
    "print profesional",
    "broșuri",
    "bannere",
    "autocolante",
    "Transilvania Print",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ro"
      className={`${geistSans.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-primary">
        {/* Custom cursor dot — positioned via JS in CustomCursor */}
        <div id="custom-cursor" aria-hidden="true" />
        <CustomCursor />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
