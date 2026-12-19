import type { Metadata } from "next";
import { Noto_Sans_Devanagari } from "next/font/google";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Loading from "@/components/loading";
import Watermark from "@/components/watermark";
import { GeistSansNonVariable } from "geist/font/sans-non-variable";
import { GeistMono } from "geist/font/mono";
import { GeistPixelSquare } from "geist/font/pixel";
import "./globals.css";

const devanagari = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: "900",
  variable: "--font-noto-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "parthesh purohit",
    template: "%s | parthesh purohit",
  },
  description: "just a human",
  keywords: ["parthesh purohit", "systems engineer", "rust", "typescript", "java", "python"],
  authors: [{ name: "parthesh purohit" }],
  creator: "parthesh purohit",
  metadataBase: new URL("https://parthesh.in"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://parthesh.in",
    title: "parthesh purohit",
    description: "just a human",
    siteName: "parthesh purohit",
  },
  twitter: {
    card: "summary_large_image",
    title: "parthesh purohit",
    description: "just a human",
    creator: "@parthesh28",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "parthesh purohit",
  url: "https://parthesh.in",
  sameAs: [
    "https://github.com/parthesh28",
    "https://x.com/parthesh28",
    "https://linkedin.com/in/parthesh28",
    "https://instagram.com/parthesh28",
  ],
  jobTitle: "Systems Engineer",
  knowsAbout: ["Java", "Rust", "TypeScript", "Python"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${GeistSansNonVariable.variable} ${GeistMono.variable} ${GeistPixelSquare.variable} ${devanagari.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="relative isolate antialiased font-pixel-square overflow-hidden h-dvh w-full lowercase flex flex-col">
        <Watermark />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[var(--text-color)] focus:text-[var(--item-color)] focus:border-2 focus:border-[var(--border-color)]"
        >
          skip to content
        </a>
        <Loading />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}