import type { Metadata } from "next";
import { office } from "@/content/office";
import { projects } from "@/content/projects";
import { publicEnv } from "@/lib/env/public-env";
import { jsonLdGraph, digitalWorkNode, webSiteNode } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "./_components/json-ld";
import { ProjectSelection } from "@/features/projects";
import { Hero } from "@/features/hero";
import { Manifesto } from "@/features/manifesto";
import { Method } from "@/features/method";
import { Studio } from "@/features/studio";
import { Contact } from "@/features/contact";

// Título "[nome] — [descritor]" e descrição C-15 (UX §11.3).
export const metadata: Metadata = pageMetadata({
  title: `${office.name} — ${office.descriptor}`,
  description: office.searchDescription,
  path: "/",
  siteName: office.name,
  ...(office.sharingImage && { image: office.sharingImage }),
});

const siteNodes = { siteUrl: publicEnv.siteUrl, name: office.name };

export default function HomePage() {
  return (
    <>
      <JsonLd
        data={jsonLdGraph(
          webSiteNode(siteNodes),
          digitalWorkNode({ ...siteNodes, description: office.searchDescription }),
        )}
      />
      <Hero />
      <Manifesto />
      <ProjectSelection projects={projects} />
      <Method />
      <Studio />
      <Contact />
    </>
  );
}
