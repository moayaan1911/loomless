import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Chrome, ArrowRight, CircleSlash, HardDrive, ShieldCheck, Wallet } from "lucide-react";

import JsonLd from "@/components/json-ld";
import { LINKS, SITE, absolute, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Free screen recorder, no catch",
  description:
    "A genuinely free screen recorder for Chrome: no subscription, no watermark, no recording cap and no upload. Record, trim and export locally in the browser.",
  alternates: { canonical: "/free-screen-recorder" },
  openGraph: {
    title: `Free screen recorder, no catch | ${SITE.name}`,
    description:
      "Free means free here: MIT licensed, no paid tier, no watermark and no cloud upload. Just a local recording workflow in Chrome.",
    url: "/free-screen-recorder",
  },
};

const CLAIMS = [
  {
    icon: Wallet,
    title: "Free is the licence, not a trial",
    body: "LoomLess is MIT licensed and open source. There is no paid tier waiting behind a recording limit, and no upgrade prompt inside the extension.",
  },
  {
    icon: CircleSlash,
    title: "No watermark, and none added later",
    body: "The file you export is the file you recorded. Nothing is stamped into it, and no account is required to get the clean version.",
  },
  {
    icon: HardDrive,
    title: "No cap on how long you can record",
    body: "There is no timer in the extension. The only limit is the free space on your own disk, because the recording is assembled locally.",
  },
  {
    icon: ShieldCheck,
    title: "No upload, so there is nothing to leak",
    body: "Capture and export both happen in the browser. Nothing is sent to us, which means there is no LoomLess copy of your screen anywhere.",
  },
];

export default function FreeScreenRecorderPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl()}/free-screen-recorder#page`,
        url: absolute("/free-screen-recorder"),
        name: "Free screen recorder, no catch",
        description:
          "A free Chrome screen recorder with no subscription, watermark, recording cap or upload.",
        isPartOf: { "@id": `${siteUrl()}/#website` },
        about: { "@id": `${siteUrl()}/#studio` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl()}/free-screen-recorder#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
          {
            "@type": "ListItem",
            position: 2,
            name: "Free screen recorder",
            item: absolute("/free-screen-recorder"),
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
          <span className="eyebrow">Free screen recorder</span>
          <h1 className="display-xl" style={{ marginTop: "1.2rem", maxWidth: "22ch" }}>
            Free here means <span className="serif grad-text">actually free</span>.
          </h1>
          <p className="lede" style={{ marginTop: "1.8rem" }}>
            Most free screen recorders are a funnel: record for five minutes,
            then meet a paywall, a watermark or an account wall. LoomLess is the
            opposite arrangement. The whole thing is open source, everything
            runs on your machine, and nobody is waiting to upsell you at the end
            of the recording.
          </p>

          <div className="actions" style={{ marginTop: "2.4rem" }}>
            <Link
              href={LINKS.studio}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              <Chrome size={16} />
              Add to Chrome free
            </Link>
            <Link href={LINKS.repo} target="_blank" rel="noopener noreferrer" className="btn btn-text">
              Read the licence on GitHub
              <ArrowRight size={16} className="arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <span className="eyebrow">What free should mean</span>
          <div className="steps" style={{ marginTop: "3rem" }}>
            {CLAIMS.map((claim) => (
              <div key={claim.title} className="reveal">
                <claim.icon size={22} color="#8b86ff" aria-hidden="true" />
                <h2 className="step-title" style={{ marginTop: "1rem" }}>
                  {claim.title}
                </h2>
                <p className="step-body">{claim.body}</p>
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
                src="/opt/studio-4.webp"
                alt="LoomLess Studio extension interface in Chrome"
                width={1280}
                height={800}
              />
            </div>
            <figcaption className="shot-caption">The whole product, in one popup</figcaption>
          </figure>

          <div>
            <h2 className="display-md">What you get for zero</h2>
            <ul className="spec-list" style={{ marginTop: "1.6rem" }}>
              <li>Screen, window or tab capture with optional camera and mic</li>
              <li>On-page annotation while recording</li>
              <li>Trim, crop and speed editing in the same flow</li>
              <li>WebM and MP4 export straight to your disk</li>
              <li>No account to create and nothing to log into</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2 className="display-md">Keep reading</h2>
          <p className="lede" style={{ marginTop: "1.1rem" }}>
            The{" "}
            <Link href={LINKS.chrome} className="text-link">
              Chrome recorder page
            </Link>{" "}
            covers the browser workflow in detail, the{" "}
            <Link href={LINKS.mac} className="text-link">
              Mac page
            </Link>{" "}
            explains how this works on a Mac, and the{" "}
            <Link href={LINKS.faq} className="text-link">
              questions page
            </Link>{" "}
            has the short answers.
          </p>
        </div>
      </section>
    </main>
  );
}
