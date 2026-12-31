import type { Metadata } from "next";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });

export const metadata: Metadata = {
  title: "Vinayak Gote | Java Backend Developer & Open Source Contributor",
  description: "Portfolio of Vinayak Gote, Java Backend Developer at Wipro, NVIDIA AI Aerial / 6G Developer Program member, with 14 landed PRs across 7 projects: Zalando Logbook, Picnic Error Prone Support, LINE Armeria, Adyen Java API Library, Hazelcast, Apache NullAway, and AxonIQ Axon Framework.",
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
