import { serializeJsonLd, type JsonLdGraph } from "@/lib/seo/json-ld";

/** Dados estruturados da página (IM07-57). Server Component; a serialização escapa "<" e afins. */
export function JsonLd({ data }: { data: JsonLdGraph }) {
  return (
    <script
      type="application/ld+json"
      // O conteúdo vem de serializeJsonLd, que escapa "<", ">", "&", U+2028 e U+2029.
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
