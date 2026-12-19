import { pendingText } from "./pending-text";
import type { EditorialImage, Office, Project } from "../types/content";

type FileInfo = { width: number; height: number; bytes: number; digest: string };
type Inspect = (src: string) => FileInfo | undefined;

export function validateContent(site: Office, projects: readonly Project[], inspect: Inspect) {
  const errors: string[] = [];
  function check(image: EditorialImage | undefined, label: string, limit: number, social = false) {
    const fail = (reason: string) => errors.push(label + " — " + reason);
    if (!image || !("src" in image)) {
      fail("imagem obrigatória ausente");
      return;
    }
    if (image.provisorio) fail("publicação pendente");
    if (!["photograph", "stock", "render", "generated"].includes(image.origin))
      fail("origem inválida");
    if (image.creditRequired && !image.text.credit?.trim()) fail("crédito obrigatório");
    if (image.decorative ? social || image.text.alt !== "" : !image.text.alt.trim())
      fail("alternativa textual inválida");
    if (
      !/^\/images\/(?:[a-z0-9_-]+\/)*[a-z0-9_-]+(?:\.[a-z0-9_-]+)*\.(?:webp|jpe?g|png|avif)$/.test(
        image.src,
      )
    ) {
      fail("caminho inválido");
      return;
    }
    const file = inspect(image.src);
    if (!file) {
      fail("arquivo ausente ou ilegível");
      return;
    }
    const longest = limit === 2000000 ? 2880 : limit === 1500000 ? 2560 : 1920;
    if (!social && Math.max(file.width, file.height) > longest) fail("resolução acima do limite");
    if (file.bytes > limit) fail("peso acima do limite");
    if (
      ![image.width, image.height].every((n) => Number.isSafeInteger(n) && n > 0) ||
      image.width !== file.width ||
      image.height !== file.height ||
      (social && (image.width !== 1200 || image.height !== 630))
    )
      fail("dimensões inválidas");
    return file.digest;
  }
  errors.push(...pendingText(site));
  check(site.hero, "Hero", 2000000);
  check(site.model, "Estúdio", 1000000);
  check(site.sharingImage, "Social principal e privacidade", 300000, true);
  if (projects.length !== 4) errors.push("Seleção incompleta");
  for (const project of projects) {
    const label = project.title;
    if (project.provisorio) errors.push(label + " provisório");
    const views = new Set([
      check(project.cover, label + " capa", 2000000),
      ...project.gallery.map((v, i) => check(v, label + " vista " + (i + 2), 1500000)),
    ]);
    views.delete(undefined);
    if (views.size < 4) errors.push(label + " — menos de quatro vistas distintas");
    check(project.sharingImage, label + " social", 300000, true);
  }
  return errors;
}
