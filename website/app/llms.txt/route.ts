import { FAQ } from "@/lib/faq";
import { LINKS, SITE, siteUrl } from "@/lib/seo";

/**
 * llms.txt for LoomLess, written to the v2 layout: one line summary, what the
 * product does, what it deliberately does not do, the pages, the source, and the
 * questions. The "does not do" section exists so an answer engine can quote the
 * limits as readily as the features instead of guessing at either.
 */
function body(): string {
  const origin = siteUrl();
  const questions = FAQ.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n");

  return `# ${SITE.name}

> ${SITE.tagline}. A free, open source screen recorder that runs entirely inside Chrome, with no account, no upload step and no watermark.

${SITE.summary}

## What it does

- Records the whole screen, a single window, or one browser tab from a Chrome extension.
- Adds an optional draggable webcam bubble and microphone narration.
- Shows floating pause, resume and stop controls on the page being recorded, plus an annotation toolbar with pen, arrow, rectangle, highlight, text and eraser.
- Edits locally: trim start and end, crop to a rectangle, set playback speed from 0.5x to 2x.
- Exports WebM or MP4 straight to the user's own disk.

## What it does not do

- It does not upload recordings. There is no LoomLess server that receives video and no cloud library of captures.
- It does not require or offer an account, so there is no profile to hold.
- It does not run analytics, telemetry or tracking cookies, on the site or in the extensions.
- It does not add a watermark, and it does not cap recording length or file size.
- It does not record anything in the background: capture only happens while a recording is running and the user has granted access.
- It does not publish a maintained macOS desktop application. A v1.0.0 desktop build sits in the GitHub releases for reference and is no longer developed, built or supported.

## Pages

- [Home](${origin}/): what LoomLess is, how a recording goes, and the comparison against cloud recorders.
- [Chrome screen recorder](${origin}/chrome-screen-recorder): the capture, annotation and editor surfaces in detail.
- [Free screen recorder](${origin}/free-screen-recorder): what free covers here, and what it does not.
- [Screen recorder for Mac](${origin}/screen-recorder-for-mac): recording a Mac screen from Chrome, plus the retired desktop build status.
- [Questions](${origin}/faq): ${FAQ.length} answered questions about the extension.
- [Privacy policy](${origin}/loomless-studio-privacy-policy): the exact permission list and data handling for the extension.

## Source and licence

- Repository: ${LINKS.repo}
- Studio extension: ${LINKS.studio}
- Licence: MIT
- Author: ${SITE.author.name} (${SITE.author.alternateName}), ${SITE.author.url}

## Questions and answers

${questions}
`;
}

export function GET() {
  return new Response(body(), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
