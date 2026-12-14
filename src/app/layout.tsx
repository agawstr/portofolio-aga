import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import BackToTop from "@/components/ui/BackToTop";
import { profile } from "@/data/profile";
import "./globals.css";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const newsreader = Newsreader({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });
const title = "Damar Tyaga Wistara — Developer & Photographer";
const description = "Portfolio of Damar Tyaga Wistara (Aga) — Informatics Engineering student at Universitas Brawijaya building web apps and shooting stages, cars, and sunsets.";
export const metadata: Metadata = { metadataBase: new URL("https://damar-tyaga.vercel.app"), title, description, alternates: { canonical: "./" }, openGraph: { title, description, type: "website" }, twitter: { card: "summary_large_image", title, description } };
const jsonLd = {
  "@context": "https://schema.org", "@type": "Person", name: profile.name, url: "https://damar-tyaga.vercel.app",
  affiliation: { "@type": "CollegeOrUniversity", name: "Universitas Brawijaya" },
  sameAs: [profile.github, profile.linkedin, profile.instagram].filter(Boolean),
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${inter.variable} ${newsreader.variable} ${mono.variable}`}>
      <body id="top" className="relative flex min-h-screen flex-col">
        <div aria-hidden="true" className="arch-grid pointer-events-none fixed inset-y-0 left-1/2 -z-20 hidden w-full max-w-page -translate-x-1/2 lg:block" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <a href="#content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg">Skip to content</a>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          <ScrollProgress /><Navbar /><main id="content" className="flex-1">{children}</main><Footer /><BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
