# Test Plan — Hotel Gold Park

> **Squad:** Squad 4 — Qualidade, Segurança & Infra (`qa-engineer`, `cybersec-engineer`, `devops-sre`)
> **Produtos cobertos:** (1) Link-in-Bio (`/bio`), (2) Landing Page de Reserva Direta (`/` + `/corporativo` + `/avaliar`), (3) Sistema Completo (`api/` + `/admin`)
> **Referências:** `spec/qa/testing-strategy.md`, `spec/qa/release-checklist.md`, `web/vitest.config.ts`, `web/playwright.config.ts`, `api/vitest.config.ts`

---

## 1. Pirâmide de Testes e Comandos

| Camada | Escopo | Diretório | Ferramenta / Runner | Comando |
| :--- | :--- | :--- | :--- | :--- |
| **Policy & Secrets** | `.env` bloqueado, padrões de segredos, `@opalacorp/ametista` exclusivo (zero `<div>` / `index.tsx`) | Repo inteiro / `web/src/` | `fulgur` (`Makefile`) | `make pr-check` |
| **Web Unit** | Cálculo de diárias/economia OTA, formatação de link WhatsApp, validadores Zod | `web/tests/unit/*.test.ts` | Vitest (`jsdom`) | `npm --prefix web run test:unit` |
| **Web Component** | Views MVVM e componentes `@opalacorp/ametista` em estados `loading`, `empty`, `error`, `success` | `web/tests/component/*.test.tsx` | Vitest + React Testing Library | `npm --prefix web run test:component` |
| **Web Integration** | Route Handlers / cliente HTTP da `api/` | `web/tests/integration/*.test.ts` | Vitest | `npm --prefix web run test:integration` |
| **Web Accessibility** | Zero violações `serious` ou `critical` WCAG 2.1 AA | `web/tests/a11y/*.test.tsx` | Vitest + `axe-core` | `make test-a11y` |
| **Web E2E Smoke** | Jornadas críticas de conversão em Desktop Chrome e Mobile (`360px` / Pixel 5) | `web/e2e/smoke.spec.ts` | Playwright | `make test-e2e` |
| **Web E2E A11y & Perf** | Auditoria `axe-core` em navegador real + orçamento de carregamento | `web/e2e/a11y-perf.spec.ts` | Playwright + `@axe-core/playwright` | `npm --prefix web run test:perf` |
| **API Unit** | Regras de domínio (reservas, cotações B2B, filtro pós-check-out) | `api/tests/unit/*.test.ts` | Vitest (`node`) | `npm --prefix api run test:unit` |
| **API Integration** | Controllers, guards de autenticação (`401`/`403`), persistência, envelopes de erro | `api/tests/integration/*.test.ts` | Vitest (`node`) | `npm --prefix api run test:integration` |
| **API Contract** | Allowlist estrita de DTOs conforme `spec/architecture/api-contract.md` (zero vazamento de PII/DB) | `api/tests/contract/*.test.ts` | Vitest (`node`) | `npm --prefix api run test:contract` |

---

## 2. Cobertura por Produto

### 2.1 Link-in-Bio (`/bio`)

| ID | Cenário | Camada | Critério de Verificação |
| :--- | :--- | :--- | :--- |
| `BIO-01` | Renderização dos links principais (Reserva Direta WhatsApp, Cotação Empresas/Vans, Como Chegar, Avaliar Estadia) | Component + E2E Smoke | Todos os CTAs visíveis, textos corretos e ícones/componentes `@opalacorp/ametista` |
| `BIO-02` | CTA de WhatsApp (`+55 11 98147-3600`) gera URL `wa.me` com mensagem pré-preenchida e encoding válido | Unit + E2E Smoke | `href` inicia com `https://wa.me/5511981473600?text=` sem caracteres quebrados |
| `BIO-03` | Viewport mobile `360px` sem overflow horizontal nem toque acidental | E2E Smoke (Pixel 5 / 360px) | `scrollWidth <= clientWidth`; área de toque mínima `44x44px` |
| `BIO-04` | Auditoria `axe-core` na rota `/bio` | A11y + E2E A11y | 0 violações `serious` ou `critical` (contraste, landmarks, `aria-label`) |

