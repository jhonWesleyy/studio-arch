import { Container } from "@/components/layout/container";
import { Grid } from "@/components/layout/grid";
import { Section } from "@/components/layout/section";
import { ArchitecturalImage } from "@/components/primitives/architectural-image";
import { Reveal } from "@/motion/scroll-trigger/reveal";
import type { Project } from "@/types/content";
import { ProjectCardLink } from "../motion/project-card-link";
import { ProjectCoverTransition } from "../motion/project-cover-transition";

const layouts = [
  { span: "col-span-full md:col-span-4 lg:col-span-7", size: "sevenColumns" },
  {
    span: "col-span-full md:col-span-4 lg:col-span-5 prime-project-offset",
    size: "fiveColumns",
  },
  { span: "col-span-full", size: "full" },
  { span: "col-span-full lg:col-span-8 lg:col-start-5", size: "twoThirds" },
] as const;

export function ProjectSelection({ projects }: { projects: readonly Project[] }) {
  if (!projects.length) return null;
  return (
    <Section id="projetos" spacing="compactStart" aria-labelledby="projetos-titulo">
      <Container>
        <div className="prime-section-intro">
          <h2 id="projetos-titulo" className="font-display prime-section-heading">
            Projetos
          </h2>
          <div>
            <p className="text-body-lg text-pretty">
              Quatro estudos conceituais de arquitetura residencial.
            </p>
            <p className="mt-2 text-body-sm text-text-secondary">
              Visualizações conceituais geradas com IA.
              {projects.some((p) => p.cover.provisorio) &&
                " [CONTEÚDO: publicação das imagens pendente]"}
            </p>
          </div>
        </div>
        <div className="prime-project-gallery">
          <Grid>
            {projects.map(({ slug, title, cover, location, year, typology }, i) => {
              const layout = layouts[i] ?? layouts[0];
              return (
                <Reveal
                  key={slug}
                  as="article"
                  className={layout.span + " prime-project"}
                  sequence="stagger-on-large"
                >
                  <ProjectCardLink slug={slug} title={title}>
                    {"src" in cover ? (
                      <ProjectCoverTransition slug={slug}>
                        <ArchitecturalImage image={cover} composition={layout.size} />
                      </ProjectCoverTransition>
                    ) : (
                      <ArchitecturalImage image={cover} composition={layout.size} />
                    )}
                  </ProjectCardLink>
                  <div className="prime-project-meta">
                    <p data-reveal-item="details" className="text-body-md text-text-secondary">
                      {location} · {year}
                    </p>
                    <p data-reveal-item="details" className="text-body-sm text-text-secondary">
                      {typology}
                    </p>
                  </div>
                  {"src" in cover && cover.text.credit && (
                    <p data-reveal-item="details" className="text-body-sm">
                      {cover.text.credit}
                    </p>
                  )}
                </Reveal>
              );
            })}
          </Grid>
        </div>
      </Container>
    </Section>
  );
}
