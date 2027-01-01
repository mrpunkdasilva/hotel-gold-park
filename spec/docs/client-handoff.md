# Guia Operacional do Cliente — Hotel Gold Park

**Unidade:** Hotel Gold Park (`Gold Park Hotel Ltda. - ME` — CNPJ `42.896.201/0001-69`)
**Endereço:** Av. Itararé, 26 – Parque Paulista / Vila Bela, Franco da Rocha - SP (CEP `07842-000`)
**Canais oficiais:** WhatsApp `+55 11 98147-3600` (`(11) 98147-3600`) | Telefone fixo `(11) 4443-7020` | Instagram `@hotelgoldpark`

Este guia foi feito para a recepção 24 horas e a gerência do Hotel Gold Park operarem o novo ecossistema digital no dia a dia, reduzindo comissões pagas a plataformas de terceiros (Booking, Kayak, Trivago), agilizando cotações para empresas com vans e fortalecendo a nota do hotel no Google Avaliações.

---

## 1. Visão Geral: Os 3 Produtos em Operação

| Produto | Endereço (Rota) | Para que serve no dia a dia |
| :--- | :--- | :--- |
| **Produto 1 — Link-in-Bio** | `/bio` | Cartão de acesso rápido para o link da bio do Instagram (`@hotelgoldpark`) e QR Code no balcão da recepção. |
| **Produto 2 — Portal de Reserva Direta** | `/`, `/corporativo`, `/avaliar`, `/privacidade` | Site focado em converter hóspedes direto no WhatsApp (`(11) 98147-3600`), captar empresas/equipes e filtrar avaliações após o check-out. |
| **Produto 3 — Painel Administrativo** | `/admin` | Painel interno da recepção e gerência para controlar quartos, confirmar pré-reservas, acompanhar cotações B2B e tratar feedbacks privados. |

---

## 2. Como Usar Cada Página no Dia a Dia

### 2.1. Link-in-Bio (`/bio`)
Ideal para celular. Mostra o perfil do Hotel Gold Park (`Recepção 24h`, endereço, WhatsApp `(11) 98147-3600`, telefone fixo `(11) 4443-7020` e diferenciais) e os **Links rápidos**:
- **Reserva Direta no WhatsApp**: abre conversa pronta para o hóspede consultar disponibilidade.
- **Cotação Corporativa**: leva direto para `/corporativo`.
- **Como Chegar**: abre a rota no Google Maps para `Av. Itararé, 26, Franco da Rocha - SP`.
- **Avaliar Estadia**: leva para `/avaliar`.
- Link no rodapé para abrir o site completo (`/`).

**Onde divulgar `/bio`:**
1. Colocar `https://hotelgoldpark.com.br/bio` (ou o domínio publicado) no campo de site da bio do Instagram `@hotelgoldpark`.
2. Imprimir um QR Code apontando para `/bio` e deixar no balcão da recepção 24h para hóspedes salvarem o contato e avaliarem o hotel.

---

### 2.2. Site Principal e Simulador de Reserva Direta (`/`)
Apresenta os diferenciais reais do hotel (**Café da Manhã Incluso**, **Recepção 24 Horas**, **Estacionamento para Vans**, **Ar-Condicionado & Wi-Fi**), o catálogo de acomodações (**Quarto Duplo** para até 2 hóspedes e **Quarto Triplo** para até 3 hóspedes) e o **Simulador de Pré-Reserva Direta**.

**O que acontece quando o hóspede preenche o Simulador:**
1. O hóspede informa `Data de Check-in`, `Data de Check-out`, `Tipo de Quarto` (`Duplo` ou `Triplo`), `Número de Hóspedes`, `Nome Completo`, `Telefone / WhatsApp` e `Observações` (por exemplo: chegada após 20h ou vaga para van).
2. Ao clicar em **Enviar Pré-Reserva no WhatsApp**, o sistema:
   - Registra a pré-reserva no sistema para aparecer na fila do `/admin`.
   - Abre automaticamente o WhatsApp do hotel (`+55 11 98147-3600`) com a mensagem já formatada (`Check-in`, `Check-out`, quantidade de diárias, quarto, nome e telefone) — e oferece o botão **Copiar resumo** caso o cliente esteja no computador sem WhatsApp Web aberto.

**Como a recepção deve responder no WhatsApp:**
1. Conferir a disponibilidade real da categoria pedida para as datas informadas.
2. Responder rápido reforçando a vantagem da reserva direta (sem taxa de aplicativo, café da manhã e estacionamento inclusos) e informar o valor fechado + forma de garantia (PIX ou pagamento no balcão, conforme política do hotel).
3. Atualizar o status da pré-reserva no `/admin` para `CONFIRMED` (Confirmada).

