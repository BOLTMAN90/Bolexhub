import { expect, test } from "@playwright/test";

test("smoke: core purchase path surfaces render", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /shop by category/i })).toBeVisible();

  await page.goto("/products");
  await expect(page.getByRole("heading", { name: /shop by age group/i })).toBeVisible();

  await page.goto("/cart");
  await expect(page.getByRole("heading", { name: /your shopping cart/i })).toBeVisible();
});