### 2.2 Landing Page (`/`, `/corporativo`, `/avaliar`)

| ID | Cenário | Camada | Critério de Verificação |
| :--- | :--- | :--- | :--- |
| `LP-01` | Simulador de Reserva Direta (`/`) calcula diárias e exibe CTA para WhatsApp sem armazenar dados sensíveis | Unit + Component + E2E | Validação de datas (check-out > check-in), cálculo correto, redirect/link WhatsApp funcional |
| `LP-02` | Formulário de Cotação Corporativa (`/corporativo`) para equipes/vans valida campos obrigatórios e envia para `api/` ou WhatsApp | Component + Integration + E2E | Estados `loading`, `success`, `error` tratados; rejeição de entrada inválida com mensagem amigável |
| `LP-03` | Fluxo Pós-Check-out (`/avaliar`) direciona nota alta para Google Avaliações e nota baixa para canal interno de melhoria | Unit + Component + E2E | Regra de roteamento determinística e sem coleta de CPF/cartão |
| `LP-04` | SEO técnico e metadados públicos (`<title>`, `description`, Open Graph, `robots.txt`, `sitemap.xml`) | E2E Smoke / Integration | Tags presentes e sem `noindex` acidental em produção |
| `LP-05` | Responsividade `360px` mobile + Desktop `1280px+` e orçamento de performance | E2E Smoke + E2E Perf | Zero quebra de layout em `360px`; sem erros no console (`console.error` = 0) |
| `LP-06` | Auditoria `axe-core` em `/`, `/corporativo`, `/avaliar` | A11y + E2E A11y | 0 violações `serious` ou `critical`; navegação por teclado funcional |

### 2.3 Sistema Completo (`api/` + `/admin`)

| ID | Cenário | Camada | Critério de Verificação |
| :--- | :--- | :--- | :--- |
| `SYS-01` | Endpoints protegidos de `/admin` e `api/` rejeitam requisições sem sessão/token válido | API Integration | Retorno `401 Unauthorized` ou `403 Forbidden`; nunca vaza stack trace |
| `SYS-02` | CRUD de Quartos, Reservas Diretas, Cotações B2B e Avaliações | API Unit + Integration | Regras de disponibilidade e transição de status validadas no servidor |
| `SYS-03` | Contratos de resposta (`DTO allowlists`) não expõem colunas internas de banco nem dados pessoais excessivos | API Contract | Testes de contrato falham se campo não listado em `api-contract.md` aparecer no payload |
| `SYS-04` | Painel `/admin` renderiza tabelas/filtros exclusivamente com `@opalacorp/ametista` e trata estados `loading`/`empty`/`error` | Web Component + `make check-ametista` | `make check-ametista` passa com 0 falhas; estados assíncronos cobertos |
| `SYS-05` | Fluxo LGPD no sistema: registro de opt-out (`nao-contatar`) bloqueia novos disparos e não armazena CPF/cartão no MVP | API Unit + Integration | Flag `optOut` respeitada; schema/DTO rejeita ou não possui campos de CPF/cartão |

---

## 3. Portões Obrigatórios de Aceite (DoD / Release)

1. `make pr-check` (`check-ametista` + `check-secrets`) passa com **0 falhas e 0 avisos**.
2. CI (`.github/workflows/ci.yaml`) verde em `checks`, `web` (lint, typecheck, test, test:a11y, build) e `api` (lint, typecheck, test, build).
3. `make test-e2e` passa em **Desktop Chrome** e **Pixel 5 / 360px** sem erros de console.
4. `axe-core` retorna **0 violações `serious` ou `critical`** em todas as rotas públicas e `/admin`.
5. Checklist de `spec/security/lgpd-checklist.md` 100% verificado antes do deploy em produção.
