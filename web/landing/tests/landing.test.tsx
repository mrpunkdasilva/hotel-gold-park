import { render, screen } from "@testing-library/react";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import { HomeIsland } from "@/features/home/home.island";
import { CorporativoIsland } from "@/features/corporativo/corporativo.island";
import { AvaliarIsland } from "@/features/avaliar/avaliar.island";
import { PrivacidadeIsland } from "@/features/privacidade/privacidade.island";

describe("Produto 2 — Astro Landing Page Islands", () => {
  it("renders HomeIsland, CorporativoIsland, AvaliarIsland, and PrivacidadeIsland with zero serious a11y issues", async () => {
    const { container } = render(
      <>
        <HomeIsland />
        <CorporativoIsland />
        <AvaliarIsland />
        <PrivacidadeIsland />
      </>,
    );

    expect(
      screen.getByRole("heading", { level: 1, name: /Hotel Gold Park: conforto e tarifa direta/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: /Cotação Corporativa/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: /Como foi sua estadia/i })).toBeInTheDocument();
    expect(screen.getByRole("heading", { level: 1, name: /Política de Privacidade/i })).toBeInTheDocument();

    const results = await axe.run(container);
    const blocking = results.violations.filter(
      (v) => v.impact === "serious" || v.impact === "critical",
    );
    expect(blocking).toEqual([]);
  });
});
