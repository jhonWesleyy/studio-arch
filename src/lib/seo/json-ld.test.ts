import { describe, expect, it } from "vitest";
import {
  breadcrumbNode,
  creativeWorkNode,
  jsonLdGraph,
  digitalWorkNode,
  serializeJsonLd,
  webSiteNode,
} from "./json-ld";

const SITE = "https://studio-arch.invalid";
const ATTACK = '</script><script>alert("x")</script><!-- & \u2028\u2029';

describe("serializeJsonLd (IM07-57)", () => {
  const graph = jsonLdGraph(webSiteNode({ siteUrl: SITE, name: ATTACK }));
  const serialized = serializeJsonLd(graph);

  it('escapa "<", ">", "&", U+2028 e U+2029', () => {
    expect(serialized).not.toMatch(/[<>&\u2028\u2029]/);
    expect(serialized).not.toContain("</script");
    expect(serialized).toContain("\\u003c/script\\u003e");
  });

  it("continua JSON válido, que devolve o texto original", () => {
    expect(JSON.parse(serialized)).toEqual(graph);
  });
});

describe("nós do schema.org", () => {
  it("liga o trabalho digital ao site sem atribuir autoria", () => {
    const input = { siteUrl: SITE, name: "Studio Arch", description: "Portfólio" };
    const site = webSiteNode(input);
    expect(site).not.toHaveProperty("publisher");
    expect(digitalWorkNode(input)).toEqual({
      "@type": "CreativeWork",
      "@id": SITE + "/#projeto-digital",
      name: input.name,
      description: input.description,
      url: SITE + "/",
      inLanguage: "pt-BR",
      isPartOf: { "@id": site["@id"] },
    });
  });

  it("projeto: CreativeWork sem autoria fictícia e BreadcrumbList com posições", () => {
    const work = creativeWorkNode({ siteUrl: SITE, path: "/projetos/a", name: "A", abstract: "R" });
    expect(work).toMatchObject({
      "@type": "CreativeWork",
      url: `${SITE}/projetos/a`,
      name: "A",
      abstract: "R",
    });
    expect(work).not.toHaveProperty("creator");
    const trail = breadcrumbNode([
      { name: "Início", url: `${SITE}/` },
      { name: "A", url: `${SITE}/projetos/a` },
    ]);
    expect(trail).toEqual({
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "A", item: `${SITE}/projetos/a` },
      ],
    });
  });
});
