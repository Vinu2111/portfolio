import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });

export const metadata: Metadata = {
  title: "Vinayak Gote | Java Backend Developer & Open Source Contributor",
  description: "Portfolio of Vinayak Gote, Java Backend Developer at Wipro, NVIDIA AI Aerial / 6G Developer Program member, with 9 merged PRs across 4 projects: Zalando Logbook, LINE Armeria, Picnic Error Prone Support, and Adyen Java API Library.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceMono.variable}`}>{children}</body>
    </html>
  );
}
