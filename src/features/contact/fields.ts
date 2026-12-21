import type { FieldValues } from "./form-state";

export const projectTypes = [
  { value: "urbana", label: "Casa urbana" },
  { value: "serra", label: "Casa de serra" },
  { value: "praia", label: "Casa de praia" },
  { value: "campo", label: "Casa de campo" },
  { value: "outra", label: "Outro projeto residencial" },
] as const;

export const startTimes = [
  { value: "ate-6-meses", label: "Em até 6 meses" },
  { value: "ate-1-ano", label: "Após 6 meses e em até 1 ano" },
  { value: "mais-de-1-ano", label: "Em mais de 1 ano" },
  { value: "indefinido", label: "Ainda não defini" },
] as const;

export const textLimits = { name: 120, email: 254, location: 160, message: 2000 } as const;

export const exampleValues = {
  name: "Marina Exemplo",
  email: "marina@example.com",
  projectType: "urbana",
  location: "Campinas, SP",
  startTime: "ate-1-ano",
  message: "Uma casa térrea com jardim e espaço para receber a família.",
} satisfies FieldValues;
