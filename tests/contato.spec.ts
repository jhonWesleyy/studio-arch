import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { contactCopy } from "../src/features/contact/copy";
import { exampleValues } from "../src/features/contact/fields";
import { minimumFillTimeMs } from "../src/features/contact/protection";
import { expect, gapBelowHeader, test, waitForHydration } from "./fixtures/test";

const pagePath = "/#contato";
const send = "Simular envio";
const nameLabel = /^Nome/;
const emailLabel = /^E-mail/;

function section(page: Page) {
  return page.locator("#contato");
}

async function expectSuccess(page: Page) {
  const heading = section(page).getByRole("heading", { level: 3, name: contactCopy.successTitle });
  await expect(heading).toBeVisible();
  await expect(heading).toBeFocused();
  expect(await gapBelowHeader(page, heading)).toBeGreaterThanOrEqual(0);
  await expect(section(page).getByText(contactCopy.success, { exact: true })).toBeVisible();
  await expect(section(page).getByRole("button", { name: send })).toHaveCount(0);
}

test("exemplos, validação no servidor, andamento e foco na confirmação", async ({ page }) => {
  await page.goto(pagePath);
  await waitForHydration(page);
  const contact = section(page);
  const button = contact.getByRole("button", { name: send });
  await button.click();
  await expect(contact.getByRole("heading", { name: contactCopy.review })).toBeFocused();
  await contact.getByRole("link", { name: "E-mail" }).click();
  await expect(contact.getByLabel(emailLabel)).toBeFocused();

  await contact.getByRole("button", { name: contactCopy.example }).click();
  await expect(contact.getByLabel(nameLabel)).toHaveValue(exampleValues.name);
  await expect(contact.getByLabel(nameLabel)).toBeFocused();
  await expect(contact.getByLabel(/^Tipo de projeto/)).toHaveValue("urbana");
  await contact.getByLabel(nameLabel).fill("Ana Exemplo");
  await contact.getByLabel(/^Tipo de projeto/).selectOption("serra");
  await contact.getByLabel(emailLabel).clear();
  await contact.getByRole("button", { name: contactCopy.example }).click();
  await expect(contact.getByLabel(nameLabel)).toHaveValue("Ana Exemplo");
  await expect(contact.getByLabel(/^Tipo de projeto/)).toHaveValue("serra");
  await expect(contact.getByLabel(emailLabel)).toHaveValue(exampleValues.email);
  await contact.getByLabel(emailLabel).fill("inválido");
  await button.click();
  await expect(contact.getByLabel(emailLabel)).toBeFocused();
  await expect(contact.getByLabel(emailLabel)).toHaveAttribute("aria-invalid", "true");
  await expect(contact.getByLabel(nameLabel)).toHaveValue("Ana Exemplo");

  await contact.getByLabel(emailLabel).fill(exampleValues.email);
  // Garante que o teste aguarde o intervalo mínimo real antes de simular a transmissão.
  await new Promise((resolve) => setTimeout(resolve, minimumFillTimeMs));
  let completeRequest!: () => void;
  const waitForRelease = new Promise<void>((resolve) => {
    completeRequest = resolve;
  });
  let requests = 0;
  await page.route("/", async (route) => {
    if (route.request().method() !== "POST") return route.continue();
    requests++;
    await waitForRelease;
    return route.continue();
  });
  await button.click();
  try {
    await expect(button).toHaveAttribute("aria-disabled", "true");
    await expect(contact.getByText(contactCopy.pending, { exact: true })).toBeVisible();
    await button.press("Enter");
  } finally {
    completeRequest();
  }
  await expectSuccess(page);
  expect(requests).toBe(1);
  const example = contact.getByRole("button", { name: contactCopy.example });
  await contact.getByRole("button", { name: contactCopy.restart }).press("Enter");
  await expect(example).toBeFocused();
  await expect(contact.getByLabel(nameLabel)).toHaveValue("");
  await expect(contact.getByLabel(emailLabel)).toHaveValue("");
  await expect(contact.getByLabel(/^Tipo de projeto/)).toHaveValue("");
});

