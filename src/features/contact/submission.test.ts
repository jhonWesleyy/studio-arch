import { beforeEach, describe, expect, it, vi } from "vitest";
import { simulateDelivery } from "./demo-transport";
import { exampleValues } from "./fields";
import { minimumFillTimeMs } from "./protection";
import { submitContact } from "./submission";

vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("./demo-transport", () => ({ simulateDelivery: vi.fn() }));

function filledForm() {
  const data = new FormData();
  for (const [key, value] of Object.entries(exampleValues)) data.set(key, value);
  return data;
}

describe("Server Action da demonstração", () => {
  beforeEach(() => vi.mocked(simulateDelivery).mockReset().mockResolvedValue({ ok: true }));

  it("preenche exemplos sem encaminhar uma submissão ao transporte", async () => {
    const data = new FormData();
    data.set("intent", "example");
    await expect(submitContact(Date.now(), data)).resolves.toEqual({
      status: "example",
      values: exampleValues,
    });
    expect(simulateDelivery).not.toHaveBeenCalled();
  });

  it("completa campos vazios e preserva valores editados e erros ainda válidos", async () => {
    const data = filledForm();
    data.set("intent", "example");
    data.set("name", "Ana Exemplo");
    data.set("email", "inválido");
    data.set("projectType", "serra");
    data.set("message", "");
    await expect(
      submitContact(Date.now(), data, {
        status: "invalid",
        values: exampleValues,
        errors: { email: "invalid" },
      }),
    ).resolves.toEqual({
      status: "example",
      values: { ...exampleValues, name: "Ana Exemplo", email: "inválido", projectType: "serra" },
      errors: { email: "invalid" },
    });
    expect(simulateDelivery).not.toHaveBeenCalled();
  });

  it("bloqueia a isca, a submissão rápida e os dados inválidos antes do transporte", async () => {
    const now = Date.now();
    const data = filledForm();
    data.set("website", "preenchido");
    await expect(submitContact(now - minimumFillTimeMs, data)).resolves.toMatchObject({
      status: "failed",
      reason: "unavailable",
    });
    data.delete("website");
    await expect(submitContact(now, data)).resolves.toMatchObject({
      status: "failed",
      reason: "slow-down",
    });
    data.delete("email");
    await expect(submitContact(now - minimumFillTimeMs, data)).resolves.toMatchObject({
      status: "invalid",
      errors: { email: "invalid" },
    });
    expect(simulateDelivery).not.toHaveBeenCalled();
  });

  it("retorna sucesso sem conteúdo da submissão e mantém os campos em caso de falha", async () => {
    const openedAt = Date.now() - minimumFillTimeMs;
    const data = filledForm();
    await expect(submitContact(openedAt, data)).resolves.toEqual({ status: "success" });
    expect(simulateDelivery).toHaveBeenCalledWith(exampleValues);

    vi.mocked(simulateDelivery).mockResolvedValueOnce({ ok: false });
    await expect(submitContact(openedAt, data)).resolves.toEqual({
      status: "failed",
      reason: "unavailable",
      values: exampleValues,
    });
  });
});
