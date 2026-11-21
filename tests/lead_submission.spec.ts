import { expect, type Page, test } from "@playwright/test";

const fill_every_field = async (page: Page) => {
  await page.getByLabel("Prénom", { exact: true }).fill("Test");
  await page.getByLabel("Nom", { exact: true }).fill("Formulaire");
  await page.getByLabel("Courriel", { exact: true }).fill("test@example.com");
  await page.getByLabel("Téléphone", { exact: true }).fill("079 123 45 67");
  await page.getByLabel("Entreprise", { exact: true }).fill("Entreprise test");
  await page.getByLabel("Métier", { exact: true }).fill("Sanitaire");
};

test("the event registration lands on its confirmation", async ({ page }) => {
  await page.goto("/evenement");
  await fill_every_field(page);
  await page.getByRole("button", { name: "Je réserve ma place" }).click();
  await expect(page).toHaveURL(/\/evenement\/merci$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Votre place est réservée",
  );
});

test("the request to join lands on its confirmation", async ({ page }) => {
  await page.goto("/");
  await fill_every_field(page);
  await page.getByRole("button", { name: "Je rejoins le réseau" }).click();
  await expect(page).toHaveURL(/\/merci$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Votre demande est envoyée",
  );
});
