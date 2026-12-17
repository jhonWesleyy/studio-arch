import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Link } from "@/components/primitives/link";
import { Container } from "@/components/layout/container";
import { Section } from "@/components/layout/section";
import { office } from "@/content/office";
import { findProject, nextProject, projects } from "@/content/projects";
import { ProjectCover, ProjectGallery } from "@/features/projects/components/project-images";
import { publicEnv } from "@/lib/env/public-env";
import { breadcrumbNode, creativeWorkNode, jsonLdGraph } from "@/lib/seo/json-ld";
import { pageMetadata, titleWithSiteName } from "@/lib/seo/metadata";
import { JsonLd } from "../../_components/json-ld";

// Página de projeto (UX §6.4; UX04-02, UX04-04). Estrutura mínima do 07.3: H1 e os três H2 da UX
// §11.1; capa e sequência no 07.3b (IM07-83). Ficha e texto completos no 07.4.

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

// Título "[título do projeto] — [nome]" e resumo como descrição (UX §11.3).
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = findProject(slug);
  if (project === undefined) return {};
  return pageMetadata({
    title: titleWithSiteName(project.title, office.name),
    description: project.summary,
    path: projectPath(slug),
    siteName: office.name,
    image: project.sharingImage ?? project.cover,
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
      <Section>
        <Container>
          <h1 className="font-display text-display-lg">{project.title}</h1>
          <p className="mt-6 text-body-lg">{project.summary}</p>
          <ProjectCover image={project.cover} />
        </Container>
      </Section>
      <Section surface="subtle" aria-labelledby="ficha-titulo">
        <Container width="reading">
          <h2 id="ficha-titulo" className="font-display text-heading-xl">
            Ficha técnica
          </h2>
          <p className="mt-6">[CONTEÚDO: local, ano, status, tipologia, área e créditos]</p>
        </Container>
      </Section>
      <Section aria-labelledby="sobre-titulo">
        <Container width="reading">
          <h2 id="sobre-titulo" className="font-display text-heading-xl">
            Sobre o projeto
          </h2>
          <p className="mt-6">[CONTEÚDO: descrição do projeto, 100 a 400 palavras]</p>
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
          <ul className="mt-8 flex flex-col items-start gap-4">
            {next !== undefined && (
              <li>
                <Link href={`/projetos/${next.slug}`} appearance="standalone">
                  {next.title}
                </Link>
              </li>
            )}
            <li>
              <Link href="/#projetos" appearance="standalone">
                Voltar a Projetos
              </Link>
            </li>
            <li>
              <Link href="/#contato" appearance="secondary">
                Fale com o escritório
              </Link>
            </li>
          </ul>
        </Container>
      </Section>
    </>
  );
}
