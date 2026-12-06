import type { Page } from "@playwright/test";

export async function completeOnboarding(page: Page): Promise<void> {
  await page.locator('input[name="birthDate"]').fill("1995-04-12");
  await page.locator('input[name="heightCm"]').fill("180");
  await page.locator('input[name="weightKg"]').fill("80");
  await page.locator('button[type="submit"]').click();
}
