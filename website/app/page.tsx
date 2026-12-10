import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Chrome,
  Crop,
  Gauge,
  Github,
  Mic,
  MonitorUp,
  MousePointer2,
  PenLine,
  ShieldCheck,
  WifiOff,
} from "lucide-react";

import { FAQ } from "@/lib/faq";
import { LINKS, SITE } from "@/lib/seo";

export const metadata: Metadata = {
  title: `${SITE.name}: free local screen recorder for Chrome`,
  description: SITE.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: `${SITE.name}: free local screen recorder for Chrome`,
    description: SITE.description,
    url: "/",
  },
};

const STEPS = [
  {
    num: "01",
    title: "Install, then hit record",
    body: "Add LoomLess to Chrome and open it from the toolbar. No account, no dashboard, no email confirmation waiting in a tab somewhere.",
  },
  {
    num: "02",
    title: "Choose what gets captured",
    body: "Whole screen, one window, or a single tab. Layer in the camera bubble and your microphone only when the recording needs them.",
  },
  {
    num: "03",
    title: "Stay on the page you are recording",
    body: "Pause, resume and stop from a floating control that follows you across tabs. Draw on the screen with the pen, arrow, box or highlight tool while the take keeps running.",
  },
  {
    num: "04",
    title: "Trim, crop, export, done",
    body: "Cut the dead air, crop to the part that matters, set the speed, then write a WebM or MP4 file straight to your own disk. Nothing was uploaded at any point.",
  },
];

const COMPARE = [
  { label: "Price", us: "Free, MIT licensed", them: "Free tier, then a subscription" },
  { label: "Where the video goes", us: "Stays on your machine", them: "Uploaded to their cloud" },
  { label: "Account", us: "None. Ever.", them: "Required to view your own recordings" },
  { label: "Recording length", us: "Limited only by your disk", them: "Time-capped on the free plan" },
  { label: "Watermark", us: "Never", them: "On the free plan" },
  { label: "Editing", us: "Trim, crop and speed in the extension", them: "Often behind the paid tier" },
  { label: "Source code", us: "Public on GitHub", them: "Closed" },
  { label: "Analytics on the site", us: "None, and no cookies either", them: "Product analytics and session replay" },
];

const PRIVACY_POINTS = [
  "Capture, edit and export all run locally in the browser",
  "No LoomLess server ever receives your recording",
  "No account, no email, no profile held about you",
  "No analytics, no telemetry, no tracking cookies",
  "Open source under MIT, so the claim is checkable",
];

