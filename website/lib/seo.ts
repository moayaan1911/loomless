/**
 * One place for everything the outside world is told about LoomLess: the
 * tagline, the keywords, the link map and the structured data inputs. A crawler,
 * an answer engine and a social card all read from here, so the copy can never
 * drift apart across the page, the metadata and the markup.
 */

export const SITE = {
  name: "LoomLess",
  tagline: "Screen recording that never leaves your device",
  description:
    "Free local-first screen recorder for Chrome. Record your screen, window or tab with camera and mic, annotate while you record, then trim, crop and export in the browser. No account, no cloud upload, no watermark.",
  summary:
    "LoomLess is a free, open-source screen recorder that runs entirely on your own machine. The Chrome extension captures your screen, a window or a single tab, optionally with a webcam bubble and microphone, shows floating pause and stop controls on the page you are recording, and writes the file straight to your disk after a browser-side trim, crop and speed pass. There is no account, no upload step and no watermark.",
  keywords: [
    "free screen recorder",
    "chrome screen recorder",
    "screen recorder extension",
    "screen recorder without sign up",
    "screen recorder without watermark",
    "local screen recorder",
    "private screen recorder",
    "screen recorder with editor",
    "screen recorder no cloud",
    "loom alternative",
    "free loom alternative",
    "webcam overlay screen recorder",
    "record screen and mic",
    "screen recorder for mac chrome",
    "open source screen recorder",
    "loomless",
  ],
  applicationCategory: "MultimediaApplication",
  license: "https://github.com/moayaan1911/loomless/blob/main/LICENSE",
  author: {
    name: "MD Ayaan Siddiqui",
    alternateName: "moayaan.eth",
    url: "https://moayaan.com",
    sameAs: [
      "https://github.com/moayaan1911",
      "https://www.linkedin.com/in/ayaaneth",
      "https://x.com/moayaan1911",
    ],
  },
} as const;

export const LINKS = {
  studio:
    "https://chromewebstore.google.com/detail/loomless/hpblkhdjmbiokmnemdmccpppjeoddecj",
  repo: "https://github.com/moayaan1911/loomless",
  releases: "https://github.com/moayaan1911/loomless/releases/latest",
  desktopLegacy:
    "https://github.com/moayaan1911/loomless/releases/download/v1.0.0/LoomLess_1.0.0_aarch64.dmg",
  privacy: "/loomless-studio-privacy-policy",
  faq: "/faq",
  free: "/free-screen-recorder",
  chrome: "/chrome-screen-recorder",
  mac: "/screen-recorder-for-mac",
  author: "https://moayaan.com",
  donate: "https://moayaan.com/donate",
  x: "https://x.com/moayaan1911",
  peerlist:
    "https://peerlist.io/ayaaneth/project/loomless--screen-recorder-for-mac--chrome",
} as const;

/** Absolute origin, used by metadata, the sitemap and the robots file. */
export function siteUrl(): string {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://loomless.fun";
}

/** Absolute URL for a path, so every reference in the markup is fully qualified. */
export function absolute(path = "/"): string {
  return new URL(path, siteUrl()).toString();
}
