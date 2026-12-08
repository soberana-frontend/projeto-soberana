# Checklist de Lançamento — Soberana Segurança e Vigilância

> Gerado automaticamente a partir de varredura real no código-fonte.  
> Última atualização: 2026-11-26

---

## 🔴 Bloqueadores (impede o lançamento)

Itens que tornam o site inutilizável ou não confiável para clientes reais.

### Conteúdo placeholder visível

- [ ] **WhatsApp fictício** — `55SEUNUMERO` aparece em 3 locais:
  - [`frontend/src/components/ui/WhatsAppButton.tsx:3`](frontend/src/components/ui/WhatsAppButton.tsx#L3)
  - [`frontend/src/components/ui/CtaBanner.tsx:9`](frontend/src/components/ui/CtaBanner.tsx#L9)
  - [`frontend/src/features/hero/components/Hero.tsx:14`](frontend/src/features/hero/components/Hero.tsx#L14)
- [ ] **Nomes da liderança** — `[Nome]` em 3 cards:
  - [`frontend/src/features/team/components/Leadership.tsx:8`](frontend/src/features/team/components/Leadership.tsx#L8) — Presidente
  - [`frontend/src/features/team/components/Leadership.tsx:9`](frontend/src/features/team/components/Leadership.tsx#L9) — Diretor operacional
  - [`frontend/src/features/team/components/Leadership.tsx:10`](frontend/src/features/team/components/Leadership.tsx#L10) — Diretor administrativo
- [ ] **Notícias placeholder** — 3 notícias com título e data fictícios:
  - [`frontend/src/lib/api-client.ts:21`](frontend/src/lib/api-client.ts#L21) — `[Título da notícia principal]`, `[dd de mês de aaaa]`
  - [`frontend/src/lib/api-client.ts:22`](frontend/src/lib/api-client.ts#L22) — `[Título da notícia]`, `[data]`
  - [`frontend/src/lib/api-client.ts:23`](frontend/src/lib/api-client.ts#L23) — `[Título da notícia]`, `[data]`
- [ ] **Crédito do desenvolvedor** — `[inserir]` no footer:
  - [`frontend/src/components/ui/Footer.tsx:102`](frontend/src/components/ui/Footer.tsx#L102)
- [ ] **Placeholder de credencial** — aviso visual "TEXTO DE EXEMPLO — SUBSTITUIR" em 2 locais:
  - [`frontend/src/features/credentials/components/CredentialCards.tsx:289`](frontend/src/features/credentials/components/CredentialCards.tsx#L289) — timeline da Polícia Federal
  - [`frontend/src/features/credentials/components/CredentialCards.tsx:322`](frontend/src/features/credentials/components/CredentialCards.tsx#L322) — documento de Certificações
- [ ] **Foto da equipe** — comentário TODO indicando imagem placeholder:
  - [`frontend/src/app/(public)/institucional/page.tsx:44`](frontend/src/app/(public)/institucional/page.tsx#L44)

### Integrações não funcionais

- [ ] **Formulário de orçamento conectado ao backend** — O frontend chama `submitBudget()` via [`frontend/src/lib/api-client.ts:63`](frontend/src/lib/api-client.ts#L63) que faz POST para `/budget`. O backend tem o `BudgetModule` registrado ([`backend/src/app.module.ts:18`](backend/src/app.module.ts#L18)), mas é necessário confirmar:
  - [ ] O backend está deployado e acessível em produção?
  - [ ] A variável `NEXT_PUBLIC_API_URL` na Vercel aponta para a URL correta do backend em produção?
  - [ ] O endpoint `/budget` está recebendo e armazenando/enviando os dados corretamente?

### Dados da empresa a confirmar

- [ ] **CNPJ** — `01.066.493/0001-25` em [`frontend/src/components/ui/Footer.tsx:101`](frontend/src/components/ui/Footer.tsx#L101) — confirmar se é o CNPJ real da Soberana
- [ ] **Telefone** — `(61) 3399-6013` em [`frontend/src/components/ui/Footer.tsx:95`](frontend/src/components/ui/Footer.tsx#L95) e no CtaBanner — confirmar se é o telefone real
- [ ] **E-mail** — `contato@soberanaseguranca.com.br` em [`frontend/src/components/ui/Footer.tsx:96`](frontend/src/components/ui/Footer.tsx#L96) — confirmar se é o e-mail real
- [ ] **Endereço** — `Águas Claras – DF, CEP 71989-300` em [`frontend/src/components/ui/Footer.tsx:93-94`](frontend/src/components/ui/Footer.tsx#L93) — confirmar se é o endereço real
- [ ] **Estatísticas** — Confirmar se os números são reais ou placeholder:
  - [`frontend/src/features/hero/components/Stats.tsx:7`](frontend/src/features/hero/components/Stats.tsx#L7) — `+30 anos` de atuação
  - [`frontend/src/features/hero/components/Stats.tsx:8`](frontend/src/features/hero/components/Stats.tsx#L8) — `+2.000` postos de trabalho
  - [`frontend/src/features/hero/components/Stats.tsx:9`](frontend/src/features/hero/components/Stats.tsx#L9) — `24 horas` de atendimento

---

## 🟡 Importante (resolver antes de divulgar amplamente)

### Fotos e imagens

- [ ] **Substituir fotos genéricas por fotos reais da empresa.** Imagens atuais em `frontend/public/images/`:
  - `hero.jpg` — verificar se é foto real ou banco de imagens
  - `equipe.jpg` — verificar se é foto real ou banco de imagens
  - `seguranca-pessoal.jpg` — verificar se é foto real ou banco de imagens
- [ ] **Vídeo do hero** — `hero-video.mp4` referenciado em [`frontend/src/features/hero/components/Hero.tsx:5`](frontend/src/features/hero/components/Hero.tsx#L5) — confirmar se existe em `public/` e se é conteúdo real
- [ ] **Imagens SVG padrão do Next.js** — Arquivos genéricos ainda presentes em `frontend/public/` que podem ser removidos:
  - `file.svg`, `globe.svg`, `next.svg`, `vercel.svg`, `window.svg`

### Redes sociais

- [ ] **Links de redes sociais no footer** — Atualmente apontam para URLs genéricas, confirmar se são os perfis reais:
  - [`frontend/src/components/ui/Footer.tsx:32`](frontend/src/components/ui/Footer.tsx#L32) — `https://facebook.com/soberana`
  - [`frontend/src/components/ui/Footer.tsx:33`](frontend/src/components/ui/Footer.tsx#L33) — `https://instagram.com/soberana`
  - [`frontend/src/components/ui/Footer.tsx:34`](frontend/src/components/ui/Footer.tsx#L34) — `https://linkedin.com/company/soberana`
  - [`frontend/src/components/ui/Footer.tsx:35`](frontend/src/components/ui/Footer.tsx#L35) — `https://youtube.com/@soberana`

### Páginas institucionais incompletas

- [ ] **Ouvidoria** — Link `#` (vazio) em [`frontend/src/components/ui/Footer.tsx:25`](frontend/src/components/ui/Footer.tsx#L25)
- [ ] **Canal de conduta ética** — Link `#` (vazio) em [`frontend/src/components/ui/Footer.tsx:26`](frontend/src/components/ui/Footer.tsx#L26)

### Qualidade técnica

- [ ] **Erros de lint** — 11 errors e 4 warnings detectados (`npm run lint`). Principais categorias:
  - `react-hooks/exhaustive-deps` — dependências faltando em useEffect (News, Services)
  - `@next/next/no-html-link-for-pages` — `<a>` em vez de `<Link>` para navegação interna (Header, Footer, Logo)
  - `@next/next/no-img-element` — `<img>` em vez de `<Image />` (Logo, CredentialCards)
  - `react-hooks/preserve-manual-memoization` — memoização manual em CredentialCards
- [ ] **TypeScript** — `npx tsc --noEmit` passou sem erros ✅
- [ ] **Segurança** — `npm audit` retornou 0 vulnerabilidades ✅

---

## 🟢 Pode esperar (pós-lançamento)

- [ ] Adicionar mais notícias reais à seção de notícias (atualmente só 3 placeholders)
- [ ] Migrar `<a>` para `<Link />` do Next.js para melhor performance de navegação
- [ ] Migrar `<img>` para `<Image />` do Next.js para otimização automática de imagens
- [ ] Corrigir warnings de `useEffect` e dependências nos hooks
- [ ] Remover arquivos SVG genéricos do Next.js em `frontend/public/`
- [ ] Implementar página de "Proteção de dados (LGPD)" com conteúdo jurídico real
- [ ] Criar páginas reais para Ouvidoria e Canal de conduta ética

---

## 📊 Pré-requisitos para ativar o Google Analytics

> ⚠️ **Não ative o GA4 antes de resolver todos os itens abaixo.** Coletar dados de analytics sem consentimento viola a LGPD.

### Consentimento e conformidade

- [ ] **Criar banner/aviso de cookies** — Não existe nenhum componente de consentimento de cookies no projeto atualmente. É obrigatório pela LGPD antes de qualquer rastreamento.
- [ ] **Criar página de Política de Privacidade / Proteção de Dados (LGPD)** — Nenhuma página LGPD existe no projeto. Deve conter: quais dados são coletados, finalidade, base legal, direitos do titular, contato do DPO.
- [ ] **Vincular o banner de cookies ao GA4** — O script do Analytics só deve carregar após o usuário aceitar cookies. Atualmente, o `<GoogleAnalytics>` em [`frontend/src/app/layout.tsx:37-39`](frontend/src/app/layout.tsx#L37) carrega incondicionalmente quando a variável está definida.

### Configuração do GA4

- [ ] **Substituir ID placeholder** — `NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX` em [`frontend/.env.local`](frontend/.env.local) pelo ID real de medição
- [ ] **Adicionar variável na Vercel** — Settings > Environment Variables > `NEXT_PUBLIC_GA_ID` = `G-XXXXXXXXXX` (ID real)
- [ ] **Confirmar funcionamento** — Após deploy, acessar [Google Analytics > Relatórios > Em tempo real](https://analytics.google.com) e verificar se as visitas aparecem

### Ausência de placeholders visíveis

- [ ] Nenhum texto `[inserir]`, `[Nome]`, `[TEXTO DE EXEMPLO]`, `55SEUNUMERO` ou `SUBSTITUIR` deve estar visível no site quando o Analytics for ativado, para evitar poluição dos dados com sessões de teste/edição.

---

## Resumo rápido

| Categoria | Itens pendentes |
|-----------|-----------------|
| 🔴 Bloqueadores | 13 |
| 🟡 Importante | 10 |
| 🟢 Pós-lançamento | 7 |
| 📊 Pré-GA4 | 5 |
| **Total** | **35** |