import { describe, expect, it } from "vitest";
import {
  breadcrumbNode,
  creativeWorkNode,
  jsonLdGraph,
  organizationNode,
  serializeJsonLd,
  webSiteNode,
} from "./json-ld";

const SITE = "https://studio-arch.invalid";
const ATTACK = '</script><script>alert("x")</script><!-- & \u2028\u2029';

describe("serializeJsonLd (IM07-57)", () => {
  const graph = jsonLdGraph(organizationNode({ siteUrl: SITE, name: ATTACK }));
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
  it("principal: Organization e WebSite, com o site publicado pela organização", () => {
    const organization = organizationNode({ siteUrl: SITE, name: "Studio Arch" });
    const site = webSiteNode({ siteUrl: SITE, name: "Studio Arch" });
    expect(organization).toEqual({
      "@type": "Organization",
      "@id": `${SITE}/#organizacao`,
      name: "Studio Arch",
      url: `${SITE}/`,
    });
    expect(site).toMatchObject({
      "@type": "WebSite",
      url: `${SITE}/`,
      publisher: { "@id": organization["@id"] },
    });
  });

  it("projeto: CreativeWork criado pela organização e BreadcrumbList com posições", () => {
    const work = creativeWorkNode({ siteUrl: SITE, path: "/projetos/a", name: "A", abstract: "R" });
    expect(work).toMatchObject({
      "@type": "CreativeWork",
      url: `${SITE}/projetos/a`,
      name: "A",
      abstract: "R",
      creator: { "@id": `${SITE}/#organizacao` },
    });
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
