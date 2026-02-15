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

import MeshBackground from "@/components/MeshBackground";
import Navbar from "@/components/Navbar";

// ... existing imports ...

export const metadata: Metadata = {
  title: "Engineering at the Speed of Thought | Portfolio",
  description: "B.Tech ECE Student Portfolio | AI, IoT, & Business Strategy",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased relative min-h-screen selection:bg-cyan-500/30 text-slate-300`}
      >
        <MeshBackground />
        <Navbar />
        <main className="relative z-10 font-[family-name:var(--font-geist-sans)]">
          {children}
        </main>
      </body>
    </html>
  );
}
