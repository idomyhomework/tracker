import { expect, test } from "@playwright/test";
import { completeOnboarding } from "./onboarding.js";
test("switching language translates the navigation and survives reload", async ({
  page,
}) => {
  await page.goto("/");
  await completeOnboarding(page);
  const nav = page.getByRole("navigation");
  await expect(nav.getByRole("button", { name: "Gym" })).toBeVisible();

  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("button", { name: "Language" }).click();
  await page.getByRole("button", { name: "Русский" }).click();
  await page.keyboard.press("Escape");

  await expect(nav.getByRole("button", { name: "Зал" })).toBeVisible();

  await page.reload();
  await expect(nav.getByRole("button", { name: "Зал" })).toBeVisible();
});

test.describe("on a Spanish device", () => {
  test.use({ locale: "es-ES" });

  test("first launch picks Spanish", async ({ page }) => {
    await page.goto("/");
    await completeOnboarding(page);
    await expect(
      page.getByRole("navigation").getByRole("button", { name: "Gimnasio" }),
    ).toBeVisible();
  });
});
