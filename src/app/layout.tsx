import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Source_Serif_4, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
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
    default: "Athenæum: a museum of art history",
    template: "%s · Athenæum",
  },
  description:
    "Walk into a museum of art history: four wings, twelve rooms, and 63 masterpieces hung on gallery walls you can glide through.",
  openGraph: {
    title: "Athenæum",
    description: "A museum of art history you can walk through, from Lascaux to the present.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#1c1917",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${sourceSerif.variable} ${dmSans.variable}`}>
      <body className="min-h-screen font-serif">{children}</body>
    </html>
  );
}
