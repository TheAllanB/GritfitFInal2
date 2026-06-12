import type { Metadata } from "next";
import {
  Spectral,
  Inter,
  Saira_Condensed,
  JetBrains_Mono,
  Oswald,
} from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { Cursor } from "@/components/chrome/cursor";
import { Nav } from "@/components/chrome/nav";
import { Footer } from "@/components/chrome/footer";
import { PageTransition } from "@/components/chrome/page-transition";

const spectral = Spectral({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-spectral",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});
const saira = Saira_Condensed({
  subsets: ["latin"],
  weight: ["300", "500", "700"],
  variable: "--font-saira",
  display: "swap",
});
const jbmono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jbmono",
  display: "swap",
});
const oswald = Oswald({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-oswald",
  display: "swap",
});

const fontVars = `${spectral.variable} ${inter.variable} ${saira.variable} ${jbmono.variable} ${oswald.variable}`;

export const metadata: Metadata = {
  title: "GRITFIT — The Lux Club",
  description:
    "A members-only sanctuary for those who treat the body as an investment. Strength Club, RUSH, and Essential Recovery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fontVars} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ink text-bone font-sans">
        <Nav />
        <SmoothScroll>
          <PageTransition>{children}</PageTransition>
          <Footer />
        </SmoothScroll>
        <Cursor />
      </body>
    </html>
  );
}
