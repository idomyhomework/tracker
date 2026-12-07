import { expect, test } from "@playwright/test";

test("shows a storage error instead of a blank screen when IndexedDB is unavailable", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(globalThis, "indexedDB", { value: undefined });
  });

  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Storage unavailable" }),
  ).toBeVisible();
  await expect(page.getByRole("button", { name: "Try again" })).toBeVisible();
});
