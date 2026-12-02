import { expect, test } from "@playwright/test";

const pages = [
  { path: "/", heading: /quality generic formulations/i },
  { path: "/about", heading: /at a glance/i },
  { path: "/products", heading: /our products/i },
  { path: "/certifications", heading: /certifications & quality/i },
  { path: "/contact", heading: /request a quote/i },
];

for (const { path, heading } of pages) {
  test(`${path} renders with a single h1 and a title`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(heading);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page).toHaveTitle(/Vartiz/);
  });
}

test("main navigation reaches every page", async ({ page, isMobile }) => {
  await page.goto("/");
  for (const label of ["About", "Products", "Certifications", "Contact"]) {
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    const nav = page.getByRole("navigation", { name: isMobile ? "Mobile" : "Main" });
    await nav.getByRole("link", { name: label, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${label.toLowerCase()}$`));
    await expect(page.getByRole("navigation", { name: isMobile ? "Mobile" : "Main" })).toHaveCount(isMobile ? 0 : 1);
  }
});

test("unknown routes show the 404 page", async ({ page }) => {
  const res = await page.goto("/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", { name: "Page not found" })).toBeVisible();
});

test("sitemap and robots are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  expect(xml).toContain("/products/paracetamol-tablets-500-mg");
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap:");
});
