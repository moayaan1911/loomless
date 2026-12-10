import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Chrome, ArrowRight, Mic, MonitorUp, PenLine, Scissors } from "lucide-react";

import JsonLd from "@/components/json-ld";
import { LINKS, SITE, absolute, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Chrome screen recorder with a built-in editor",
  description:
    "Install the LoomLess Chrome screen recorder: record your screen, a window or a tab with camera and mic, annotate live, then trim, crop and export locally. No upload, no account.",
  alternates: { canonical: "/chrome-screen-recorder" },
  openGraph: {
    title: `Chrome screen recorder with a built-in editor | ${SITE.name}`,
    description:
      "A Manifest V3 screen recorder for Chrome that keeps the whole capture and edit loop on your machine.",
    url: "/chrome-screen-recorder",
  },
};

const FEATURES = [
  {
    icon: MonitorUp,
    title: "Capture the right surface",
    body: "Whole screen, one window, or one tab. Pick per recording instead of setting a global default and living with it.",
  },
  {
    icon: Mic,
    title: "Camera and mic, optional",
    body: "Add a draggable webcam bubble and microphone narration when the take needs a face or a voice, and leave both off when it does not.",
  },
  {
    icon: PenLine,
    title: "Annotate during the take",
    body: "Pen, arrow, rectangle, highlight, text and eraser, drawn over the page as you record, with an undo and a clear button when a mark lands wrong.",
  },
  {
    icon: Scissors,
    title: "Edit before you export",
    body: "Trim the start and the end, crop to the region worth watching, and set the speed between 0.5x and 2x, all inside the extension.",
  },
];

export default function ChromeScreenRecorderPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl()}/chrome-screen-recorder#page`,
        url: absolute("/chrome-screen-recorder"),
        name: "Chrome screen recorder with a built-in editor",
        description:
          "A Manifest V3 Chrome screen recorder with camera overlay, on-page annotation and local trim, crop and export.",
        isPartOf: { "@id": `${siteUrl()}/#website` },
        about: { "@id": `${siteUrl()}/#studio` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl()}/chrome-screen-recorder#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
          {
            "@type": "ListItem",
            position: 2,
            name: "Chrome screen recorder",
            item: absolute("/chrome-screen-recorder"),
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
          <span className="eyebrow">Chrome screen recorder</span>
          <h1 className="display-xl" style={{ marginTop: "1.2rem", maxWidth: "22ch" }}>
            A recorder built for the browser you already live in.
          </h1>
          <p className="lede" style={{ marginTop: "1.8rem" }}>
            LoomLess is a Manifest V3 extension, so the recorder, the annotation
            tools and the editor all run inside Chrome. Nothing needs installing
            outside the browser, nothing needs an account, and nothing leaves
            your machine when you hit stop.
          </p>

          <div className="actions" style={{ marginTop: "2.4rem" }}>
            <Link
              href={LINKS.studio}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              <Chrome size={16} />
              Add to Chrome
            </Link>
            <Link href={LINKS.faq} className="btn btn-text">
              Read the questions first
              <ArrowRight size={16} className="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <span className="eyebrow">Inside the extension</span>
          <div className="steps" style={{ marginTop: "3rem" }}>
            {FEATURES.map((feature) => (
              <div key={feature.title} className="reveal">
                <feature.icon size={22} color="#8b86ff" aria-hidden="true" />
                <h2 className="step-title" style={{ marginTop: "1rem" }}>
                  {feature.title}
                </h2>
                <p className="step-body">{feature.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell feature-band">
          <figure style={{ margin: 0 }}>
            <div className="shot">
              <Image
                src="/opt/studio-2.webp"
                alt="LoomLess recording controls and annotation toolbar over a live page in Chrome"
                width={1400}
                height={875}
              />
            </div>
            <figcaption className="shot-caption">Live annotation in Chrome</figcaption>
          </figure>

          <div>
            <h2 className="display-md">The controls follow you</h2>
            <p className="lede" style={{ marginTop: "1.1rem" }}>
              The floating control sits on top of whatever you are recording, so
              pausing to think does not mean switching tabs and breaking the
              take. Stop, pause and resume are one click away for the whole
              session.
            </p>
            <ul className="spec-list" style={{ marginTop: "1.6rem" }}>
              <li>Draggable, so it never covers the thing you are demonstrating</li>
              <li>Survives page navigation while recording continues</li>
              <li>Never reads the content of the page it sits on</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2 className="display-md">Related reading</h2>
          <p className="lede" style={{ marginTop: "1.1rem" }}>
            See the{" "}
            <Link href={LINKS.free} className="text-link">
              free screen recorder page
            </Link>{" "}
            for what free actually covers, the{" "}
            <Link href={LINKS.mac} className="text-link">
              Mac page
            </Link>{" "}
            for the macOS workflow.
          </p>
        </div>
      </section>
    </main>
  );
}
