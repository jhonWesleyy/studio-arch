import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { jsonLdGraph, organizationNode } from "@/lib/seo/json-ld";
import { JsonLd } from "./json-ld";

// A tag renderizada (IM07-57): "</script>" no conteúdo não fecha a <script>.
const ATTACK = '</script><script>alert("x")</script><!-- & \u2028\u2029';
const graph = jsonLdGraph(
  organizationNode({ siteUrl: "https://arch-studio.invalid", name: ATTACK }),
);

describe("JsonLd", () => {
  it('renderizado, "</script>" no conteúdo não fecha a tag: uma única <script>', () => {
    const html = renderToStaticMarkup(<JsonLd data={graph} />);
    expect(html.match(/<script/g)).toHaveLength(1);
    expect(html.match(/<\/script>/g)).toHaveLength(1);
    expect(html.startsWith('<script type="application/ld+json">')).toBe(true);
    const inner = html.replace(/^<script[^>]*>/, "").replace(/<\/script>$/, "");
    expect(JSON.parse(inner)).toEqual(graph);
  });
});
