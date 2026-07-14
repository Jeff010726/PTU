import { expect, test } from "@playwright/test";

const routes = [
  "/",
  "/prestamo",
  "/como-funciona",
  "/seguridad",
  "/ayuda",
  "/contacto",
  "/descargar",
  "/nosotros",
  "/recursos",
  "/recursos/entender-apr",
  "/recursos/elegir-prestamo",
  "/recursos/evitar-fraude",
  "/legal/privacidad",
];

for (const viewport of [
  { name: "desktop", width: 1440, height: 1000 },
  { name: "mobile", width: 390, height: 844 },
]) {
  test.describe(viewport.name, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } });

    for (const route of routes) {
      test(`${route} renders without horizontal overflow`, async ({ page }) => {
        const response = await page.goto(route, { waitUntil: "domcontentloaded" });
        expect(response?.status()).toBe(200);
        await expect(page.locator("header")).toBeVisible();
        await expect(page.locator("main h1")).toBeVisible();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(overflow).toBeLessThanOrEqual(1);
        const brokenImages = await page.evaluate(() =>
          Array.from(document.images).filter((image) => image.complete && image.naturalWidth === 0).length,
        );
        expect(brokenImages).toBe(0);
      });
    }
  });
}

test("homepage interactions and reference screenshots", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(".trustHeroImage")).toBeVisible();
  await page.waitForLoadState("networkidle");
  await page.screenshot({ path: "test-results/home-desktop.png", fullPage: true });

  const amount = page.locator("#amount");
  await amount.press("End");
  await expect(page.locator(".calculatorControls label").first().locator("strong")).toHaveText("$40,000");

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Abrir menú" }).click();
  await expect(page.getByRole("navigation", { name: "Navegación móvil" })).toBeVisible();
  await page.screenshot({ path: "test-results/home-mobile.png", fullPage: true });
});
