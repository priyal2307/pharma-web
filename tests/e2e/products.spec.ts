import { expect, test } from "@playwright/test";

test.describe("product catalog", () => {
  test("search narrows results and syncs to the URL", async ({ page }) => {
    await page.goto("/products");
    const count = page.getByTestId("result-count");
    await expect(count).toHaveText(/Showing 22 of 22/);

    await page.getByLabel("Search").fill("amlodipine");
    await expect(count).toHaveText(/Showing 1 of 22/);
    await expect(page.getByTestId("product-card")).toHaveCount(1);
    await expect(page).toHaveURL(/q=amlodipine/);
  });

  test("filters by category and dosage form, and clears", async ({ page }) => {
    await page.goto("/products");
    await page.getByLabel("Category").selectOption("Anti-infectives");
    await page.getByLabel("Dosage form").selectOption("Injection");
    await expect(page.getByTestId("product-card")).toHaveCount(1);
    await expect(page.getByTestId("product-card")).toContainText("Ceftriaxone");

    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.getByTestId("result-count")).toHaveText(/Showing 22 of 22/);
  });

  test("filters are restored from a shared URL", async ({ page }) => {
    await page.goto("/products?category=Cardiovascular");
    await expect(page.getByLabel("Category")).toHaveValue("Cardiovascular");
    await expect(page.getByTestId("product-card")).toHaveCount(3);
  });

  test("shows an empty state when nothing matches", async ({ page }) => {
    await page.goto("/products?q=zzzz");
    await expect(page.getByText("No products match your filters.")).toBeVisible();
  });

  test("product detail page shows specs and links to a pre-filled quote form", async ({ page }) => {
    await page.goto("/products");
    await page.getByRole("link", { name: "Azithromycin Tablets IP 500 mg" }).click();
    await expect(page).toHaveURL(/\/products\/azithromycin-tablets-500-mg$/);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("Azithromycin Tablets IP");
    await expect(page.getByText("Alu-PVC blister")).toBeVisible();

    await page.getByRole("link", { name: "Request a quote" }).last().click();
    await expect(page.getByLabel(/Product\(s\) of interest/)).toHaveValue("Azithromycin Tablets IP 500 mg");
  });
});
