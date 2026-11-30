import Link from "next/link";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./pressroom.css";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

const inter = localFont({
  src: "./fonts/inter-normal.woff2",
  weight: "400 800",
  display: "swap",
  variable: "--font-inter",
});

const instrument = localFont({
  src: [
    { path: "./fonts/instrument-serif-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/instrument-serif-italic.woff2", weight: "400", style: "italic" },
  ],
  display: "swap",
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  metadataBase: new URL(site.url),
  keywords: [
    "BoggersTheFish",
    "Ben Michalek",
    "PRIME verifier-governed architecture",
    "selective epistemic control",
    "adaptive state abstraction",
    "bounded cognition",
    "Zenodo research software",
    "Enthusia SMP",
    "Minecraft plugin development",
    "Thinking System",
    "verifier-first systems",
    "typed verification",
    "deterministic language",
    "MeaningGraph",
    "semantic workspace",
    "tension dynamics",
    "adaptive precision",
    "OpenCL training",
    "verified computing",
    "constraint graphs",
    "reproducible experiments",
    "open-source research",
  ],
  authors: [{ name: "Ben Michalek / BoggersTheFish", url: site.url }],
  creator: site.name,
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: site.url,
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    siteName: site.name,
    images: [
      {
        url: `${site.url}${site.ogImage}`,
        width: 1200,
        height: 630,
        alt: `${site.name} personal portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.tagline}`,
    description: site.description,
    images: [`${site.url}${site.ogImage}`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  icons: {
    icon: `${basePath}/favicon.svg`,
    shortcut: `${basePath}/favicon.svg`,
  },
};

export const viewport: Viewport = {
  themeColor: "#f3ede0",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${site.url}/#ben-michalek`,
        name: "Ben Michalek",
        alternateName: "BoggersTheFish",
        url: site.url,
        sameAs: [site.github, site.huggingFace, site.zenodo, site.enthusia],
        knowsAbout: [
          "Verifier-first artificial intelligence",
          "Adaptive state abstraction",
          "Research software",
          "Minecraft server development",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        description: site.description,
        author: { "@id": `${site.url}/#ben-michalek` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${instrument.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('bf-theme');document.documentElement.dataset.theme=t==='dark'||t==='light'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){}})()`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body className="font-sans antialiased">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <noscript>
          <nav className="no-js-nav" aria-label="Site navigation">
            <Link href="/">Home</Link>
            <Link href="/projects/">Work</Link>
            <Link href="/research/">Research</Link>
            <Link href="/lab/">Lab</Link>
            <Link href="/about/">About</Link>
            <Link href="/archive/">Archive</Link>
            <Link href="/contact/">Contact</Link>
          </nav>
        </noscript>
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
