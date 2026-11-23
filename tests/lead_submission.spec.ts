import { expect, type Page, test } from "@playwright/test";

const fill_shared_fields = async (page: Page) => {
  await page.getByLabel("Prénom", { exact: true }).fill("Test");
  await page.getByLabel("Nom", { exact: true }).fill("Formulaire");
  await page.getByLabel("Courriel", { exact: true }).fill("test@example.com");
  await page.getByLabel("Entreprise", { exact: true }).fill("Entreprise test");
};

test("the event registration without its confirmation mail stays on the form", async ({
  page,
}) => {
  await page.goto("/evenement");
  await fill_shared_fields(page);
  await page.getByLabel("Téléphone", { exact: true }).fill("079 123 45 67");
  await page.getByLabel("Corps de métier", { exact: true }).fill("Sanitaire");
  await page.getByRole("button", { name: "Je réserve ma place" }).click();
  await expect(page.getByRole("alert")).toHaveText(
    "L'envoi de votre réservation a échoué. Réessayez dans un instant.",
  );
  await expect(page).toHaveURL(/\/evenement$/);
});

test("the request to join lands on its confirmation", async ({ page }) => {
  await page.goto("/");
  await fill_shared_fields(page);
  await page.getByLabel("Métier", { exact: true }).fill("Sanitaire");
  await page.getByRole("button", { name: "Je rejoins le réseau" }).click();
  await expect(page).toHaveURL(/\/merci$/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Votre demande est envoyée",
  );
});
