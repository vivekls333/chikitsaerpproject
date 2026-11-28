/**
 * Renders JSON-LD. Pass objects built by lib/schema.ts (typed with schema-dts there).
 * `<` is escaped so CMS strings can't break out of the script tag.
 */
export function JsonLd({ data }: { data: object | object[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