---

### 2.3. Cotação Corporativa & Equipes (`/corporativo`)
Criada para gestores de obras, equipes técnicas, representantes comerciais e motoristas que precisam de vários quartos e vagas para vans ou caminhões leves.

**Campos preenchidos pela empresa:**
- `Nome da Empresa`, `Responsável pela Cotação`, `Telefone / WhatsApp`, `Data Prevista de Chegada`
- `Quantidade de Quartos` e `Diárias Estimadas`
- Caixas de seleção importantes:
  - **Precisa de vaga para van ou caminhão leve no estacionamento**
  - **Solicitar Nota Fiscal (NF-e) / condições de faturamento**
- `Detalhes adicionais` (ex.: preferência por quartos Duplos/Triplos ou horário de chegada).

**O que acontece ao enviar:**
- A cotação entra no `/admin` (aba **Cotações B2B**) com os selos de destaque (`Vaga Van` e `Requer NF-e`) e abre o WhatsApp `+55 11 98147-3600` com o resumo organizado.

---

### 2.4. Triagem de Avaliações Pós-Check-out (`/avaliar`)
Esta página protege e melhora a nota do hotel no Google Avaliações através de uma triagem simples de 1 a 5 estrelas:

- **Se o hóspede escolher 4 ou 5 estrelas:**
  - Aparece a mensagem de agradecimento e o botão **Avaliar no Google**, levando o cliente satisfeito direto para publicar a nota positiva no Google.
- **Se o hóspede escolher 1, 2 ou 3 estrelas:**
  - O sistema **não** direciona para o Google. Em vez disso, exibe o formulário **Queremos ouvir você diretamente** (`Seu nome`, `Quarto ou data da estadia` e `O que podemos melhorar?`).
  - Ao clicar em **Enviar Feedback Interno**, o relato vai para a aba **Reputação** do `/admin` (status `PENDING_MANAGEMENT`) e oferece também o botão **Falar com a gerência no WhatsApp**, permitindo resolver o problema antes que vire reclamação pública.

**Quando enviar `/avaliar`:**
- Até **2 horas após o check-out**, enviar pelo WhatsApp `+55 11 98147-3600` uma mensagem curta e cordial com o link `/avaliar`:

> "Olá, [Nome]! Obrigado por se hospedar no Hotel Gold Park. Sua opinião ajuda muito nossa equipe em Franco da Rocha. Leva menos de 1 minuto para avaliar sua estadia aqui: [link]/avaliar"

---

### 2.5. Política de Privacidade (`/privacidade`)
Página pública obrigatória pela LGPD (Lei Geral de Proteção de Dados). Informa de maneira transparente que o portal **não coleta CPF, RG nem dados de cartão de crédito** — apenas nome, telefone/WhatsApp, empresa (quando aplicável) e datas da estadia — e informa os canais oficiais (`(11) 98147-3600` e `(11) 4443-7020`) caso o hóspede peça exclusão de dados de contato.

---

## 3. Como Operar o Painel Administrativo (`/admin`)

### 3.1. Acesso
1. Acesse `/admin` no navegador da recepção (computador ou celular).
2. No cartão **Acesso da Recepção e Gerência**, digite o **Token Administrativo** (definido na variável de ambiente `ADMIN_API_TOKEN` pela equipe técnica) e clique em **Entrar no Painel**.
3. Use o botão **Atualizar** no topo sempre que quiser recarregar a fila em tempo real, e clique em **Sair** ao encerrar o uso em computadores compartilhados.

### 3.2. As 4 Abas do `/admin`

1. **Recepção & Reservas**
   - **Painel de Quartos (Front Desk):** permite marcar check-in (`OCCUPIED`), check-out (`AVAILABLE`) ou bloqueio de manutenção (`MAINTENANCE`).
   - **Cadastrar Novo Quarto:** informe `Número / Código` (ex.: `203`), `Nome da Unidade`, `Categoria` (`Duplo` ou `Triplo`) e `Tarifa Base (R$)`, depois clique em **Adicionar Quarto**.
   - **Pré-Reservas Diretas (Site & WhatsApp):** lista os pedidos vindos da página inicial com link **Abrir WhatsApp** e botões de ciclo de vida:
     - `PENDING` -> **Confirmar** (`CONFIRMED`) -> **Fazer Check-in** (`CHECKED_IN`) -> **Fazer Check-out** (`CHECKED_OUT`), ou **Cancelar** (`CANCELLED`).

