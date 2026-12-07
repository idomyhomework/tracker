import { expect, test, type Page } from "@playwright/test";
import { completeOnboarding } from "./onboarding.js";

async function openProfileSettings(page: Page): Promise<void> {
  await page.getByRole("button", { name: "Settings" }).click();
  await page.getByRole("button", { name: "Profile" }).click();
}

test("onboarding values are shown in Settings after reload", async ({
  page,
}) => {
  await page.goto("/");
  await completeOnboarding(page);
  await expect(page.getByRole("button", { name: "Settings" })).toBeVisible();

  await page.reload();
  await openProfileSettings(page);

  await expect(page.locator('input[name="birthDate"]')).toHaveValue(
    "1995-04-12",
  );
  await expect(page.locator('input[name="heightCm"]')).toHaveValue("180");
  await expect(page.locator('input[name="weightKg"]')).toHaveValue("80");
});

test("a weight edited in Settings survives reload", async ({ page }) => {
  await page.goto("/");
  await completeOnboarding(page);
  await expect(page.getByRole("button", { name: "Settings" })).toBeVisible();
  await openProfileSettings(page);
  await page.locator('input[name="weightKg"]').fill("82.5");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page.getByRole("status")).toHaveText("Saved");

  await page.reload();
  await openProfileSettings(page);

  await expect(page.locator('input[name="weightKg"]')).toHaveValue("82.5");
});
