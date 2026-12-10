import type { Metadata } from "next";
import Link from "next/link";

import JsonLd from "@/components/json-ld";
import { LINKS, SITE, absolute, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "The LoomLess privacy policy: what is collected (nothing), which permissions the extension requests, and how local storage is used.",
  alternates: { canonical: "/loomless-studio-privacy-policy" },
  openGraph: {
    title: `Privacy policy | ${SITE.name}`,
    description:
      "No accounts, no uploads, no analytics. The full permission list and data handling for LoomLess Studio.",
    url: "/loomless-studio-privacy-policy",
  },
};

type Section = {
  title: string;
  bullets: string[];
  footer?: string;
};

const STUDIO: Section[] = [
  {
    title: "Core privacy principle",
    bullets: [
      "No account, signup, or login required",
      "Recordings are never uploaded to any server",
      "No browsing activity tracking or analytics",
      "No collection or sale of personal data",
    ],
  },
  {
    title: "How recordings work",
    bullets: [
      "Screen, camera, and mic capture run locally via browser APIs",
      "Recordings stored temporarily on your device for editing",
      "Trim, crop, speed, and export happen entirely in your browser",
      "Final video files are saved only by you, to your device",
    ],
  },
  {
    title: "Local storage",
    bullets: [
      "Temporary storage used only to move from recording to editing",
      "Never shared, never used for analytics or profiling",
    ],
  },
  {
    title: "Permissions, and why each one exists",
    bullets: [
      "tabs and activeTab: open and coordinate the recorder and editor tabs",
      "scripting: inject the floating controls on the page you are recording",
      "Host permissions: only so those controls appear where you are recording",
      "None of these read your page content or your browsing history",
    ],
  },
  {
    title: "Camera and microphone",
    bullets: [
      "Only accessed when you choose a camera or mic recording mode",
      "Data processed locally, never sent anywhere",
    ],
  },
  {
    title: "Floating controls",
    bullets: [
      "Pause, resume, and stop buttons shown during recording",
      "Purely functional: no page content is inspected or stored",
    ],
  },
  {
    title: "Cookies and analytics",
    bullets: ["No cookies, no third-party analytics, no trackers"],
  },
  {
    title: "Children's privacy",
    bullets: ["No personal data knowingly collected from anyone"],
  },
  {
    title: "Policy changes",
    bullets: ["Updated when the extension materially changes"],
  },
  {
    title: "Contact",
    bullets: ["Reach out at moayaan.com or moayaan.eth@gmail.com"],
  },
];

function PolicyBlock({ heading, sections }: { heading: string; sections: Section[] }) {
  return (
    <section className="band-tight">
      <div className="shell">
        <h2 className="display-md">{heading}</h2>
        <div style={{ marginTop: "2.2rem", display: "grid", gap: "2rem" }}>
          {sections.map((section) => (
            <div key={section.title}>
              <h3 style={{ fontSize: "1.12rem", letterSpacing: "-0.02em" }}>{section.title}</h3>
              <ul className="spec-list" style={{ marginTop: "0.9rem" }}>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
              {section.footer ? (
                <p className="small-note" style={{ marginTop: "0.6rem" }}>
                  {section.footer}
                </p>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function PrivacyPolicyPage() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${siteUrl()}/loomless-studio-privacy-policy#page`,
        url: absolute("/loomless-studio-privacy-policy"),
        name: "LoomLess privacy policy",
        description:
          "Privacy policy covering LoomLess Studio: no accounts, no uploads, no analytics.",
        isPartOf: { "@id": `${siteUrl()}/#website` },
        dateModified: "2026-05-06",
        publisher: { "@id": `${siteUrl()}/#organization` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl()}/loomless-studio-privacy-policy#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
          {
            "@type": "ListItem",
            position: 2,
            name: "Privacy policy",
            item: absolute("/loomless-studio-privacy-policy"),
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
          <span className="eyebrow">Privacy policy</span>
          <h1 className="display-lg" style={{ marginTop: "1.2rem", maxWidth: "24ch" }}>
            Nothing is collected, so there is nothing to leak.
          </h1>
          <p className="lede" style={{ marginTop: "1.4rem" }}>
            This policy covers the LoomLess Studio extension. Last updated 6 May
            2026.
          </p>
        </div>
      </section>

      <div className="shell">
        <hr className="section-divider" />
      </div>

      <PolicyBlock heading="LoomLess Studio" sections={STUDIO} />

      <section className="band">
        <div className="shell">
          <p className="lede">
            Questions about any of this go to{" "}
            <Link href={LINKS.author} className="text-link" target="_blank" rel="noopener noreferrer">
              moayaan.com
            </Link>
            , and the code that backs every claim is in the{" "}
            <Link href={LINKS.repo} className="text-link" target="_blank" rel="noopener noreferrer">
              public repository
            </Link>
            .
          </p>
        </div>
      </section>
    </main>
  );
}
