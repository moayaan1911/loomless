/**
 * The questions on /faq and the FAQPage markup are generated from this one
 * array. A FAQPage that marks up answers the page does not show is a penalty,
 * so the answers here are rendered as visible text on that page.
 */

export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ: FaqItem[] = [
  {
    question: "What is LoomLess?",
    answer:
      "LoomLess is a free, open-source screen recorder that runs in Chrome. It captures your screen, a single window or one browser tab, optionally with a webcam bubble and your microphone, and it includes a built-in editor for trimming, cropping and changing playback speed before you export. Everything happens on your own machine.",
  },
  {
    question: "Does LoomLess upload my recordings anywhere?",
    answer:
      "No. There is no upload step in the product. The capture, the edit pass and the export all run locally in your browser, and the finished file is written to your own disk. There is no LoomLess server holding your video and no cloud account behind it.",
  },
  {
    question: "Is LoomLess really free?",
    answer:
      "Yes. LoomLess is free and open source under the MIT licence. There are no paid tiers, no recording time limit, no watermark and no feature held back behind a subscription. Donations are welcome but never required.",
  },
  {
    question: "Do I need to create an account?",
    answer:
      "No account, no email and no sign-up of any kind. You install the extension and start recording. There is nothing to log into, so there is no profile of you to breach.",
  },
  {
    question: "How long can I record?",
    answer:
      "There is no time limit imposed by LoomLess. The practical limit is your own disk space, because the recording is assembled into a file on your machine rather than streamed to a server.",
  },
  {
    question: "Can I record my webcam and microphone at the same time?",
    answer:
      "Yes. You can record the screen alone, the screen with your microphone, the screen with a webcam bubble, or all three together. The camera bubble is draggable, so you can place it before you start recording.",
  },
  {
    question: "Does LoomLess collect any data about me?",
    answer:
      "No analytics, no telemetry, no cookies for tracking and no browsing history. The extension asks for the permissions it needs to open the recorder, show floating controls on the page you are recording and save your file. Those permissions do not read your page content or your history.",
  },
  {
    question: "Which browsers and systems does it work on?",
    answer:
      "LoomLess Studio is a Chrome extension built on Manifest V3, so it runs in Chrome and in Chromium-based browsers that support MV3 extensions. On a Mac it runs in Chrome, which means you do not need a separate desktop application to record.",
  },
  {
    question: "Is there a Mac desktop app?",
    answer:
      "A v1.0.0 macOS desktop build exists in the GitHub releases and in this repository for reference, but it is no longer developed, built or supported. All current work ships in the Chrome extension, which records on a Mac just as well.",
  },
];
