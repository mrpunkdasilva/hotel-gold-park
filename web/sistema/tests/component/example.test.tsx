import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { AmetistaProvider } from "@opalacorp/ametista";
import HomePage from "@/app/page";
import BioPage from "@/app/bio/page";
import CorporativoPage from "@/app/corporativo/page";
import AvaliarPage from "@/app/avaliar/page";
import { AdminPageClient } from "@/app/admin/admin.client";
import { PrivacidadeView } from "@/app/privacidade/privacidade.view";

function renderWithAmetista(ui: React.ReactElement) {
  return render(<AmetistaProvider locale="pt-BR">{ui}</AmetistaProvider>);
}

describe("Hotel Gold Park product pages", () => {
  it("renders Produto 1 (Link-in-Bio /bio) with WhatsApp and B2B links", () => {
    renderWithAmetista(<BioPage />);
    expect(screen.getByRole("heading", { level: 1, name: /Hotel Gold Park/i })).toBeInTheDocument();
    expect(screen.getByText(/Reserva Direta no WhatsApp/i)).toBeInTheDocument();
    expect(screen.getByText(/Cotação Empresas & Vans/i)).toBeInTheDocument();
  });

  it("renders Produto 2 (Landing Page /) with rooms and simulator", () => {
    renderWithAmetista(<HomePage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Hotel Gold Park: conforto e tarifa direta/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/Simulador de Pré-Reserva Direta/i)).toBeInTheDocument();
  });

  it("renders /corporativo and /avaliar flows", () => {
    renderWithAmetista(<CorporativoPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Cotação Corporativa/i }),
    ).toBeInTheDocument();

    renderWithAmetista(<AvaliarPage />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Como foi sua estadia/i }),
    ).toBeInTheDocument();
  });

  it("renders Produto 3 (Painel Admin /admin) auth gate and /privacidade notice", () => {
    renderWithAmetista(<AdminPageClient />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Painel Administrativo/i }),
    ).toBeInTheDocument();
    expect(screen.getByLabelText(/Token Administrativo/i)).toBeInTheDocument();

    renderWithAmetista(<PrivacidadeView />);
    expect(
      screen.getByRole("heading", { level: 1, name: /Política de Privacidade/i }),
    ).toBeInTheDocument();
  });
});
