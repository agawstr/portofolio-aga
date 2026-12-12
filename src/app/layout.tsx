import type { Metadata } from "next";
import { Instrument_Serif } from "next/font/google";
import { ThemeProvider } from "next-themes";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import "./globals.css";
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", variable: "--font-serif", display: "swap" });
const title = "Damar Tyaga Wistara — Developer & Photographer";
const description = "Personal portfolio of Damar Tyaga Wistara, an Informatics Engineering student exploring web development, UI/UX, and photography.";
export const metadata: Metadata = { title, description, openGraph: { title, description, type: "website" }, twitter: { card: "summary_large_image", title, description } };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={serif.variable}>
      <body id="top">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <Navbar /><main>{children}</main><Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