2. **Cotações B2B**
   - Exibe as solicitações vindas de `/corporativo` com selos `Vaga Van` e `Requer NF-e`.
   - Use **Marcar Orçado** (`QUOTED`) após enviar o valor no WhatsApp, **Aprovar Contrato** (`APPROVED`) quando a empresa fechar a hospedagem, ou clique em **Responder no WhatsApp**.

3. **Governança & Folio**
   - Quadro de governança (**HousekeepingBoard**) para acompanhar limpeza/reposição de enxoval por quarto e cartão de resumo de conta do hóspede (**GuestFolioCard**).

4. **Reputação**
   - Lista todas as avaliações recebidas em `/avaliar`.
   - Foque nos registros com status `PENDING_MANAGEMENT` (notas de 1 a 3 estrelas): após a gerência entrar em contato com o hóspede ou corrigir o ponto de manutenção/limpeza, clique em **Marcar como Resolvido** (`RESOLVED`).

---

## 4. Rotina Diária Sugerida para a Recepção 24h

| Momento | Ação | Onde fazer |
| :--- | :--- | :--- |
| **Início de cada turno (06h, 14h, 22h)** | Entrar no `/admin`, clicar em **Atualizar** e conferir quartos em manutenção, pré-reservas `PENDING` e cotações `NEW`. | `/admin` |
| **Ao receber contato no WhatsApp** | Responder rapidamente solicitações vindas do `/` e `/corporativo`, garantindo vaga de estacionamento quando marcada para van. | WhatsApp `(11) 98147-3600` + `/admin` |
| **No check-in e check-out** | Atualizar o status da pré-reserva (`CHECKED_IN` / `CHECKED_OUT`) e o status do quarto no painel. | `/admin` (aba `Recepção & Reservas`) |
| **Até 2h após o check-out** | Enviar o link `/avaliar` no WhatsApp do hóspede para capturar notas 4–5 estrelas no Google e filtrar críticas internamente. | WhatsApp `(11) 98147-3600` + `/avaliar` |
| **1x por dia (Gerência)** | Verificar a aba **Reputação** para tratar feedbacks `PENDING_MANAGEMENT` e encerrar os casos resolvidos. | `/admin` (aba `Reputação`) |

---

## 5. Checklist de Fotos Reais e Itens a Confirmar antes do Go-Live

Atualmente o catálogo inicial usa imagens ilustrativas no simulador/cards. Para aumentar a confiança do hóspede na reserva direta, providencie fotos reais bem iluminadas (preferencialmente na horizontal, sem pessoas identificáveis sem autorização):

- [ ] **Fachada do Hotel Gold Park** (diurna e/ou noturna mostrando letreiro na Av. Itararé, 26)
- [ ] **Recepção 24 horas** (balcão limpo e organizado)
- [ ] **Quarto Duplo** (cama arrumada, ar-condicionado, TV e banheiro privativo)
- [ ] **Quarto Triplo** (disposição das camas para equipes/famílias)
- [ ] **Café da manhã continental** (mesa posta, pães, frutas, café)
- [ ] **Estacionamento privativo amplo** (mostrando espaço livre para carros e vans)

### Pendências operacionais a confirmar com a gerência (`[a confirmar]`)
- [ ] **Link direto oficial do Google Avaliações** (atualmente a variável `GOOGLE_REVIEWS_URL` usa busca no Google Maps; confirmar o link curto `g.page/r/.../review` do Perfil da Empresa no Google).
- [ ] **Acesso ao domínio `hotelgoldpark.com.br`** (registro de DNS para apontar a nova aplicação publicada na Vercel).
- [ ] **Tabela de tarifas diretas e política de faturamento NF-e/boleto** (confirmar valores exibidos nos cartões de Quarto Duplo/Triplo e prazo de faturamento para empresas).
- [ ] **Uso de sistema atual (PMS)** e definição de quem é o responsável principal pelas respostas de feedback negativo no `/admin`.

---

## 6. Boas Práticas de Privacidade (LGPD) para a Equipe

1. **Não solicitar documentos sensíveis ou cartão pelo site:** os formulários públicos foram desenhados para não pedir CPF, RG ou número de cartão.
2. **Atenção no WhatsApp:** evite pedir foto de cartão de crédito pelo WhatsApp; prefira pagamento via PIX oficial da empresa ou maquininha presencial na recepção.
3. **Compartilhamento de computador:** na recepção 24h, sempre clique em **Sair** no `/admin` ao trocar de turno se o computador tiver acesso compartilhado, e nunca compartilhe o `ADMIN_API_TOKEN` em grupos públicos ou redes sociais.
4. **Pedidos de exclusão:** se algum ex-hóspede solicitar a remoção do seu contato nos termos da `/privacidade`, encaminhar imediatamente para a gerência.
