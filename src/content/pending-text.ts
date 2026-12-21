import type { Office } from "../types/content";

export function pendingText(site: Office) {
  const errors: string[] = [];
  if (site.imageUsage === "preview") errors.push("Uso das imagens restrito à prévia");
  if (site.provisorio) errors.push("Conteúdo institucional provisório");
  for (const [label, value] of Object.entries({
    nome: site.author,
    LinkedIn: site.contact,
    crédito: site.creditUrl,
    privacidade: site.privacy.body,
    descrição: site.privacy.description,
    demonstração: site.demonstration,
  })) {
    if (!value?.trim() || value.includes("[")) errors.push(label + " pendente");
  }
  return errors;
}
