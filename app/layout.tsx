import type { Metadata } from "next";
import { JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import MeshBackground from "@/components/MeshBackground";
import Navbar from "@/components/Navbar";
import SpotlightBackground from "@/components/SpotlightBackground";

export const metadata: Metadata = {
  metadataBase: new URL("http://127.0.0.1:3000"),
  title: "Mohamed Taaha | VIT Chennai Electronics & AI Automation Portfolio",
  description:
    "Portfolio of Mohamed Taaha Hameed A. - ECE Student at VIT Chennai specializing in ESP32 IoT, VLSI, and AI Automation.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
  },
  openGraph: {
    title: "Mohamed Taaha | VIT Chennai Electronics & AI Automation Portfolio",
    description:
      "Portfolio of Mohamed Taaha Hameed A. - ECE Student at VIT Chennai specializing in ESP32 IoT, VLSI, and AI Automation.",
    type: "website",
    images: [
      {
        url: "/portfolio-preview.svg",
        width: 1200,
        height: 630,
        alt: "Mohamed Taaha electronics and AI automation portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mohamed Taaha | VIT Chennai Electronics & AI Automation Portfolio",
    description:
      "Portfolio of Mohamed Taaha Hameed A. - ECE Student at VIT Chennai specializing in ESP32 IoT, VLSI, and AI Automation.",
    images: ["/portfolio-preview.svg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${spaceGrotesk.variable} ${jetBrainsMono.variable} antialiased relative min-h-screen selection:bg-[#6ee7f9]/25 text-slate-300`}
      >
        <MeshBackground />
        <SpotlightBackground />
        <Navbar />
        <main className="relative z-10 font-[family-name:var(--font-body-tech)]">
          {children}
        </main>
      </body>
    </html>
  );
}
