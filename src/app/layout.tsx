import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Source_Serif_4,
  DM_Sans,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { CustomCursor } from "@/components/layout/custom-cursor";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Athenæum — Art History as Story",
    template: "%s | Athenæum",
  },
  description:
    "Seminar-level art history—visual analysis, comparative thinking, scholarship, and exercises that teach how to think about art, not fun facts.",
  keywords: [
    "art history",
    "museum",
    "renaissance",
    "impressionism",
    "humanities",
  ],
  openGraph: {
    title: "Athenæum — Art History as Story",
    description:
      "Walk through civilization in pigment, stone, and light.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${sourceSerif.variable} ${dmSans.variable}`}
    >
      <body className="min-h-screen font-serif">
        <CustomCursor />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
