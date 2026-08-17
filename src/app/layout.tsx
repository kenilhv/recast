import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-grotesk" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: "ReCast — one ad, every market",
  description:
    "ReCast rebuilds your ad for a new market: scene-level cultural analysis, live local-trend grounding, localized voice and regenerated scenes — agency-grade transcreation in minutes.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${grotesk.variable} ${jetbrains.variable}`}>
      <body className={grotesk.className}>{children}</body>
    </html>
  );
}
