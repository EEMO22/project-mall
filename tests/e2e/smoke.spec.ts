import { test, expect } from "@playwright/test";

test("store home renders main heading", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /취향을 고르는 쇼핑/ })).toBeVisible();
});

test("admin path on store should not exist", async ({ page }) => {
  const response = await page.goto("/admin");
  expect(response?.status()).toBe(404);
});

test("unauthorized admin app access redirects to login", async ({ browser }) => {
  const adminPage = await browser.newPage();

  await adminPage.goto("http://127.0.0.1:3001/products");

  await expect(adminPage).toHaveURL(/\/login/);
});
