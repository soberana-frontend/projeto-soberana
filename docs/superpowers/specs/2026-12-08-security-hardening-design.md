# Correções de segurança antes da produção — design

Data: 2026-12-08 · Status: aguardando aprovação

## Por quê

O site da Soberana vai para produção na Vercel (projeto `soberana2/frontend`, endereços `.vercel.app`, sem domínio próprio por enquanto). O objetivo é fechar o que deixa o site e o painel `/admin` vulneráveis ou quebrados antes do lançamento.

## Objetivos

1. Login do painel funcionando em produção, com o token só em cookie HttpOnly.
2. Logout que de fato invalida a sessão no navegador.
3. Painel que volta ao login quando a sessão expira, em vez de mostrar tela vazia ou erro.
4. Cabeçalhos de segurança no site e na API.
5. Entrada do login validada.
6. Limite de tentativas que funcione atrás do repasse de chamadas.
7. Seed que não apaga dados editados pelo painel.

## Fora do escopo

- Textos provisórios (WhatsApp `55SEUNUMERO`, "TEXTO DE EXEMPLO"): dependem de dados reais da empresa.
- Tela de candidaturas no painel, aviso por e-mail de orçamentos.
- Migração de `class-validator` para `StandardSchemaValidationPipe` (regra do `AGENTS.md`).
- Arquivos antigos na raiz (`index.html`, `styles.css`, `vercel.json`).
- Novas dependências: nada de `helmet`, `jose` etc. Tudo com o que já está instalado.

## Não pode acontecer

- Token acessível por JavaScript, ou em `localStorage`.
- Formulários públicos (orçamento, trabalhe conosco) pararem de funcionar.
- Limite de tentativas valendo para todos os visitantes juntos (todos atrás do mesmo IP do repasse).

## Problemas confirmados no código

| # | Problema | Onde |
|---|---|---|
| 1 | Cookie gravado no domínio da API; o site em outro domínio `.vercel.app` não o enxerga | `backend/src/auth/auth.controller.ts:22`, `frontend/src/middleware.ts:5` |
| 2 | Layout do painel procura o token em `document.cookie`, mas o cookie é HttpOnly: redireciona sempre para o login | `frontend/src/app/admin/layout.tsx:19` |
| 3 | "Sair do Painel" tenta apagar cookie HttpOnly via JS: não apaga, sessão continua válida | `frontend/src/app/admin/layout.tsx:55` |
| 4 | Páginas do painel não tratam 401 | `frontend/src/app/admin/*/page.tsx` |
| 5 | `middleware.ts` obsoleto no Next 16 (renomeado para `proxy.ts`) | `frontend/src/middleware.ts`; doc: `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md:596` |
| 6 | Sem cabeçalhos de segurança | `frontend/next.config.mjs`, `backend/src/main.ts` |
| 7 | Corpo do login sem DTO validado | `backend/src/auth/auth.controller.ts:13` |
| 8 | Seed roda `deleteMany()` em serviços/segmentos | `backend/prisma/seed.ts` |

## Abordagens consideradas

- **A) Repassar `/api/*` pelo próprio site (escolhida).** O Next reescreve `/api/:path*` para a API. Para o navegador há um domínio só: o cookie é do site, o `proxy.ts` o enxerga e `SameSite=Lax` basta. Funciona hoje com `.vercel.app` e continua funcionando com domínio próprio.
- **B) Domínio próprio com subdomínio (`api.soberanaseguranca.com.br`).** Seguro, mas depende de DNS que ainda não existe. Descartada por agora.
- **C) `SameSite=None` entre domínios `.vercel.app`.** Descartada: `vercel.app` é sufixo público, então são sites diferentes. O `proxy.ts` continuaria sem ver o cookie e cookies de terceiros vêm sendo bloqueados pelos navegadores.

## Como fica

**Repasse e endereço da API**
- `next.config.mjs`: `rewrites()` de `/api/:path*` para `${BACKEND_URL}/api/:path*`. `BACKEND_URL` é variável só do servidor.
- No navegador (formulários, painel), as chamadas usam `/api`. No servidor (componentes que buscam serviços, segmentos e notícias), usam `BACKEND_URL` direto, porque `fetch` relativo não funciona no servidor. Um único helper em `lib/` resolve isso; as páginas do painel deixam de montar a URL cada uma.
- `NEXT_PUBLIC_API_URL` sai de uso.

**Sessão**
- Backend: cookie `token` com `HttpOnly`, `Secure` em produção, `SameSite=Lax`, `path=/`, 24h (igual ao `expiresIn` do JWT). Sem atributo `Domain`.
- `frontend/src/proxy.ts` substitui `middleware.ts` com a mesma lógica (presença do cookie). A validade real continua sendo checada pela API.
- Layout do painel: remove a leitura de `document.cookie`. O `proxy.ts` já barra quem não tem cookie.
- Logout: `POST /api/auth/logout` e depois vai para `/admin/login`.
- 401 em qualquer chamada do painel leva para `/admin/login`.

**Validação**
- `LoginDto` com `@IsEmail`, `@IsString`, `@MaxLength`. Payload inválido vira 400, não 500.

**Limite de tentativas**
- Atrás do repasse, a API vê o IP da Vercel. Ajustar o `ThrottlerGuard` para identificar o visitante pelo IP original (`x-forwarded-for` repassado pela Vercel). Precisa ser conferido em produção.
- Limitação conhecida: o contador fica na memória de cada instância. Recomendação para o painel da Vercel: regra de limite no Firewall para `/api/auth/login`, `/api/budget` e `/api/job-applications`.

**Cabeçalhos**
- Site: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy` (câmera, microfone e geolocalização desligados).
- CSP completa fica de fora: exige nonce para o script de tema e o Google Analytics, e isso desliga o cache das páginas (`cacheComponents`). Entra só `frame-ancestors 'none'`.
- API: `X-Content-Type-Options: nosniff` e remoção de `X-Powered-By`, sem dependência nova.

**Seed**
- Serviços e segmentos são criados só se a tabela estiver vazia. O usuário admin continua com `upsert`.

## Passos manuais na Vercel (depois do código)

1. No projeto do frontend: criar `BACKEND_URL` (endereço da API, sem `/api` no fim) e remover `NEXT_PUBLIC_API_URL`.
2. No projeto da API: `FRONTEND_URL` com o endereço do site; `NODE_ENV=production`; `JWT_SECRET` longo e aleatório.
3. (Recomendado) Regra de limite no Firewall da Vercel.

## Verificação

- Backend: `npm run lint`, `npm test`, `npm run build`.
- Frontend: `tsc --noEmit`, `npm run lint`, `npm run build`.
- Local: login → painel → sair → painel exige login de novo; orçamento e candidatura enviam.
- Produção: o mesmo roteiro e a conferência dos cabeçalhos.

## Decisões deixadas a quem for implementar

- Nome e localização exatos do helper de API em `frontend/src/lib/`.
- Forma de ler o IP original no `ThrottlerGuard` (sobrescrever `getTracker` ou `trust proxy`), conforme a doc do `@nestjs/throttler` instalado.
