import type { Office, Project } from "../types/content";
import { office } from "./office";
import { projects } from "./projects";

// IM07-81: a aprovação do projeto não implica a aprovação de cada imagem.
// A ausência de recorte social opcional não é uma pendência.
export function containsProvisionalContent(site: Office, selection: readonly Project[]): boolean {
  return (
    site.provisorio ||
    site.sharingImage?.provisorio === true ||
    selection.some(
      (project) =>
        project.provisorio ||
        project.cover.provisorio ||
        project.gallery.some((image) => image.provisorio) ||
        project.sharingImage?.provisorio === true,
    )
  );
}

export const hasProvisionalContent = containsProvisionalContent(office, projects);
