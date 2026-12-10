import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Chrome, ArrowRight, FolderOpen, ShieldCheck, Volume2 } from "lucide-react";

import JsonLd from "@/components/json-ld";
import { LINKS, SITE, absolute, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Screen recorder for Mac",
  description:
    "Record your Mac screen with LoomLess in Chrome: no separate app to install, no upload, no account. Local capture, camera bubble, annotation and a built-in editor.",
  alternates: { canonical: "/screen-recorder-for-mac" },
  openGraph: {
    title: `Screen recorder for Mac | ${SITE.name}`,
    description:
      "Use Chrome as your Mac screen recorder. LoomLess captures locally, edits locally and exports a file you already own.",
    url: "/screen-recorder-for-mac",
  },
};

export default function ScreenRecorderForMacPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl()}/screen-recorder-for-mac#page`,
        url: absolute("/screen-recorder-for-mac"),
        name: "Screen recorder for Mac",
        description:
          "How to record a Mac screen with the LoomLess Chrome extension, with no desktop app required and no cloud upload.",
        isPartOf: { "@id": `${siteUrl()}/#website` },
        about: { "@id": `${siteUrl()}/#studio` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl()}/screen-recorder-for-mac#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
          {
            "@type": "ListItem",
            position: 2,
            name: "Screen recorder for Mac",
            item: absolute("/screen-recorder-for-mac"),
          },
        ],
      },
    ],
  };

  return (
    <main>
      <JsonLd data={graph} />

      <section className="band">
        <div className="shell">
          <span className="eyebrow">Screen recorder for Mac</span>
          <h1 className="display-xl" style={{ marginTop: "1.2rem", maxWidth: "22ch" }}>
            Record your Mac without installing a recorder.
          </h1>
          <p className="lede" style={{ marginTop: "1.8rem" }}>
            On macOS, Chrome is already the app you record in most often, so
            LoomLess lives there. Add the extension, record the screen, a window
            or a single tab, annotate while the take runs, and export the file
            to your own disk. No app bundle, no installer, no permission dance
            you have to repeat for every update.
          </p>

          <div className="actions" style={{ marginTop: "2.4rem" }}>
            <Link
              href={LINKS.studio}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              <Chrome size={16} />
              Add to Chrome on your Mac
            </Link>
            <Link href="#desktop" className="btn btn-text">
              What about the old Mac app?
              <ArrowRight size={16} className="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell feature-band">
          <div>
            <h2 className="display-md">What recording on a Mac looks like</h2>
            <ul className="spec-list" style={{ marginTop: "1.6rem", fontSize: "1.02rem" }}>
              <li>
                <ShieldCheck size={17} aria-hidden="true" />
                macOS asks once for screen recording access for Chrome, then remembers it
              </li>
              <li>
                <Volume2 size={17} aria-hidden="true" />
                Record your microphone, and system audio where macOS allows it
              </li>
              <li>
                <FolderOpen size={17} aria-hidden="true" />
                Export lands in your Downloads folder as a WebM or MP4 file you already own
              </li>
            </ul>
            <p className="lede" style={{ marginTop: "1.6rem" }}>
              Because the encoder is the browser's own, a Mac with hardware video
              decoding handles long takes comfortably. Nothing is re-uploaded,
              re-downloaded or transcoded on a server somewhere.
            </p>
          </div>

          <figure style={{ margin: 0 }}>
            <div className="shot">
              <Image
                src="/opt/studio-1.webp"
                alt="LoomLess Studio capture options while recording a Mac screen in Chrome"
                width={1600}
                height={960}
              />
            </div>
            <figcaption className="shot-caption">Screen, window or tab</figcaption>
          </figure>
        </div>
      </section>

      <section className="band" id="desktop">
        <div className="shell">
          <span className="eyebrow">Straight answer</span>
          <h2 className="display-md" style={{ marginTop: "1rem", maxWidth: "26ch" }}>
            The macOS desktop build is retired, and we would rather say so.
          </h2>
          <p className="lede" style={{ marginTop: "1.2rem" }}>
            A v1.0.0 macOS app was released and is still available in the{" "}
            <Link href={LINKS.releases} className="text-link" target="_blank" rel="noopener noreferrer">
              GitHub releases
            </Link>
            , but it is not developed, built or supported any more. Keeping a dead
            download button on a website is how projects waste your afternoon, so
            this one points you at the extension instead. If you want the
            recorder-only desktop build for reference, the release page still has
            it, unmaintained and clearly labelled.
          </p>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2 className="display-md">Related reading</h2>
          <p className="lede" style={{ marginTop: "1.1rem" }}>
            The{" "}
            <Link href={LINKS.chrome} className="text-link">
              Chrome recorder page
            </Link>{" "}
            goes deeper on the capture and editor surfaces, and the{" "}
            <Link href={LINKS.free} className="text-link">
              free screen recorder page
            </Link>{" "}
            explains what is included at no cost.{" "}
            <Link href={LINKS.faq} className="text-link">
              Questions
            </Link>{" "}
            has the rest.
          </p>
        </div>
      </section>
    </main>
  );
}
