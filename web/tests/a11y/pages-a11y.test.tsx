import { render } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { AmetistaProvider } from "@opalacorp/ametista";
import BioPage from "@/app/bio/page";
import HomePage from "@/app/page";
import CorporativoPage from "@/app/corporativo/page";
import AvaliarPage from "@/app/avaliar/page";
import { AdminPageClient } from "@/app/admin/admin.client";
import { PrivacidadeView } from "@/app/privacidade/privacidade.view";

async function expectNoSeriousViolations(ui: React.ReactElement) {
  const { container } = render(<AmetistaProvider locale="pt-BR">{ui}</AmetistaProvider>);
  const results = await axe.run(container);
  const seriousOrCritical = results.violations.filter(
    (v) => v.impact === "serious" || v.impact === "critical",
  );
  expect(seriousOrCritical).toEqual([]);
}

describe("Hotel Gold Park accessibility (axe-core)", () => {
  it("BioPage (/bio) has zero serious or critical violations", async () => {
    await expectNoSeriousViolations(<BioPage />);
  });

  it("HomePage (/) has zero serious or critical violations", async () => {
    await expectNoSeriousViolations(<HomePage />);
  });

  it("CorporativoPage (/corporativo) has zero serious or critical violations", async () => {
    await expectNoSeriousViolations(<CorporativoPage />);
  });

  it("AvaliarPage (/avaliar) has zero serious or critical violations", async () => {
    await expectNoSeriousViolations(<AvaliarPage />);
  });

  it("AdminPageClient (/admin) and PrivacidadeView (/privacidade) have zero serious or critical violations", async () => {
    await expectNoSeriousViolations(<AdminPageClient />);
    await expectNoSeriousViolations(<PrivacidadeView />);
  });
});
