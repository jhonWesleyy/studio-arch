import { describe, expect, it } from "vitest";
import { textLimits } from "./fields";
import { validateSubmission } from "./validation";

function validForm() {
  const data = new FormData();
  data.set("name", "  Marina Exemplo  ");
  data.set("email", "marina@exemplo.com");
  data.set("projectType", "urbana");
  data.set("location", "Campinas, SP");
  return data;
}

describe("validação da demonstração", () => {
  it("aceita os quatro obrigatórios e trata os opcionais vazios", () => {
    expect(validateSubmission(validForm())).toMatchObject({
      ok: true,
      submission: {
        name: "Marina Exemplo",
        email: "marina@exemplo.com",
        projectType: "urbana",
        location: "Campinas, SP",
        startTime: undefined,
        message: "",
      },
    });
  });

  it("rejeita campos obrigatórios vazios e entradas fora das listas", () => {
    expect(validateSubmission(new FormData())).toMatchObject({
      ok: false,
      errors: {
        name: "invalid",
        email: "invalid",
        projectType: "invalid",
        location: "invalid",
      },
    });
    const data = validForm();
    data.set("projectType", "desconhecido");
    data.set("startTime", "desconhecido");
    data.set("email", "inválido");
    expect(validateSubmission(data)).toMatchObject({
      ok: false,
      errors: {
        email: "invalid",
        projectType: "invalid",
        startTime: "invalid",
      },
    });
  });

  it("recusa arquivos e limita o tamanho de valores devolvidos ao visitante", () => {
    const data = validForm();
    data.set("name", new File(["teste"], "teste.txt"));
    data.set("message", "a".repeat(textLimits.message + 40));
    const result = validateSubmission(data);
    expect(result).toMatchObject({
      ok: false,
      errors: { name: "invalid", message: "too-long" },
    });
    expect(result.values.name).toBe("");
    expect(result.values.message).toHaveLength(textLimits.message + 1);
  });
});
