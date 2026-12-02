import { expect, test } from "@playwright/test";

test.describe("contact / quote form", () => {
  test("shows accessible validation errors and focuses the first invalid field", async ({ page }) => {
    await page.goto("/contact");
    await page.getByRole("button", { name: "Send inquiry" }).click();

    const name = page.getByLabel(/Full name/);
    await expect(name).toBeFocused();
    await expect(name).toHaveAttribute("aria-invalid", "true");
    await expect(page.getByText("Please enter your full name.")).toBeVisible();
    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();

    await page.getByLabel(/Email/).fill("not-an-email");
    await page.getByRole("button", { name: "Send inquiry" }).click();
    await expect(page.getByText("Please enter a valid email address.")).toBeVisible();
  });

  test("submits a valid inquiry and shows a confirmation", async ({ page }) => {
    await page.goto("/contact");
    await page.getByLabel(/Full name/).fill("Test Buyer");
    await page.getByLabel(/Company/).fill("Example Distributors");
    await page.getByLabel(/Email/).fill("buyer@example.com");
    await page.getByLabel(/Country/).fill("Kenya");
    await page.getByLabel(/Inquiry type/).selectOption("Quote request");
    await page.getByLabel(/Message/).fill("Please share pricing for 20,000 strips of paracetamol 500 mg.");
    await page.getByRole("button", { name: "Send inquiry" }).click();

    const success = page.getByTestId("inquiry-success");
    await expect(success).toBeVisible();
    await expect(success).toContainText(/INQ-/);
    await expect(success).toBeFocused();
  });
});
