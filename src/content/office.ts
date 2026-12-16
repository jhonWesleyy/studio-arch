import type { Office } from "@/types/content";

// Conteúdo provisório (IM07-02, IM07-52): só o mínimo para rotas e testes do 07.3. O nome é o real
// do escritório (IM07-59, C-01a); `provisorio` continua true porque os demais campos ainda são
// marcadores. O restante vem do escritório (C-01b, C-02, C-08) e é conferido pelo content:check
// antes do deploy (IM07-03).
export const office: Office = {
  provisorio: true,
  name: "Studio Arch",
  descriptor: "[CONTEÚDO: descritor de atividade]",
  positioning: "[CONTEÚDO: frase de posicionamento]",
  contact: "[CONTEÚDO: e-mail e WhatsApp]",
  searchDescription: "[CONTEÚDO: descrição para buscadores (C-15)]",
};
