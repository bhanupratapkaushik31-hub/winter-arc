import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#030509",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "WINTER ARC — 92 Days | Discipline > Motivation",
  description: "A 92-day personal transformation operating system. Oct 1 — Dec 31, 2026. Discipline, DSA, Fitness, Academics, Communication. Nobody is coming to save you.",
  manifest: "/manifest.json",
  openGraph: {
    title: "WINTER ARC — 92 Days",
    description: "Personal transformation operating system. Discipline > Motivation.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#030509] text-slate-100">
        {children}
      </body>
    </html>
  );
}
