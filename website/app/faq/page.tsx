import type { Metadata } from "next";
import Link from "next/link";

import JsonLd from "@/components/json-ld";
import { FAQ } from "@/lib/faq";
import { LINKS, SITE, absolute, siteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "What LoomLess is, whether anything is uploaded, how long you can record, what the extension asks permission for, and why the macOS build is no longer maintained.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `Questions | ${SITE.name}`,
    description:
      "Straight answers about recording locally in Chrome: uploads, accounts, permissions, recording length and the retired macOS build.",
    url: "/faq",
  },
};

export default function FaqPage() {
  const all = FAQ;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "FAQPage",
        "@id": `${siteUrl()}/faq#faq`,
        mainEntity: all.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: { "@type": "Answer", text: item.answer },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteUrl()}/faq#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteUrl() },
          { "@type": "ListItem", position: 2, name: "Questions", item: absolute("/faq") },
        ],
      },
    ],
  };

  return (
    <main>
      <JsonLd data={graph} />

      <section className="band">
        <div className="shell">
          <span className="eyebrow">Questions</span>
          <h1 className="display-xl" style={{ marginTop: "1.2rem", maxWidth: "20ch" }}>
            Everything people ask before installing.
          </h1>
          <p className="lede" style={{ marginTop: "1.6rem" }}>
            Every answer below is also on the page as visible text, which is the
            point: a question that promises an answer the page does not show is
            not worth marking up.
          </p>
        </div>
      </section>

      <section className="band-tight">
        <div className="shell">
          <span className="eyebrow">LoomLess Studio, the recorder</span>
          <div className="faq-list" style={{ marginTop: "2rem" }}>
            {FAQ.map((item, index) => (
              <details key={item.question} className="faq-item" open={index === 0}>
                <summary>
                  <span className="mark" aria-hidden="true">
                    +
                  </span>
                  {item.question}
                </summary>
                <p className="faq-answer">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="shell">
          <h2 className="display-md">Still deciding?</h2>
          <p className="lede" style={{ marginTop: "1.1rem" }}>
            Read the{" "}
            <Link href={LINKS.privacy} className="text-link">
              privacy policy
            </Link>{" "}
            for the exact permission list, or look at the{" "}
            <Link href={LINKS.repo} className="text-link" target="_blank" rel="noopener noreferrer">
              source on GitHub
            </Link>{" "}
            and check the claim yourself.
          </p>
        </div>
      </section>
    </main>
  );
}
