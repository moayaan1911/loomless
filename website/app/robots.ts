import type { MetadataRoute } from "next";

import { siteUrl } from "@/lib/seo";

/**
 * Crawlers that answer questions directly rather than only indexing pages. They
 * are listed one by one because a single wildcard is not a signal that a site
 * wants to be read, and an engine blocked by accident loses the citation with no
 * warning at all.
 */
const ANSWER_ENGINES = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "anthropic-ai",
  "Google-Extended",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
  "Applebot-Extended",
  "CCBot",
  "Bytespider",
  "Baiduspider",
  "YisouSpider",
  "Amazonbot",
  "DuckAssistBot",
  "meta-externalagent",
  "YouBot",
  "AI2Bot",
  "cohere-ai",
  "KimiBot",
  "QwenBot",
  "ZhipuBot",
];

export default function robots(): MetadataRoute.Robots {
  const origin = siteUrl();

  return {
    rules: [
      ...ANSWER_ENGINES.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${origin}/sitemap.xml`,
    host: origin,
  };
}
