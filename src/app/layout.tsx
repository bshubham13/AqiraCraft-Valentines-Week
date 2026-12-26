import type { Metadata, Viewport } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import "@/styles/art.css";
import "@/styles/rose-day.css";
import "@/styles/propose-day.css";
import "@/styles/chocolate-day.css";
import "@/styles/teddy-day.css";
import "@/styles/promise-day.css";
import "@/styles/hug-day.css";
import "@/styles/kiss-day.css";
import "@/styles/valentine-day.css";
import "@/styles/composer.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
  axes: ["opsz"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "AquiraCraft — Valentine Week",
  description:
    "A private, handcrafted Valentine Week experience. Eight days, one unfolding story.",
  applicationName: "AquiraCraft",
  authors: [{ name: "AquiraCraft" }],
  keywords: ["Valentine Week", "private gift", "AquiraCraft"],
  openGraph: {
    title: "AquiraCraft — Valentine Week",
    description:
      "Eight days. One unfolding story. A private Valentine Week experience, sealed by hand.",
    siteName: "AquiraCraft",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#14060B",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${manrope.variable}`}>
      <body>
        {children}
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
