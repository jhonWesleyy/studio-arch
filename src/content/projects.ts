import type { Project } from "@/types/content";

// Projetos provisórios (IM07-02, IM07-52): dois, para testar rotas, 404 e navegação no cliente.
// Os reais (4 a 8, C-04 a C-06) entram com o conteúdo do escritório.
export const projects: readonly Project[] = [
  {
    provisorio: true,
    slug: "casa-provisoria-1",
    title: "[CONTEÚDO: título do projeto 1]",
    summary: "[CONTEÚDO: resumo do projeto 1]",
    order: 1,
  },
  {
    provisorio: true,
    slug: "casa-provisoria-2",
    title: "[CONTEÚDO: título do projeto 2]",
    summary: "[CONTEÚDO: resumo do projeto 2]",
    order: 2,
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
