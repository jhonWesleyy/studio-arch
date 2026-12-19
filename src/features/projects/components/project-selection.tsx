import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { ArchitecturalImage } from "@/components/primitives/architectural-image";
import { Link } from "@/components/primitives/link";
import type { Project } from "@/types/content";

const layouts = [
  { span: "col-span-full md:col-span-4 lg:col-span-8", size: "halfToTwoThirds" },
  {
    span: "col-span-full md:col-span-4 md:col-start-5 lg:col-span-8 lg:col-start-5",
    size: "halfToTwoThirds",
  },
  { span: "col-span-full", size: "full" },
  { span: "col-span-full lg:col-span-8 lg:col-start-3", size: "twoThirds" },
] as const;

export function ProjectSelection({ projects }: { projects: readonly Project[] }) {
  if (!projects.length) return null;
  return (
    <Section id="projetos" spacing="compactStart" aria-labelledby="projetos-titulo">
      <Container>
        <h2 id="projetos-titulo" className="font-display text-heading-xl">
          Projetos
        </h2>
        <p className="mt-4 text-body-lg text-balance">
          Quatro estudos conceituais de arquitetura residencial.
        </p>
        <p className="mt-2 text-body-sm text-text-secondary">
          Visualizações conceituais geradas com IA.
          {projects.some((p) => p.cover.provisorio) &&
            " [CONTEÚDO: publicação das imagens pendente]"}
        </p>
        <div className="mt-10 flex flex-col gap-12 md:gap-16">
          {projects.map(({ slug, title, cover, location, year, typology }, i) => {
            const layout = layouts[i] ?? layouts[0];
            return (
              <Grid key={slug}>
                <article className={layout.span}>
                  <div className="relative">
                    <ArchitecturalImage image={cover} composition={layout.size} />
                    <h3 className="mt-4 font-display text-heading-lg text-balance">
                      <Link appearance="standalone" href={`/projetos/${slug}`}>
                        {/* A capa também aceita clique. O anel acompanha só o título, mesmo em uma tela baixa. */}
                        <span aria-hidden="true" className="absolute inset-0" />
                        {title}
                      </Link>
                    </h3>
                  </div>
                  <p className="mt-2 text-body-md text-text-secondary">
                    {location} · {year}
                  </p>
                  <p className="text-body-sm text-text-secondary">{typology}</p>
                  {"src" in cover && cover.text.credit && (
                    <p className="text-body-sm">{cover.text.credit}</p>
                  )}
                </article>
              </Grid>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
