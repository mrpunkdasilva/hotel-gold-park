# Copy Deck (Português - Brasil) — Hotel Gold Park

> **Cliente:** Hotel Gold Park (`Gold Park Hotel Ltda. - ME`)
> **Endereço oficial:** Av. Itararé, 26 – Parque Paulista / Vila Bela, Franco da Rocha - SP
> **WhatsApp oficial:** `+55 11 98147-3600` (`https://wa.me/5511981473600`)
> **Telefone fixo:** `(11) 4443-7020`
> **Regra de veracidade:** Toda copy abaixo utiliza apenas fatos verificados em [00-dossie.md](file:///home/mrpunkdasilva/opalacorp/opala-consultoria/projects/hotel-gold-park/spec/00-dossie.md) e [4p-software.md](file:///home/mrpunkdasilva/opalacorp/opala-consultoria/projects/hotel-gold-park/spec/4p-software.md). Valores de diárias, quantidade total de apartamentos e políticas de faturamento B2B permanecem fora de números fixos até confirmação com o hotel.

---

## 1. Link-in-Bio (`/bio`)

### Cabeçalho / Identidade
- **Título:** Hotel Gold Park
- **Subtítulo:** Franco da Rocha – SP · Recepção 24 horas
- **Badge 1:** Reserva Direta sem Taxas de App
- **Badge 2:** Estacionamento Amplo (Vans e Equipes)
- **Resumo:** Hospedagem prática para viagens de trabalho, equipes técnicas e famílias. Café da manhã incluso, Wi-Fi e estacionamento privativo gratuito.

### Botões Principais (Ordem de Prioridade)
1. **CTA Primário:** `Reservar Direto pelo WhatsApp`
   - Subtexto: `Atendimento rápido · +55 11 98147-3600`
   - Link: `https://wa.me/5511981473600?text=Ol%C3%A1%2C%20Hotel%20Gold%20Park!%20Gostaria%20de%20consultar%20disponibilidade%20para%20reserva%20direta.`
2. **CTA Secundário:** `Cotação para Empresas e Equipes`
   - Subtexto: `Múltiplos quartos, vagas para vans e atendimento B2B`
   - Rota: `/corporativo`
3. **CTA Terciário:** `Ver Quartos e Simular Reserva`
   - Subtexto: `Quartos Duplo e Triplo com café da manhã incluso`
   - Rota: `/`
4. **CTA Localização:** `Como Chegar (Google Maps)`
   - Subtexto: `Av. Itararé, 26 – Franco da Rocha / SP`
5. **CTA Avaliação:** `Já se hospedou? Avalie sua estadia`
   - Subtexto: `Leva menos de 30 segundos`
   - Rota: `/avaliar`

### Rodapé `/bio`
- `Recepção 24h · Fixo: (11) 4443-7020 · WhatsApp: (11) 98147-3600`

---

## 2. Landing Page Principal (`/`)

### 2.1 Announcement Bar
- **Texto:** `Reserve direto com o hotel e negocie sua estadia sem intermediários · Recepção 24 horas em Franco da Rocha/SP`

### 2.2 Hero
- **Eyebrow / Badge:** `Franco da Rocha – SP · Atendimento 24h`
- **H1 (Headline):** `Conforto, estacionamento amplo e reserva direta em Franco da Rocha`
- **Subheadline:** `Quartos Duplo e Triplo com café da manhã incluso, ar-condicionado, Wi-Fi gratuito e recepção 24 horas na Av. Itararé, 26. Simule sua estadia em menos de 1 minuto e fale direto com a nossa equipe no WhatsApp.`
- **CTA Primário:** `Simular Reserva Direta` (âncora `#simulador`)
- **CTA Secundário:** `Falar no WhatsApp (+55 11 98147-3600)`
- **Checklist de confiança (HeroChecklist):**
  - `Café da manhã incluso na diária`
  - `Estacionamento privativo gratuito (comporta vans)`
  - `Recepção 24 horas para check-in a qualquer horário`

### 2.3 Diferenciais (`FeatureGrid`)
- **Título da Seção:** `Tudo o que você precisa para descansar ou trabalhar na região`
- **Subtítulo:** `Estrutura pensada para quem viaja a negócios, equipes em trânsito e famílias.`
- **Cards:**
  1. **Recepção 24 horas** — `Chegue no seu horário, inclusive à noite ou de madrugada, com equipe presencial na Av. Itararé, 26.`
  2. **Estacionamento privativo gratuito** — `Espaço amplo no local, preparado para carros de passeio, utilitários e vans de equipes.`
  3. **Café da manhã incluso** — `Comece o dia com café da manhã servido no hotel, já incluído na sua diária.`
  4. **Conforto no quarto** — `Ar-condicionado, TV de tela plana, banheiro privativo, serviço de quarto e Wi-Fi gratuito.`

### 2.4 Acomodações (`AccommodationCard`)
- **Título da Seção:** `Nossas Acomodações`
- **Subtítulo:** `Escolha a configuração ideal para sua viagem e consulte a tarifa direta para as suas datas.`

1. **Quarto Duplo**
   - **Badges:** `Café da manhã incluso`, `Ar-condicionado`
   - **Descrição:** `Ideal para viajantes individuais, casais ou colegas de trabalho. Equipado com ar-condicionado, TV de tela plana, banheiro privativo e Wi-Fi gratuito.`
   - **CTA:** `Consultar tarifa direta` (seleciona "Quarto Duplo" e rola até `#simulador`)

2. **Quarto Triplo**
   - **Badges:** `Café da manhã incluso`, `Ideal para famílias e equipes`
   - **Descrição:** `Mais espaço para famílias ou equipes em viagem. Conta com ar-condicionado, TV de tela plana, banheiro privativo e Wi-Fi gratuito.`
   - **CTA:** `Consultar tarifa direta` (seleciona "Quarto Triplo" e rola até `#simulador`)

### 2.5 Simulador de Pré-Reserva Direta (`#simulador`)
- **Título:** `Simule sua Pré-Reserva Direta`
- **Subtítulo:** `Preencha suas datas e envie o resumo pronto para o nosso WhatsApp (+55 11 98147-3600). Sem preencher formulários longos.`
- **Labels dos campos:**
  - `Período da estadia (Check-in e Check-out)`
  - `Tipo de quarto` (`Quarto Duplo` | `Quarto Triplo`)
  - `Número de hóspedes`
  - `Seu nome` (placeholder: `Ex.: Carlos Silva`)
  - `Seu WhatsApp / Telefone` (placeholder: `(11) 99999-0000`)
  - `Observações (opcional)` (placeholder: `Ex.: Chegada após as 20h, preciso de vaga para van`)
- **Microcopy LGPD:** `Ao clicar em enviar, você será direcionado ao WhatsApp oficial do Hotel Gold Park para confirmar disponibilidade e tarifa. Consulte nossa Política de Privacidade.`
- **CTA do Botão:** `Enviar Pré-Reserva no WhatsApp`
- **Fallback (quando o usuário preferir copiar):** `Copiar resumo da reserva` (usando `CopyButton`)
- **Mensagens de validação:**
  - Data inválida: `A data de check-out deve ser posterior à data de check-in.`
  - Nome/Telefone obrigatório: `Informe seu nome e telefone para que nossa recepção possa responder.`

**Template exato da mensagem gerada para `wa.me/5511981473600`:**
```text
Olá, Hotel Gold Park! Gostaria de solicitar uma RESERVA DIRETA:
- Check-in: {checkIn} | Check-out: {checkOut} ({nights} diária(s))
- Quarto: {roomType} ({guests} hóspede(s))
- Nome: {name}
- Telefone: {phone}
- Observação: {notes || "Nenhuma"}
```

### 2.6 Localização & Pontos Próximos
- **Título:** `Localização Estratégica em Franco da Rocha`
- **Endereço completo:** `Av. Itararé, 26 – Parque Paulista / Vila Bela, Franco da Rocha - SP`
- **Pontos de referência próximos:**
  - `Parque Municipal Benedito Bueno de Morais`
  - `Parque Estadual do Juquery`
  - `Fácil acesso às principais vias da região norte da Grande São Paulo`
- **CTA:** `Abrir rota no Google Maps`

### 2.7 Perguntas Frequentes (`FAQSection`)
- **Título:** `Dúvidas Frequentes`
1. **O café da manhã está incluído na diária?**
   `Sim. O café da manhã é servido no hotel e já está incluído na sua diária.`
2. **O hotel tem estacionamento para vans ou veículos maiores?**
   `Sim. Dispomos de estacionamento privativo gratuito e amplo, com espaço para carros, utilitários e vans de equipes.`
3. **Qual o horário da recepção?**
   `Nossa recepção funciona 24 horas por dia, garantindo apoio para check-in e atendimento a qualquer horário.`
4. **Como confirmo minha reserva?**
   `Após enviar sua simulação pelo site, nossa equipe confirma a disponibilidade e passa a tarifa direta diretamente pelo WhatsApp (+55 11 98147-3600) ou pelo telefone fixo (11) 4443-7020.`

### 2.8 Footer
- **Coluna 1 (Hotel Gold Park):** `Av. Itararé, 26 – Parque Paulista / Vila Bela, Franco da Rocha - SP · Recepção 24h`
- **Coluna 2 (Atendimento):** `WhatsApp: +55 11 98147-3600 · Telefone: (11) 4443-7020`
- **Coluna 3 (Links Rápidos):** `Quartos` · `Reserva Direta` · `Para Empresas (/corporativo)` · `Avaliar Estadia (/avaliar)` · `Privacidade (/privacidade)`

---

## 3. Cotação Corporativa e Grupos (`/corporativo`)

### Cabeçalho (`SubHeader`)
- **Título:** `Hospedagem para Empresas, Equipes e Obras`
- **Subtítulo:** `Solicite uma cotação rápida para múltiplos quartos ou períodos prolongados em Franco da Rocha e região.`

### Benefícios B2B (Resumo)
- `Estacionamento amplo gratuito para vans e utilitários da equipe`
- `Recepção 24 horas para chegada em qualquer turno`
- `Café da manhã incluso para todos os colaboradores hospedados`
- `Atendimento direto com a equipe do hotel pelo WhatsApp`

### Formulário de Cotação Corporativa
- **Labels:**
  - `Nome da empresa` (placeholder: `Ex.: Construtora / Prestadora de Serviços Ltda.`)
  - `Nome do responsável`
  - `WhatsApp / Telefone de contato`
  - `Quantidade de quartos` (`StepperInput`, mínimo 1)
  - `Período previsto (Check-in e Check-out)`
  - `Checkbox 1:` `Precisamos de vaga no estacionamento para van ou caminhão leve`
  - `Checkbox 2:` `Gostaria de consultar condições para faturamento / Nota Fiscal (NF-e)`
  - `Observações adicionais` (placeholder: `Ex.: Preferência por quartos Duplos ou Triplos, horários de chegada`)
- **CTA:** `Solicitar Cotação no WhatsApp`
- **Fallback:** `Copiar dados da cotação`

**Template exato da mensagem gerada para `wa.me/5511981473600`:**
```text
Olá, Hotel Gold Park! Gostaria de solicitar uma COTAÇÃO CORPORATIVA:
- Empresa: {companyName}
- Responsável: {contactName} ({phone})
- Quartos: {roomsCount} | Período: {checkIn} a {checkOut} ({nights} diária(s))
- Vaga para van/utilitário: {needsVanParking ? "Sim" : "Não"}
- Consulta sobre NF-e/faturamento: {needsInvoice ? "Sim" : "Não"}
- Observações: {notes || "Nenhuma"}
```

---

## 4. Avaliação Pós-Check-Out (`/avaliar`)

### Cabeçalho
- **Título:** `Como foi a sua estadia no Hotel Gold Park?`
- **Subtítulo:** `Sua opinião ajuda nossa equipe a melhorar todos os dias. Leva menos de 30 segundos.`

### Etapa 1 — Seleção de Nota (`Rating` 1 a 5 estrelas)
- **Label:** `Toque nas estrelas para avaliar sua experiência:`

### Etapa 2A — Se Nota >= 4 estrelas (Promotor)
- **Banner (`ResultBanner`):** `Que ótimo saber que você teve uma boa experiência!`
- **Texto:** `Avaliações no Google ajudam outros viajantes e empresas a conhecerem o Hotel Gold Park. Poderia deixar seu comentário por lá?`
- **CTA Primário:** `Avaliar no Google agora` (link oficial do Google Meu Negócio — `[a confirmar URL direta de review]`)

### Etapa 2B — Se Nota <= 3 estrelas (Feedback Privado para a Gerência)
- **Callout:** `Sentimos muito que algo não tenha saído como esperado. Queremos ouvir você diretamente para resolver e melhorar.`
- **Campos do Formulário Privado:**
  - `O que podemos melhorar na sua próxima estadia?` (`Textarea`, obrigatório)
  - `Seu nome ou WhatsApp (opcional, caso queira retorno da gerência)` (`Input`)
- **CTA:** `Enviar Feedback para a Gerência`
- **Confirmação pós-envio (`ResultBanner`):** `Obrigado pelo seu retorno. Nossa gerência recebeu sua mensagem e vai analisar o ocorrido com atenção.`

---

## 5. Política de Privacidade (`/privacidade` — Resumo LGPD)
- **Título:** `Política de Privacidade e Proteção de Dados (LGPD)`
- **Texto:** `O Hotel Gold Park (Gold Park Hotel Ltda. - ME, CNPJ 42.896.201/0001-69) coleta apenas as informações estritamente necessárias para atendimento de pré-reservas, cotações corporativas e melhorias internas de atendimento. Não armazenamos dados bancários ou documentos sensíveis neste portal. Ao enviar uma solicitação pelo simulador, seus dados são encaminhados diretamente para o atendimento oficial via WhatsApp (+55 11 98147-3600). Para solicitar atualização ou exclusão de mensagens enviadas pela página de avaliação, entre em contato pelo telefone (11) 4443-7020 ou WhatsApp.`
