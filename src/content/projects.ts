import type { Project } from "@/types/content";

// Só reservas de espaço. Nenhuma conta para o mínimo de quatro imagens distintas (IM07-66).
function pendingImages(project: number): Pick<Project, "cover" | "gallery"> {
  const reserve = (label: string, width: number, height: number) => ({
    provisorio: true as const,
    width,
    height,
    text: { marker: `[CONTEÚDO: ${label} do projeto ${project}]` },
  });
  return {
    cover: reserve("capa", 3, 2),
    gallery: [reserve("imagem 2", 3, 2), reserve("imagem 3", 4, 3), reserve("imagem 4", 4, 3)],
  };
}

// IM07-65: os quatro projetos conceituais, nomes e slugs entram no 07.4.
export const projects: readonly Project[] = [
  {
    provisorio: true,
    slug: "casa-provisoria-1",
    title: "[CONTEÚDO: título do projeto 1]",
    summary: "[CONTEÚDO: resumo do projeto 1]",
    order: 1,
    ...pendingImages(1),
  },
  {
    provisorio: true,
    slug: "casa-provisoria-2",
    title: "[CONTEÚDO: título do projeto 2]",
    summary: "[CONTEÚDO: resumo do projeto 2]",
    order: 2,
    ...pendingImages(2),
  },
].toSorted((a, b) => a.order - b.order);

export function findProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

/** Próximo projeto na ordem da seleção; depois do último, volta ao primeiro (UX §6.4). */
export function nextProject(slug: string): Project | undefined {
  const index = projects.findIndex((project) => project.slug === slug);
  if (index === -1 || projects.length < 2) return undefined;
  return projects[(index + 1) % projects.length];
}
