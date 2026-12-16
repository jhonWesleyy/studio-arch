import type { Office } from "@/types/content";

// Conteúdo provisório (IM07-02, IM07-52): só o mínimo para rotas e testes do 07.3. O real vem do
// escritório (C-01, C-02, C-08) e é conferido pelo content:check antes do deploy (IM07-03).
export const office: Office = {
  provisorio: true,
  name: "Arch Studio",
  descriptor: "[CONTEÚDO: descritor de atividade]",
  positioning: "[CONTEÚDO: frase de posicionamento]",
  contact: "[CONTEÚDO: e-mail e WhatsApp]",
  searchDescription: "[CONTEÚDO: descrição para buscadores (C-15)]",
};
