import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { findProject, nextProject, projects } from "@/content/projects";
import { ProjectCover, ProjectGallery, ProjectHeading } from "@/features/projects";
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
  const next = nextProject(slug);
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
      <Section spacing="compactStart">
        <Container>
          <div className="mb-4">
            <Link href={`/#projeto-${slug}`} appearance="standalone">
              <span className="underline">Voltar à seleção de projetos</span>
            </Link>
          </div>
          <div className="prime-detail-intro">
            <ProjectHeading title={project.title} />
            <div>
              <p className="text-text-secondary">
                {project.location} · {project.year} · {project.typology}
              </p>
              <p className="mt-6 max-w-reading-max text-body-lg">{project.summary}</p>
              <p className="mt-6 text-body-sm text-text-secondary">
                Visualizações conceituais geradas com IA.
              </p>
            </div>
          </div>
          <ProjectCover image={project.cover} slug={project.slug} />
        </Container>
      </Section>
      <Section surface="subtle" aria-labelledby="ficha-titulo">
        <Container width="reading">
          <h2 id="ficha-titulo" className="font-display text-heading-xl">
            Ficha técnica
          </h2>
          <dl className="prime-detail-facts mt-8 flex flex-col gap-4">
            {Object.entries({
              Localização: project.location,
              "Ano do estudo": project.year,
              Status: "Projeto conceitual",
              Tipologia: project.typology,
              "Área prevista": project.area,
            }).map(([label, value]) => (
              <div key={label} className="md:flex md:justify-between md:gap-4">
                <dt className="text-text-secondary">{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>
      <Section aria-labelledby="sobre-titulo">
        <Container width="reading">
          <h2 id="sobre-titulo" className="font-display text-heading-xl">
            Sobre o projeto
          </h2>
          {project.description.map((text) => (
            <p className="mt-6 text-body-lg" key={text}>
              {text}
            </p>
          ))}
        </Container>
        <Container>
          <ProjectGallery images={project.gallery} />
        </Container>
      </Section>
      <Section surface="subtle" aria-labelledby="proximo-titulo">
        <Container>
          <h2 id="proximo-titulo" className="font-display text-heading-xl">
            Próximo projeto
          </h2>
          <ul className="prime-detail-next mt-8 flex flex-col gap-4">
            {next !== undefined && (
              <li>
                <Link href={`/projetos/${next.slug}`} appearance="standalone">
                  <span className="font-display text-heading-lg">{next.title}</span>
                </Link>
              </li>
            )}
            <li>
              <Link href="/#projetos" appearance="standalone">
                Voltar a Projetos
              </Link>
            </li>
            <li>
              <Link href="/#contato" appearance="standalone">
                Contato
              </Link>
            </li>
          </ul>
        </Container>
      </Section>
    </>
  );
}