test("formulário e erros passam no axe a 320 px", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto(pagePath);
  const contact = section(page);
  const link = contact.getByRole("link", { name: "Política de privacidade" });
  await expect(link).toHaveAttribute("href", "/privacidade");
  for (const phase of ["initial", "invalid"]) {
    if (phase === "invalid") {
      await contact.getByRole("button", { name: send }).click();
      await expect(contact.getByRole("heading", { name: contactCopy.review })).toBeFocused();
    }
    const result = await new AxeBuilder({ page }).include("#contato").analyze();
    expect(result.violations.map((rule) => rule.id)).toEqual([]);
  }
  const layout = await contact
    .locator("form input:visible, select, textarea, button:visible")
    .evaluateAll((elements) => elements.map((element) => element.getBoundingClientRect().height));
  expect(Math.min(...layout)).toBeGreaterThanOrEqual(48);
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("exemplos, erros e envio pelo HTML", async ({ page }) => {
    await page.goto(pagePath);
    const contact = section(page);
    await contact.getByRole("button", { name: send }).click();
    await expect(contact.getByRole("heading", { name: contactCopy.review })).toBeFocused();
    await contact.getByRole("button", { name: contactCopy.example }).click();
    await expect(contact.getByLabel(nameLabel)).toBeFocused();
    await expect(contact.getByLabel(emailLabel)).toHaveValue(exampleValues.email);
    await expect(contact.getByLabel(/^Tipo de projeto/)).toHaveValue("urbana");
    await expect(contact.getByLabel(/^Prazo previsto/)).toHaveValue("ate-1-ano");
    await new Promise((resolve) => setTimeout(resolve, minimumFillTimeMs));
    await contact.getByRole("button", { name: send }).click();
    await expectSuccess(page);
    await contact.getByRole("button", { name: contactCopy.restart }).click();
    await expect(contact.getByRole("button", { name: contactCopy.example })).toBeFocused();
    await expect(contact.getByLabel(nameLabel)).toHaveValue("");
  });
});

test("atalho por teclado, contatos profissionais e feedback do preenchimento", async ({ page }) => {
  await page.goto(pagePath);
  await waitForHydration(page);
  const contact = section(page);
  for (const region of [contact, page.getByRole("contentinfo")]) {
    await expect(region.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/jhonattawesley-lm97/",
    );
    await expect(region.getByRole("link", { name: "GitHub" })).toHaveAttribute(
      "href",
      "https://github.com/jhonWesleyy",
    );
  }
  await contact.getByRole("link", { name: "Testar formulário" }).press("Enter");
  await expect(contact.getByRole("heading", { name: "Formulário de demonstração" })).toBeFocused();
  await expect(contact.getByLabel(nameLabel)).toHaveAttribute("autocomplete", "off");
  await expect(contact.getByLabel(emailLabel)).toHaveAttribute("autocomplete", "off");

  let release!: () => void;
  const waitForRelease = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("/", async (route) => {
    if (route.request().method() === "POST") await waitForRelease;
    await route.continue();
  });
  await page.keyboard.press("Tab");
  await expect(contact.getByRole("link", { name: "Política de privacidade" })).toBeFocused();
  await page.keyboard.press("Tab");
  const example = contact.getByRole("button", { name: contactCopy.example });
  await expect(example).toBeFocused();
  await example.press("Enter");
  try {
    await expect(contact.getByText(contactCopy.examplePending, { exact: true })).toBeVisible();
    await expect(contact.getByText(contactCopy.pending, { exact: true })).toHaveCount(0);
  } finally {
    release();
  }
  await expect(contact.getByLabel(nameLabel)).toBeFocused();
  await expect(contact.getByText(contactCopy.exampleReady, { exact: true })).toBeVisible();
});
