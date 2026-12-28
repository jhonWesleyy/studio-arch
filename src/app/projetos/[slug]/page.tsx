import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { findProject, neighborProjects, projects } from "@/content/projects";
import {
  ProjectCover,
  ProjectGallery,
  ProjectHeading,
  ProjectNeighbors,
} from "@/features/projects";
import { publicEnv } from "@/lib/env/public-env";
import { breadcrumbNode, creativeWorkNode, jsonLdGraph } from "@/lib/seo/json-ld";
import { pageMetadata, titleWithSiteName } from "@/lib/seo/metadata";
import { JsonLd } from "../../_components/json-ld";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

// Só os slugs gerados no build existem; qualquer outro vira o 404 estático (IM07-46).
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

function projectPath(slug: string): string {
  return `/projetos/${slug}`;
}

// Título "[título do projeto] — [nome]" e descrição editorial (UX §11.3).
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (project === undefined) return {};
  return pageMetadata({
    title: titleWithSiteName(project.title, office.name),
    description: project.searchDescription,
    path: projectPath(slug),
    siteName: office.name,
    ...(project.sharingImage && { image: project.sharingImage }),
  });
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = findProject(slug);
  if (project === undefined) notFound();
  const neighbors = neighborProjects(slug);
  const { siteUrl } = publicEnv;
  // Trilha Início → Projetos → projeto (UX §11.4).
  const structuredData = jsonLdGraph(
    creativeWorkNode({
      siteUrl,
      path: projectPath(slug),
      name: project.title,
      abstract: project.summary,
      images: [project.cover, ...project.gallery],
    }),
    breadcrumbNode([
      { name: "Início", url: `${siteUrl}/` },
      { name: "Projetos", url: `${siteUrl}/#projetos` },
      { name: project.title, url: `${siteUrl}${projectPath(slug)}` },
    ]),
  );

  return (
    <>
      <JsonLd data={structuredData} />
      <Section spacing="compact">
        <Container>
          <div className="mb-4">
            <Link href={`/#projeto-${slug}`} appearance="standalone">
              <span className="underline">Voltar à seleção de projetos</span>
            </Link>
          </div>
          <div className="prime-detail-intro">
            <ProjectHeading title={project.title} />
            <div>
              <p className="max-w-reading-max text-body-lg">{project.summary}</p>
              <p className="mt-6 text-body-sm text-text-secondary">
                Visualizações conceituais geradas com IA.
              </p>
            </div>
          </div>
          <h2 id="ficha-titulo" className="sr-only">
            Ficha técnica
          </h2>
          <dl className="prime-detail-facts" aria-labelledby="ficha-titulo">
            {Object.entries({
              Localização: project.location,
              "Ano do estudo": project.year,
              Status: "Projeto conceitual",
              "Área prevista": project.area,
              Tipologia: project.typology,
            }).map(([label, value]) => (
              <div key={label}>
                <dt className="text-body-sm text-text-secondary">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ProjectCover image={project.cover} slug={project.slug} />
        </Container>
      </Section>
      <Section aria-labelledby="sobre-titulo">
        <Container>
          <div className="prime-detail-about">
            <h2 id="sobre-titulo" className="font-display text-heading-lg text-balance">
              Sobre o projeto
            </h2>
            <div className="flex max-w-reading-max flex-col gap-6 text-body-lg">
              {project.description.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>
          </div>
          <ProjectGallery images={project.gallery} />
        </Container>
      </Section>
      <Section surface="subtle" spacing="compact" aria-labelledby="outros-titulo">
        <Container>
          <h2 id="outros-titulo" className="font-display text-heading-xl">
            Outros projetos
          </h2>
          {neighbors && <ProjectNeighbors {...neighbors} />}
          <ul className="mt-8 flex flex-wrap gap-x-8">
            <li>
              <Link href="/#projetos" appearance="standalone">
                <span className="underline">Voltar a Projetos</span>
              </Link>
            </li>
            <li>
              <Link href="/#contato" appearance="standalone">
                <span className="underline">Contato</span>
              </Link>
            </li>
          </ul>
        </Container>
      </Section>
    </>
  );
}
