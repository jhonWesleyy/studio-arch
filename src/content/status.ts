import { office } from "./office";
import { projects } from "./projects";

/** Há conteúdo provisório (IM07-02)? Enquanto houver, o site não é indexável (IM07-55). */
export const hasProvisionalContent: boolean =
  office.provisorio || projects.some((project) => project.provisorio);
