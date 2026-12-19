import type { Office, Project } from "../types/content";
import { pendingText } from "./pending-text";
import { office } from "./office";
import { projects } from "./projects";

// IM07-81: a aprovação do projeto não implica a aprovação de cada imagem.
// IM07-126 exige recortes próprios antes da publicação.
export function containsProvisionalContent(site: Office, selection: readonly Project[]): boolean {
  return (
    pendingText(site).length > 0 ||
    site.hero.provisorio ||
    site.model.provisorio ||
    site.sharingImage?.provisorio !== false ||
    selection.some(
      (project) =>
        project.provisorio ||
        project.cover.provisorio ||
        project.gallery.some((image) => image.provisorio) ||
        project.sharingImage?.provisorio !== false,
    )
  );
}

export const hasProvisionalContent = containsProvisionalContent(office, projects);
