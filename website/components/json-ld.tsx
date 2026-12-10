/**
 * Emits one JSON-LD script. Closing angle brackets inside the payload are
 * escaped, so a string in the graph can never close the tag early and turn data
 * into markup.
 */
export default function JsonLd({ data }: { data: unknown }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
