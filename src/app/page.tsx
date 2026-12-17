import type { Metadata } from "next";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { projects } from "@/content/projects";
import { publicEnv } from "@/lib/env/public-env";
import { jsonLdGraph, organizationNode, webSiteNode } from "@/lib/seo/json-ld";
import { pageMetadata } from "@/lib/seo/metadata";
import { JsonLd } from "./_components/json-ld";

// Página principal mínima do 07.3 (IM07-52): H1 e as âncoras da UX04-02 com os H2. As seis seções
// com conteúdo e superfícies da UX04-11 são do 07.4.

const placeholderSections = [
  { id: "metodo", title: "Método", surface: "subtle" },
  { id: "estudio", title: "Estúdio", surface: "canvas" },
  { id: "contato", title: "Contato", surface: "subtle" },
] as const;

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
      <JsonLd data={jsonLdGraph(organizationNode(siteNodes), webSiteNode(siteNodes))} />
      <Section>
        <Container>
          <h1 className="font-display text-display-lg">
            {office.name} — {office.descriptor}
          </h1>
          <p className="mt-6 text-body-lg">{office.positioning}</p>
        </Container>
      </Section>
      <Section id="projetos" aria-labelledby="projetos-titulo">
        <Container>
          <h2 id="projetos-titulo" className="font-display text-heading-xl">
            Projetos
          </h2>
          <ul className="mt-8 flex flex-col gap-2">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link href={`/projetos/${project.slug}`} appearance="standalone">
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
      {placeholderSections.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          surface={section.surface}
          aria-labelledby={`${section.id}-titulo`}
        >
          <Container>
            <h2 id={`${section.id}-titulo`} className="font-display text-heading-xl">
              {section.title}
            </h2>
            <p className="mt-6">[CONTEÚDO: seção {section.title}, no Incremento 07.4]</p>
          </Container>
        </Section>
      ))}
    </>
  );
}
