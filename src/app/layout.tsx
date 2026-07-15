import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NatureHurbss — Botanical Body Care, Reimagined",
  description:
    "NatureHurbss crafts plant-powered body care: Breast Toning Cream, Stretch Mark Removal Cream & Vaginal Tightening Cream. Herbal. Clinically-inspired. Made with care.",
  keywords: [
    "NatureHurbss",
    "breast toning cream",
    "stretch mark removal cream",
    "vaginal tightening cream",
    "herbal body care",
    "natural skincare",
  ],
  authors: [{ name: "NatureHurbss" }],
  openGraph: {
    title: "NatureHurbss — Botanical Body Care",
    description: "Plant-powered body care crafted with nature's purest botanicals.",
    siteName: "NatureHurbss",
    type: "website",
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
        className={`${playfair.variable} ${inter.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