export default function HomePage() {
  const faqPreview = FAQ.slice(0, 5);

  return (
    <main>
      {/* Hero: the headline is the design, the demo runs beside it. */}
      <section className="band" id="top">
        <div className="shell hero-grid">
          <div className="hero-copy">
            <span className="eyebrow reveal">Local-first screen recorder for Chrome</span>

            <h1 className="display-xl reveal" style={{ marginTop: "1.6rem" }}>
              <span className="hero-line">
                <span>Record anything.</span>
              </span>
              <span className="hero-line">
                <span>
                  Keep <span className="serif grad-text">everything</span>.
                </span>
              </span>
            </h1>

            <p className="lede reveal" style={{ marginTop: "1.9rem" }}>
              LoomLess captures your screen, a window or a single tab in Chrome,
              with your camera and microphone if you want them. It trims, crops
              and exports on your own machine. No account, no upload, no
              watermark, no time limit.
            </p>

            <div className="actions reveal" style={{ marginTop: "2.4rem" }}>
              <Link
                href={LINKS.studio}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid"
              >
                <Chrome size={16} />
                Add to Chrome, it is free
              </Link>
              <Link href="#how" className="btn btn-text">
                See how a recording goes
                <ArrowRight size={16} className="arrow" />
              </Link>
            </div>

            <div
              className="reveal"
              style={{
                marginTop: "2.6rem",
                display: "flex",
                flexWrap: "wrap",
                gap: "1.8rem",
                color: "var(--faint)",
                fontFamily: "var(--font-mono), monospace",
                fontSize: "0.72rem",
                letterSpacing: "0.18em",
                textTransform: "uppercase",
              }}
            >
              <span>MIT licensed</span>
              <span>Manifest V3</span>
              <span>No cookies, no analytics</span>
              <span>Works on Mac inside Chrome</span>
            </div>
          </div>

          <div className="hero-media reveal reveal-slow">
            <div className="demo-shot">
              <video
                src="/opt/demo.mp4"
                poster="/opt/demo-poster.webp"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                aria-label="Short tour of LoomLess recording, annotating, editing and exporting in Chrome"
              />
            </div>
            <p className="shot-caption">A 12 second tour: record, annotate, edit, export</p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="band" id="how">
        <div className="shell">
          <span className="eyebrow reveal">How it goes</span>
          <h2 className="display-lg reveal" style={{ marginTop: "1.2rem", maxWidth: "22ch" }}>
            Four steps between you and a finished file.
          </h2>

          <div className="steps" style={{ marginTop: "3.4rem" }}>
            {STEPS.map((step) => (
              <div key={step.num} className="reveal">
                <span className="step-num">{step.num}</span>
                <h3 className="step-title">{step.title}</h3>
                <p className="step-body">{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capture */}
      <section className="band">
        <div className="shell feature-band">
          <div className="reveal">
            <span className="eyebrow">Capture</span>
            <h2 className="display-md" style={{ marginTop: "1rem" }}>
              Screen, window, tab. Your call, every time.
            </h2>
            <p className="lede" style={{ marginTop: "1.1rem" }}>
              Recording a bug means capturing one tab. Recording a walkthrough
              means the whole screen with your voice over it. Same extension,
              one menu apart.
            </p>
            <ul className="spec-list" style={{ marginTop: "1.8rem" }}>
              <li>
                <MonitorUp size={17} aria-hidden="true" />
                Entire screen, a single window, or one browser tab
              </li>
              <li>
                <Mic size={17} aria-hidden="true" />
                Microphone narration on its own or alongside system audio
              </li>
              <li>
                <Camera size={17} aria-hidden="true" />
                Webcam bubble you can drag into place before you start
              </li>
            </ul>
          </div>

          <figure className="reveal reveal-slow" style={{ margin: 0 }}>
            <div className="shot">
              <Image
                src="/opt/studio-1.webp"
                alt="LoomLess Studio recording modes for screen, window and tab capture"
                width={1600}
                height={960}
                priority
              />
            </div>
            <figcaption className="shot-caption">Capture modes</figcaption>
          </figure>
        </div>
      </section>

      {/* Annotate and control */}
      <section className="band">
        <div className="shell feature-band">
          <figure className="reveal reveal-slow" style={{ margin: 0, order: 2 }}>
            <div className="shot">
              <Image
                src="/opt/studio-2.webp"
                alt="Floating recording controls and the annotation toolbar drawn over a live page"
                width={1400}
                height={875}
              />
            </div>
            <figcaption className="shot-caption">Floating controls and annotation</figcaption>
          </figure>

          <div className="reveal" style={{ order: 1 }}>
            <span className="eyebrow">While recording</span>
            <h2 className="display-md" style={{ marginTop: "1rem" }}>
              Draw on the screen without leaving the take.
            </h2>
            <p className="lede" style={{ marginTop: "1.1rem" }}>
              The floating control keeps pause and stop one click away on
              whatever page you are on, and the annotation toolbar lets you
              circle the exact thing you are talking about as it happens.
            </p>
            <ul className="spec-list" style={{ marginTop: "1.8rem" }}>
              <li>
                <MousePointer2 size={17} aria-hidden="true" />
                Pause, resume and stop from a draggable control that follows page to page
              </li>
              <li>
                <PenLine size={17} aria-hidden="true" />
                Pen, arrow, rectangle, highlight, text and eraser with five colours and three widths
              </li>
              <li>
                <ShieldCheck size={17} aria-hidden="true" />
                Annotations are drawn by the extension, not injected into the page you record
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Editor */}
      <section className="band">
        <div className="shell feature-band">
          <div className="reveal">
            <span className="eyebrow">Editor</span>
            <h2 className="display-md" style={{ marginTop: "1rem" }}>
              The boring parts get cut before the file exists.
            </h2>
            <p className="lede" style={{ marginTop: "1.1rem" }}>
              Trim the setup, crop to the region that matters, speed up the slow
              parts, then export. It all runs in the same tab that recorded the
              take, so there is no upload step in the middle of your edit.
            </p>
            <ul className="spec-list" style={{ marginTop: "1.8rem" }}>
              <li>
                <Crop size={17} aria-hidden="true" />
                Trim start and end, then crop to any rectangle
              </li>
              <li>
                <Gauge size={17} aria-hidden="true" />
                Playback speed from 0.5x to 2x
              </li>
              <li>
                <WifiOff size={17} aria-hidden="true" />
                Export WebM or MP4 locally, with no size cap from us
              </li>
            </ul>
          </div>

          <figure className="reveal reveal-slow" style={{ margin: 0 }}>
            <div className="shot">
              <Image
                src="/opt/studio-3.webp"
                alt="LoomLess built-in editor with trim, crop and speed controls"
                width={1400}
                height={875}
              />
            </div>
            <figcaption className="shot-caption">Built-in editor</figcaption>
          </figure>
        </div>
      </section>

      {/* Comparison */}
      <section className="band" id="compare">
        <div className="shell">
          <span className="eyebrow reveal">Why not just use Loom</span>
          <h2 className="display-lg reveal" style={{ marginTop: "1.2rem", maxWidth: "24ch" }}>
            Local first is not a feature. It is the whole product.
          </h2>

          <div className="reveal" style={{ marginTop: "2.8rem", overflowX: "auto" }}>
            <table className="compare">
              <thead>
                <tr>
                  <th scope="col">&nbsp;</th>
                  <th scope="col">LoomLess</th>
                  <th scope="col">Typical cloud recorder</th>
                </tr>
              </thead>
              <tbody>
                {COMPARE.map((row) => (
                  <tr key={row.label}>
                    <th scope="row" style={{ fontWeight: 500, textAlign: "left" }}>
                      {row.label}
                    </th>
                    <td className="us">{row.us}</td>
                    <td className="them">{row.them}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Privacy */}
      <section className="band">
        <div className="shell feature-band">
          <div className="reveal">
            <span className="eyebrow">The promise, spelled out</span>
            <h2 className="display-lg" style={{ marginTop: "1.1rem", maxWidth: "18ch" }}>
              Your video never leaves your device.
            </h2>
            <p className="lede" style={{ marginTop: "1.2rem" }}>
              That sentence is the product spec, not a slogan. Everything below
              is verifiable in the source on GitHub.
            </p>
          </div>

          <ul className="spec-list reveal reveal-slow" style={{ fontSize: "1.02rem" }}>
            {PRIVACY_POINTS.map((point) => (
              <li key={point}>
                <ShieldCheck size={17} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Desktop honesty */}
      <section className="band-tight">
        <div className="shell">
          <p className="small-note reveal" style={{ maxWidth: "70ch" }}>
            <strong style={{ color: "var(--fg)" }}>About the Mac desktop app:</strong>{" "}
            a v1.0.0 build of LoomLess Studio for macOS exists in the{" "}
            <Link href={LINKS.releases} className="text-link" target="_blank" rel="noopener noreferrer">
              GitHub releases
            </Link>{" "}
            for reference, but it is no longer developed, built or supported. All
            current work ships in the Chrome extension, which records on a Mac
            just as well without a separate download.
          </p>
        </div>
      </section>

      {/* FAQ preview */}
      <section className="band" id="faq">
        <div className="shell">
          <span className="eyebrow reveal">Questions</span>
          <h2 className="display-lg reveal" style={{ marginTop: "1.2rem" }}>
            The short answers.
          </h2>

          <div className="faq-list" style={{ marginTop: "2.6rem" }}>
            {faqPreview.map((item, index) => (
              <details key={item.question} className="faq-item reveal" open={index === 0}>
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

          <div className="reveal" style={{ marginTop: "2rem" }}>
            <Link href={LINKS.faq} className="btn btn-text">
              All the questions, in one place
              <ArrowRight size={16} className="arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Close */}
      <section className="band">
        <div className="shell" style={{ textAlign: "center" }}>
          <h2 className="display-lg reveal" style={{ margin: "0 auto", maxWidth: "20ch" }}>
            Install once, then record like nobody is watching.
          </h2>
          <p className="lede reveal" style={{ margin: "1.4rem auto 0" }}>
            Free, open source, and it stays on your machine whether you record
            for ten seconds or ten hours.
          </p>

          <div
            className="reveal"
            style={{ marginTop: "2.4rem", display: "flex", justifyContent: "center", flexWrap: "wrap", gap: "1.4rem" }}
          >
            <Link
              href={LINKS.studio}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-solid"
            >
              <Chrome size={16} />
              Add LoomLess to Chrome
            </Link>
            <Link
              href={LINKS.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-text"
            >
              <Github size={16} />
              Read the source on GitHub
            </Link>
          </div>

          <div className="reveal" style={{ marginTop: "2.6rem" }}>
            <a
              href={LINKS.peerlist}
              target="_blank"
              rel="noopener noreferrer"
              style={{ display: "inline-flex" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://peerlist.io/api/v1/projects/embed/PRJHGNQ67R6NJRLLM38BOGGONDD8JQ?showUpvote=true&theme=dark"
                alt="LoomLess on Peerlist"
                height={64}
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
