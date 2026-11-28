import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "./tailwind.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display-next" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body-next" });

export const metadata: Metadata = {
  title: "Aastha House — Guest Directory",
  description: "Guest directory for Aastha House in Berawa, Canggu, Bali — villa info, house guidelines, contact, and curated Berawa & Canggu recommendations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${body.variable} scroll-smooth motion-reduce:scroll-auto`}
    >
      <body className="bg-paper font-sans text-ink leading-relaxed antialiased selection:bg-brand/20 selection:text-ink">
        {children}
      </body>
    </html>
  );
}
