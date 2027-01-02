import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Space_Grotesk,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import Sidebar from "./components/Sidebar";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "room. — Independent Creative Technologist",
    template: "%s — room.",
  },
  description:
    "Independent creative technologist turning ideas into digital and physical systems. Portfolio of Chhun Pichpisal.",
  keywords: [
    "room",
    "Chhun Pichpisal",
    "creative technologist",
    "portfolio",
    "product designer",
    "web developer",
    "Cambodia",
  ],
  authors: [{ name: "Chhun Pichpisal" }],
  openGraph: {
    type: "website",
    title: "room. — Independent Creative Technologist",
    description:
      "Independent creative technologist turning ideas into digital and physical systems.",
    siteName: "room.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "room. — Independent Creative Technologist",
    description:
      "Independent creative technologist turning ideas into digital and physical systems.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${instrumentSerif.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#f7f6f2] font-sans text-[#171717] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-[#171717] focus:px-4 focus:py-3 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.06em] focus:text-white"
        >
          Skip to content
        </a>
        <Sidebar />
        <div className="min-h-screen pt-16 lg:ml-[260px] lg:pt-0">
          <div id="main-content">{children}</div>
        </div>
        <Analytics />
      </body>
    </html>
  );
}
