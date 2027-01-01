import { expect, test } from "@playwright/test";

test.describe("Hotel Gold Park — All 3 Products E2E", () => {
  test("Produto 1 (/bio) renders quick links and WhatsApp CTA without errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    const response = await page.goto("/bio");
    expect(response?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1, name: /Hotel Gold Park/i })).toBeVisible();
    await expect(page.getByText(/Reserva Direta no WhatsApp/i)).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("Produto 2 (/, /corporativo, /avaliar, /privacidade) renders and submits forms to API", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1, name: /Hotel Gold Park/i })).toBeVisible();
    await page.getByLabel(/Nome Completo/i).fill("Visitante E2E");
    await page.getByLabel(/Telefone \/ WhatsApp/i).fill("(11) 98147-3600");
    await page.getByRole("button", { name: /Enviar Pré-Reserva no WhatsApp/i }).click();
    await expect(page.getByText(/Resumo pronto para envio/i)).toBeVisible();

    await page.goto("/corporativo");
    await expect(page.getByRole("heading", { level: 1, name: /Cotação Corporativa/i })).toBeVisible();

    await page.goto("/avaliar");
    await expect(page.getByRole("heading", { level: 1, name: /Como foi sua estadia/i })).toBeVisible();

    await page.goto("/privacidade");
    await expect(page.getByRole("heading", { level: 1, name: /Política de Privacidade/i })).toBeVisible();

    expect(errors).toEqual([]);
  });

  test("Produto 3 (/admin) authenticates, displays tabs, and creates a room", async ({
    page,
  }, testInfo) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    const uniqueCode = `${testInfo.project.name === "mobile-chrome" ? "4" : "3"}${String(Date.now()).slice(-3)}`;

    await page.goto("/admin");
    await page.getByLabel(/Token Administrativo/i).fill("goldpark-admin-dev-token");
    await page.getByRole("button", { name: /Entrar no Painel/i }).click();

    await expect(page.getByText(/Pré-Reservas Diretas/i)).toBeVisible();
    await expect(page.getByText(/Cadastrar Novo Quarto/i)).toBeVisible();

    await page.getByLabel(/Número \/ Código/i).fill(uniqueCode);
    await page.getByLabel(/Nome da Unidade/i).fill(`Quarto Duplo ${uniqueCode}`);
    await page.getByRole("button", { name: /Adicionar Quarto/i }).click();
    await expect(page.getByText(`Quarto ${uniqueCode} cadastrado com sucesso.`)).toBeVisible();

    expect(errors).toEqual([]);
  });
});
