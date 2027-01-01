# Checklist de Segurança & LGPD — Hotel Gold Park

> **Squad:** Squad 4 — Qualidade, Segurança & Infra (`cybersec-engineer`, `qa-engineer`, `devops-sre`)
> **Escopo:** Link-in-Bio (`/bio`), Landing Page (`/`, `/corporativo`, `/avaliar`) e Sistema Completo (`api/` + `/admin`)
> **Base:** Lei nº 13.709/2018 (LGPD), `AGENTS.md` e `spec/qa/release-checklist.md`

---

## 1. Minimização de Dados (Art. 6º, III — Necessidade)

- [ ] **Proibição explícita no MVP:** **NÃO** coletar, trafegar ou armazenar **CPF**, **RG** ou **dados de cartão de crédito/débito** em formulários públicos, `api/` ou banco de dados nesta fase.
- [ ] **Simulador / Pré-reserva direta (`/`):** coletar apenas o mínimo para atendimento (datas de check-in/check-out, quantidade de hóspedes/quartos e, se aplicável, nome + telefone WhatsApp para retorno).
- [ ] **Cotação Corporativa (`/corporativo`):** coletar apenas nome do responsável, empresa, telefone/WhatsApp, quantidade de pessoas/quartos e período estimado.
- [ ] **Avaliação Pós-Check-out (`/avaliar`):** nota/feedback opcional sem exigir documentos pessoais.
- [ ] **Retenção:** definir prazo de descarte/anonimização para cotações não convertidas e logs operacionais (`[a confirmar]` com o cliente antes do go-live).

---

## 2. Transparência, Consentimento e Opt-Out (WhatsApp)

- [ ] **Aviso de privacidade claro** próximo aos formulários que coletam nome/telefone (explicando que os dados serão usados exclusivamente para cotação/reserva no Hotel Gold Park).
- [ ] **Opt-out de WhatsApp:** toda comunicação ativa (pós-check-out ou retorno comercial) oferece saída simples ("Responda SAIR para não receber mais mensagens").
- [ ] **Bloqueio `nao-contatar`:** leads ou hóspedes que solicitarem opt-out recebem marcação `optOut = true` / tag `nao-contatar`, impedindo novos envios automáticos ou manuais.
- [ ] **Sem rastreamento invasivo:** analytics/conversão (quando habilitados) não gravam telefone, e-mail ou nome em query strings, `localStorage` público ou eventos de terceiros.

---

## 3. Higiene de Segredos e Infraestrutura

- [ ] **Zero segredos versionados:** `.env`, `.env.local`, chaves de API, tokens WhatsApp/CRM e credenciais de banco **nunca** entram no Git (`.gitignore` validado).
- [ ] **Gate automatizado local:** `make check-secrets` (`fulgur check secrets .`) executa com **0 falhas e 0 avisos** antes de cada PR/release.
- [ ] **Gate automatizado no CI:** `.github/workflows/ci.yaml` bloqueia arquivos `.env*` rastreados (exceto `.env.example`) e varre padrões de segredos hardcoded.
- [ ] **Segredos em runtime:** variáveis sensíveis configuradas exclusivamente no painel da hospedagem (Vercel / servidor da `api/`), nunca prefixadas com `NEXT_PUBLIC_` no frontend.

---

## 4. Segurança de API, Admin e Contratos

- [ ] **Autenticação e Autorização:** todas as rotas de `/admin` e endpoints administrativos em `api/` validam sessão/token no servidor e retornam `401`/`403` para acessos não autorizados.
- [ ] **Validação no servidor:** toda entrada de API é validada com schema estrito (ex.: Zod), rejeitando campos extras não esperados (incluindo tentativas de envio de `cpf` ou `cardNumber`).
- [ ] **Allowlist de DTOs:** respostas da `api/` seguem `spec/architecture/api-contract.md` e são verificadas em `api/tests/contract/`, evitando vazamento de linhas cruas de banco ou IDs internos sensíveis.
- [ ] **Tratamento de erros:** respostas `4xx`/`5xx` nunca expõem stack traces, queries SQL ou variáveis de ambiente.
- [ ] **Rate limiting / proteção anti-abuso:** endpoints públicos de formulário (`/corporativo`, `/avaliar`) possuem limitação de taxa básica antes de exposição pública.
