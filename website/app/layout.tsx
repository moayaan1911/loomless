import type { Metadata, Viewport } from "next";
import { Instrument_Serif, JetBrains_Mono, Manrope, Sora } from "next/font/google";

import ApertureBackground from "@/components/aperture-background";
import JsonLd from "@/components/json-ld";
import SiteFooter from "@/components/site-footer";
import SiteNav from "@/components/site-nav";
import { LINKS, SITE, absolute, siteUrl } from "@/lib/seo";

import "./globals.css";

const display = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--loom-display",
  display: "swap",
});

const body = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--loom-body",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--loom-mono",
  display: "swap",
});

/* One italic serif phrase per headline, so a claim reads as a claim. */
const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
  variable: "--loom-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  applicationName: SITE.name,
  description: SITE.description,
  keywords: [...SITE.keywords],
  authors: [{ name: SITE.author.name, url: SITE.author.url }],
  creator: SITE.author.name,
  publisher: SITE.name,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/opt/icon-512.webp",
    shortcut: "/loomless-icon.png",
    apple: "/loomless-icon.png",
  },
  openGraph: {
    title: `${SITE.name} | ${SITE.tagline}`,
    description: SITE.description,
    url: siteUrl(),
    siteName: SITE.name,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: `${SITE.name}: ${SITE.tagline}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.tagline}`,
    description:
      "Record your screen, a window or one tab in Chrome with camera and mic, edit locally, export a file. No account, no upload, no watermark.",
    images: ["/opengraph-image"],
    creator: "@moayaan1911",
    site: "@moayaan1911",
  },
  other: {
    "ai:description": SITE.summary,
  },
};

/* Colour the browser chrome for the one theme this site has. */
export const viewport: Viewport = {
  themeColor: "#05060f",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  /*
   * One graph for the whole site: the site, the publisher, the author and the
   * extension. The FAQPage markup deliberately lives only on /faq, next to the
   * answers a reader can actually see.
   */
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl()}/#website`,
        url: siteUrl(),
        name: SITE.name,
        description: SITE.description,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl()}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${siteUrl()}/#organization`,
        name: SITE.name,
        url: siteUrl(),
        logo: absolute("/loomless-icon.png"),
        sameAs: [LINKS.repo, LINKS.x],
        founder: { "@id": `${siteUrl()}/#author` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl()}/#author`,
        name: SITE.author.name,
        alternateName: SITE.author.alternateName,
        url: SITE.author.url,
        sameAs: [...SITE.author.sameAs],
        jobTitle: "Blockchain developer and independent researcher",
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${siteUrl()}/#studio`,
        name: `${SITE.name} Studio`,
        applicationCategory: SITE.applicationCategory,
        applicationSubCategory: "Screen recorder",
        operatingSystem: "Chrome, ChromeOS, macOS, Windows, Linux",
        browserRequirements: "Chrome or any Chromium browser with Manifest V3 support",
        softwareVersion: "1.0.0",
        isAccessibleForFree: true,
        license: SITE.license,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        url: siteUrl(),
        installUrl: LINKS.studio,
        downloadUrl: LINKS.studio,
        image: absolute("/opt/studio-1.webp"),
        author: { "@id": `${siteUrl()}/#author` },
        featureList: [
          "Record the whole screen, a single window, or one browser tab",
          "Webcam bubble that can be dragged anywhere before recording",
          "Microphone narration alongside system audio",
          "Floating pause, resume and stop controls on the page being recorded",
          "Annotate while recording with pen, arrow, rectangle, highlight, text and eraser",
          "Built-in editor with trim, crop and 0.5x to 2x speed control",
          "Export WebM or MP4",
          "No account, no upload, no watermark, no recording time limit",
        ],
        description:
          "Local-first Chrome screen recorder with a webcam overlay, on-page annotation and a built-in trim, crop and speed editor. Nothing is uploaded.",
      },
      {
        "@type": "HowTo",
        "@id": `${siteUrl()}/#howto`,
        name: "How to record your screen with LoomLess",
        totalTime: "PT2M",
        tool: [{ "@type": "HowToTool", name: "Chrome with the LoomLess Studio extension" }],
        step: [
          {
            "@type": "HowToStep",
            position: 1,
            name: "Install the extension",
            text: "Add LoomLess Studio to Chrome from the Chrome Web Store. There is no account to create.",
          },
          {
            "@type": "HowToStep",
            position: 2,
            name: "Pick a capture mode",
            text: "Choose screen only, screen with microphone, screen with the camera bubble, or all three, then start from the extension popup.",
          },
          {
            "@type": "HowToStep",
            position: 3,
            name: "Record and annotate",
            text: "Use the floating controls to pause, resume or stop, and draw on the page with the annotation toolbar while the recording continues.",
          },
          {
            "@type": "HowToStep",
            position: 4,
            name: "Edit and export locally",
            text: "Trim the start and end, crop to the area that matters, set the playback speed, then export a WebM or MP4 file to your own disk.",
          },
        ],
      },
    ],
  };

  return (
    <html lang="en">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} ${serif.variable}`}
      >
        <ApertureBackground />
        <SiteNav />
        {children}
        <SiteFooter />
        <JsonLd data={graph} />
      </body>
    </html>
  );
}
