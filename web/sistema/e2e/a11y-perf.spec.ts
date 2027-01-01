import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const PUBLIC_ROUTES = ["/", "/bio", "/corporativo", "/avaliar", "/privacidade", "/admin"];

test.describe("Accessibility & performance checks across all routes", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`${route} has no serious or critical axe violations and loads within budget`, async ({
      page,
    }) => {
      const start = Date.now();
      await page.goto(route, { waitUntil: "domcontentloaded" });
      const elapsedMs = Date.now() - start;
      expect(elapsedMs).toBeLessThan(5000);

      const results = await new AxeBuilder({ page }).analyze();
      const blocking = results.violations.filter(
        (v) => v.impact === "serious" || v.impact === "critical",
      );
      expect(blocking).toEqual([]);
    });
  }
});
