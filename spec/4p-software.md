# 4P (Engenharia de Software) — Hotel Gold Park

> **Documento:** Spec de Produto Digital · **Projeto:** Portal de Reserva Direta & Cotação Corporativa
> **Cliente:** Gold Park Hotel Ltda. - ME (CNPJ `42.896.201/0001-69`) — Av. Itararé, 26, Parque Paulista / Vila Bela, Franco da Rocha - SP
> **Canal principal:** WhatsApp `(11) 98147-3600`, telefone fixo `(11) 4443-7020` e site `hotelgoldpark.com.br`
> **Insumo:** [00-dossie.md](file:///home/mrpunkdasilva/opalacorp/opala-consultoria/projects/hotel-gold-park/spec/00-dossie.md) · **Status:** rascunho para validação na call de diagnóstico

Framework dos 4P de Engenharia de Software (Pressman): **Produto · Processo · Pessoas · Projeto**.

---

## P1 — PRODUTO (o que vamos construir)

### 1.1 Visão do produto

> "O hóspede ou gestor corporativo consulta quartos, simula a estadia e envia uma pré-reserva direta ou cotação para equipe em menos de 1 minuto pelo celular, economizando a comissão das OTAs e reduzindo o atendimento manual na recepção."

### 1.2 Objetivos de negócio (o que o software precisa entregar)

| # | Objetivo | Indicador |
|---|---|---|
| G1 | Aumentar reservas diretas (reduzindo dependência de Booking/OTAs) | % de reservas iniciadas pelo portal direto vs. OTAs em 60 dias |
| G2 | Agilizar cotações corporativas (equipes, vans, múltiplas diárias) | Tempo médio de resposta da recepção e nº de cotações B2B enviadas/mês |
| G3 | Melhorar a reputação digital (Google 3,9 -> 4,2+) | Nº de novas avaliações 4–5 estrelas coletadas via fluxo pós-check-out |

### 1.3 Usuários do sistema

| Persona | Papel | O que precisa |
|---|---|---|
| **Hóspede / Viajante** | Principal | Ver fotos reais dos quartos Duplo/Triplo, comodidades, localização e garantir tarifa direta melhor que na OTA |
| **Gestor / Empresa (B2B)** | Secundário (alto valor) | Cotar múltiplos quartos/dias rapidamente, confirmar estacionamento para van e pedir NF-e |
| **Recepção / Sócio (Josiel)** | Operador | Receber pré-reservas já estruturadas no WhatsApp (datas, nº de hóspedes, tipo de quarto) e enviar link de avaliação após o check-out |

### 1.4 Escopo do MVP

**Incluído (MVP):**
1. **Landing / Site otimizado mobile-first** com apresentação clara de quartos (Duplo, Triplo), café da manhã, recepção 24h, estacionamento para vans e mapa de acesso (Av. Itararé / Juquery).
2. **Simulador de Pré-Reserva Direta** (check-in, check-out, adultos, tipo de quarto) que gera resumo formatado direto para o WhatsApp do hotel com vantagem declarada de reserva direta.
3. **Módulo de Cotação Corporativa / Grupos** (nome da empresa, nº de quartos, período, necessidade de vaga para van/caminhão leve, solicitação de NF-e/boleto).
4. **Gerador de Link de Pós-Check-out (Avaliação Assistida)** — página simples onde o hóspede dá nota rápida (1–5): notas 4–5 direcionam para avaliação no Google; notas 1–3 abrem feedback privado direto para a gerência antes de virar reclamação pública.

**Fora do escopo (fases seguintes):**
- Motor de pagamento online com cartão de crédito (gateway/split) e mapa de quartos em tempo real (PMS completo).
- Integração bidirecional via API com Booking.com / Channel Manager (iCal/OTA sync).
- Check-in digital com upload de documentos e assinatura eletrônica (FNRH automática).

### 1.5 Histórias de usuário (priorizadas)

| ID | Prioridade | Como | Quero | Para que |
|---|---|---|---|---|
| US-01 | **Must** | Hóspede no celular | selecionar datas, nº de pessoas e tipo de quarto (Duplo/Triplo) | enviar minha pré-reserva direta no WhatsApp sem ter que explicar tudo do zero |
| US-02 | **Must** | Gestor de empresa | preencher uma cotação rápida para equipe (qtd. quartos + período + vaga van + NF-e) | receber um orçamento corporativo rápido sem ficar esperando na linha |
| US-03 | **Must** | Recepcionista / Sócio | enviar um link curto de satisfação após o check-out do hóspede | direcionar clientes satisfeitos ao Google e tratar insatisfações internamente |
| US-04 | Should | Hóspede | ver fotos atualizadas, comodidades e distância até pontos de Franco da Rocha | confiar na hospedagem antes de reservar direto |
| US-05 | Could | Sócio (Josiel) | acompanhar quantos cliques/solicitações de reserva direta entraram no mês | medir se o site está pagando o investimento frente às comissões da Booking |

**Critérios de aceitação do fluxo principal:**
- O simulador valida data de saída posterior à data de entrada e bloqueia envio sem telefone/nome do solicitante.
- Ao confirmar, abre o WhatsApp (`wa.me/5511981473600`) com mensagem pré-preenchida e legível, com fallback de cópia do texto caso o usuário esteja sem WhatsApp Web.
- O fluxo de avaliação pós-check-out separa explicitamente nota ≥ 4 (CTA para Google Meu Negócio) de nota ≤ 3 (formulário interno de melhoria).

**Contrato do sistema (mensagem gerada para WhatsApp):**

```text
Olá, Hotel Gold Park! Gostaria de solicitar uma RESERVA DIRETA:
- Check-in: 15/05/2027 | Check-out: 17/05/2027 (2 diárias)
- Quarto: Duplo (2 hóspedes)
- Nome: Carlos Silva
- Telefone: (11) 99999-0000
- Observação: Chegada prevista após 20h, precisa de vaga no estacionamento.
```

### 1.6 Arquitetura e stack proposta

| Camada | Escolha | Justificativa |
|---|---|---|
| **Front** | Next.js (App Router) ou Astro (static-first) | Carregamento instantâneo em 4G e excelente SEO local |
| **Estilo** | Tailwind CSS (tokens simples e alto contraste) | Manutenção rápida e layout mobile-first consistente |
| **Estado/dados** | Formulários client-side com validação Zod | Zero complexidade de banco de dados no MVP |
| **Backend** | Route Handler leve (Vercel) apenas para feedback privado e contagem de eventos | Custo zero/mínimo, sem servidor dedicado |
| **Hospedagem** | Vercel (plano Hobby/Pro conforme tráfego) + domínio `hotelgoldpark.com.br` | SSL automático, CDN global e deploy contínuo |
| **Integrações** | Deep link WhatsApp (`wa.me`), Google Maps Embed, Google Reviews link | Custo zero de API e adoção imediata pela recepção |
| **Métricas** | Plausible / Vercel Analytics + eventos de clique no botão de reserva | Mede conversão real em leads de WhatsApp |

**Alternativa registrada:** Na Fase 2, caso o hotel queira reserva instantânea com cartão e inventário de quartos, integrar com motor de reservas/PMS existente (ex.: Hospedin/Cloudbeds) ou evoluir para painel administrativo com PostgreSQL.

### 1.7 Requisitos não funcionais

| ID | Requisito | Meta |
|---|---|---|
| NF-01 | Mobile-first | Layout testado a 360px (maioria dos acessos de viajantes vem do celular) |
| NF-02 | Performance | LCP < 2,5s em 4G; imagens em WebP otimizadas |
| NF-03 | Disponibilidade | ≥ 99,9% na CDN da Vercel |
| NF-04 | Segurança/privacidade | HTTPS obrigatório; minimização de dados (LGPD: sem armazenar CPF/cartão no MVP; aviso claro de contato) |
| NF-05 | Acessibilidade | Contraste WCAG AA, labels em todos os inputs, navegação por teclado e `alt` nas fotos |
| NF-06 | SEO local | Schema.org `Hotel` / `LocalBusiness`, título com "Hotel em Franco da Rocha SP", sitemap.xml |

### 1.8 Telas / fluxo

```text
/                  Página principal (Quartos, Diferenciais, Simulador Reserva Direta, Mapa)
/corporativo       Cotação rápida para empresas, equipes e vans (NF-e / múltiplas diárias)
/avaliar           Fluxo rápido pós-check-out (triagem Google vs. feedback interno)
/privacidade       Política de privacidade enxuta (LGPD)
```

---

## P2 — PROCESSO (como vamos construir)

### 2.1 Metodologia

Entrega enxuta em 2 sprints semanais (Kanban visual), com validação assíncrona via WhatsApp e 1 call de revisão de 20 minutos ao final da Sprint 1.

### 2.2 Fases e entradas/saídas

| Fase | Atividades | Entregável / Definição de pronto |
|---|---|---|
| **F0 — Descoberta** | Call de 30 min com Josiel/gerência, coleta de fotos reais dos quartos e confirmação do WhatsApp | Briefing fechado + acesso ao domínio/DNS |
| **F1 — UX/UI** | Protótipo navegável das 3 telas principais + aprovação de textos | Layout aprovado no celular |
| **F2 — Desenvolvimento MVP** | Implementação Next.js/Astro, simulador WhatsApp, `/corporativo` e `/avaliar` | Ambiente de preview no ar |
| **F3 — Conteúdo & SEO** | Otimização de fotos, Schema.org `Hotel`, textos de quartos e tarifa direta | SEO local validado |
| **F4 — QA** | Testes em 360px, validação dos links `wa.me`, Lighthouse ≥ 90 | Checklist de QA zerado |
| **F5 — Go-live** | Apontamento do domínio `hotelgoldpark.com.br`, configuração de Analytics | Site em produção |
| **F6 — Suporte (30d)** | Acompanhamento de conversões e ajustes finos pós-lançamento | Relatório de 30 dias |

### 2.3 Estratégia de testes

| Tipo | O que cobrir | Ferramenta |
|---|---|---|
| Unitário | Validação de datas (check-out > check-in), cálculo de diárias e formatação da mensagem WhatsApp | Vitest |
| Integração | Envio de feedback privado (`/avaliar`) e validação de campos obrigatórios | Testing Library / curl |
| E2E | Fluxo completo de pré-reserva e cotação corporativa no mobile (360px) | Playwright / manual assistido |
| Performance/SEO | LCP < 2,5s, SEO local, acessibilidade AA | Lighthouse |

**Cenários de aceitação mínimos:**
1. Hóspede seleciona check-in/check-out válidos e envia pré-reserva para o WhatsApp formatado corretamente.
2. Gestor corporativo preenche cotação para 3 quartos + van e recebe confirmação de envio.
3. Hóspede marca nota 5 em `/avaliar` e é direcionado ao link oficial de avaliação no Google; nota 2 abre campo de feedback interno.

### 2.4 Qualidade e operação

- Lint/Typecheck automatizado antes de cada deploy.
- Repositório Git privado com preview deploy por pull request.
- Rollback instantâneo pela Vercel em caso de falha pós-publicação.

### 2.5 Mudanças de escopo

- Qualquer funcionalidade fora dos 4 itens do MVP (ex.: pagamento online, integração com Booking) entra no backlog da Fase 2 com orçamento separado mediante aceite escrito.

---

## P3 — PESSOAS (quem participa)

### 3.1 Time do projeto

| Papel | Responsabilidade | Dedicação estimada |
|---|---|---|
| **Product Owner (cliente — Josiel / Gerência)** | Validar fotos, tarifas-base, fluxo de WhatsApp e aprovar go-live | 1–2h/semana |
| **Dev full-stack (Opala)** | Arquitetura, front-end, integrações WhatsApp, SEO e deploy | 24h totais |
| **Designer UI (Opala)** | Direção visual, hierarquia mobile-first e tratamento de fotos | 6h totais |
| **QA (Opala)** | Testes de fluxo, responsividade 360px e Lighthouse | 4h totais |

### 3.2 Stakeholders e governança

| Stakeholder | Interesse | Como é informado |
|---|---|---|
| **Josiel Silva Medeiros (Sócio)** | Reduzir comissões de OTAs e atrair contratos corporativos | WhatsApp + call semanal de 20 min |
| **Equipe da Recepção (24h)** | Receber pedidos organizados sem perder tempo digitando tudo | Guia rápido em PDF + vídeo de 3 min |
| **Hóspede / Empresa** | Reservar rápido, sem dúvida e com melhor preço direto | Interface clara e resposta ágil |

### 3.3 Comunicação

- Canal único de aprovação: grupo/conversa no WhatsApp com o decisor.
- Código e documentação técnica mantidos pela Opala Consultoria.

### 3.4 Capacitação entregue

- Vídeo curto (3 minutos) para a recepção explicando como responder às pré-reservas diretas e como enviar o link `/avaliar` no check-out.

---

## P4 — PROJETO (escopo, prazo, custo, risco)

### 4.1 Estimativa e cronograma

| Semana | Fase | Marcos |
|---|---|---|
| **S1** | F0 + F1 | Call de diagnóstico, coleta de fotos/acessos e aprovação do layout |
| **S2** | F2 + F3 | Desenvolvimento do portal, simulador, módulo corporativo e SEO local |
| **S3** | F4 + F5 | QA completo, testes no celular e publicação em `hotelgoldpark.com.br` |
| **S4–S7** | F6 | Acompanhamento pós-go-live (30 dias) e medição de reservas diretas |

**Estimativa total:** 34 horas (dev, design, QA e gestão).
**Buffer:** 15% para eventuais atrasos no envio de fotos dos quartos ou acesso ao DNS do domínio.

### 4.2 Riscos

| # | Risco | Prob. | Impacto | Resposta |
|---|---|---|---|---|
| R1 | Fotos atuais dos quartos serem de baixa qualidade | Alta | Alto | Orientar o cliente com checklist simples de fotos pelo celular (luz natural, quarto arrumado) antes do go-live |
| R2 | Recepção demorar para responder às pré-reservas no WhatsApp | Média | Alto | Criar respostas rápidas no WhatsApp Business e alinhar SLA de resposta com a gerência |
| R3 | Avaliações negativas continuarem por problemas físicos (manutenção/atendimento) | Média | Médio | Deixar explícito que o portal captura demanda e filtra feedback, mas manutenção física depende da operação do hotel |

### 4.3 Orçamento de infraestrutura (fase 1)

| Item | Custo |
|---|---|
| Hospedagem (Vercel Hobby/Starter) | R$ 0/mês |
| Domínio `.com.br` (já existente: `hotelgoldpark.com.br`) | ~R$ 40/ano (renovação do cliente) |
| Ferramentas (WhatsApp Business + Google Meu Negócio) | R$ 0/mês |
| **Total mensal recorrente** | **R$ 0/mês** |

### 4.4 Critérios de sucesso pós-go-live (30/60/90 dias)

| Prazo | Meta |
|---|---|
| **30 dias** | Portal no ar com LCP < 2,5s e primeiras 15+ solicitações de reserva/cotação via WhatsApp |
| **60 dias** | Redução mensurável de reservas via OTA para clientes recorrentes e +10 avaliações no Google |
| **90 dias** | Retorno sobre o investimento (ROI) validado pela economia em comissões + avaliação de Fase 2 |

### 4.5 Fase 2 (backlog já mapeado)

- Integração com PMS / motor de reservas online com pagamento via PIX/cartão.
- Área do cliente corporativo com histórico de estadias e solicitação recorrente de faturamento.

---

## Decisões pendentes (antes de sair do papel)

1. Confirmar quem administra o domínio `hotelgoldpark.com.br` (Registro.br / hospedagem atual).
2. Validar se o hotel já utiliza algum PMS (ex.: Hospedin) para evitar retrabalho operacional na recepção.
3. Confirmar se o WhatsApp `(11) 98147-3600` fica com a recepção 24h ou diretamente com o sócio/gerência.

## Fontes

- `projects/hotel-gold-park/spec/00-dossie.md` (acesso em 2027-01-01)
- `docs/Writerside/topics/decisoes/002-ticket-500-6000.md`
