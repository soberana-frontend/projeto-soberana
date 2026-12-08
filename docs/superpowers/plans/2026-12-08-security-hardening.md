# Correções de segurança — plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Fazer o login do painel funcionar com segurança em produção na Vercel e fechar as falhas de segurança apontadas no design.

**Architecture:** O Next reescreve `/api/*` para a API NestJS, então navegador, cookie e `proxy.ts` ficam todos no domínio do site. A API ganha DTO de login, um throttler que identifica o visitante pelo IP original, cabeçalhos básicos e um seed que não apaga dados.

**Tech Stack:** Next.js 16.4.6 / React 19.3, NestJS 12 (ESM) + Prisma 6.19 + Postgres, `@nestjs/throttler` 6.8, `class-validator`, Vitest.

**Spec:** `docs/superpowers/specs/2026-12-08-security-hardening-design.md`

## Global Constraints

- Sem dependências novas (nem `helmet`, nem `jose`, nem framework de teste no frontend).
- Backend ESM: imports relativos terminam em `.js`; testes em Vitest (`vi.*`), nunca `jest.*`.
- Validação continua em `class-validator`; não migrar para `StandardSchemaValidationPipe`.
- Código, nomes e mensagens em inglês; textos visíveis ao usuário em português.
- Sem commit, push ou troca de branch sem pedido explícito do usuário (regra do `AGENTS.md`). Os passos de commit foram omitidos de propósito.
- Não editar `node_modules/`, `.prisma/client`, `frontend/AGENTS.md`. Não ler `.env`.
- Cookie de sessão: nome `token`, `httpOnly: true`, `secure` em produção, `sameSite: 'lax'`, `path: '/'`, `maxAge` 24h, sem `domain`.
- Variável nova do frontend: `BACKEND_URL` (só servidor, sem `/api` no fim; padrão `http://localhost:3333`). `NEXT_PUBLIC_API_URL` sai de uso.

## Limites do ambiente de verificação

Os `node_modules` foram instalados no Windows: binários nativos (`rolldown`, `esbuild`, `oxlint`, SWC do Next) não rodam na VM Linux, e ela não tem rede. Na VM dá para rodar `tsc --noEmit` nos dois projetos e checar DTO e tracker com JS compilado. `npm test`, `npm run lint` e `npm run build` precisam ser rodados pelo usuário no Windows.

## Review Focus

1. Corpo de login sem `email` ou com `password` numérico → 400, não 500 (Task 1).
2. `x-forwarded-for` com vários IPs (`"203.0.113.7, 10.0.0.1"`) → o rastreador usa o primeiro (Task 2).
3. Sem `x-forwarded-for` → usa `req.ip`, sem quebrar o rate limit local (Task 2).
4. Sessão expirada no meio do uso do painel → próxima chamada 401 leva a `/admin/login`, sem tela vazia (Task 6).
5. Componentes de servidor buscando serviços/segmentos/notícias durante o build → usam `BACKEND_URL` absoluto e caem no fallback se a API estiver fora (Task 5).

---

### Task 1: DTO de login

**Files:**
- Create: `backend/src/auth/auth.dto.ts`
- Modify: `backend/src/auth/auth.controller.ts:13`
- Test: `backend/src/auth/auth.dto.spec.ts`

**Interfaces:**
- Produces: `export class LoginDto { email: string; password: string }`

- [ ] **Step 1: Testes que falham** em `auth.dto.spec.ts`, usando `plainToInstance(LoginDto, body)` + `validate()`:
  - `accepts a valid email and password` → 0 erros para `{ email: 'admin@soberana.com', password: 'S3nha-forte' }`
  - `rejects a missing email` → erro na propriedade `email`
  - `rejects a non-string password` → erro em `password` para `{ email: 'a@b.com', password: 12345 }`
  - `rejects a password longer than 128 chars` → erro em `password`
- [ ] **Step 2:** `npm test -- auth.dto` → FAIL (módulo não existe).
- [ ] **Step 3:** `LoginDto` com `@IsEmail() @MaxLength(150) email` e `@IsString() @IsNotEmpty() @MaxLength(128) password`. No controller, trocar o tipo inline por `@Body() loginDto: LoginDto`.
- [ ] **Step 4:** `npm test -- auth.dto` → PASS. Na VM: `tsc --noEmit -p backend`.

### Task 2: Throttler pelo IP original + cabeçalhos da API

**Files:**
- Create: `backend/src/common/guards/client-ip-throttler.guard.ts`
- Modify: `backend/src/app.module.ts` (`APP_GUARD` passa a usar o novo guard)
- Modify: `backend/src/main.ts` (cabeçalhos)
- Test: `backend/src/common/guards/client-ip-throttler.guard.spec.ts`

**Interfaces:**
- Produces: `export function resolveClientIp(req: { headers: Record<string, string | string[] | undefined>; ip?: string }): string` e `export class ClientIpThrottlerGuard extends ThrottlerGuard` com `protected getTracker(req)` que retorna `resolveClientIp(req)`.

- [ ] **Step 1: Testes que falham** para `resolveClientIp`:
  - `uses the first address of x-forwarded-for` → `'203.0.113.7'` para `'203.0.113.7, 10.0.0.1'`
  - `trims spaces` → `'203.0.113.7'` para `'  203.0.113.7 '`
  - `uses the first value when the header is an array` → `'198.51.100.2'` para `['198.51.100.2, 10.0.0.1']`
  - `falls back to req.ip` → `'127.0.0.1'` sem o cabeçalho
  - `returns 'unknown' when nothing is available`
- [ ] **Step 2:** `npm test -- client-ip` → FAIL.
- [ ] **Step 3:** Implementar `resolveClientIp` e o guard. Em `app.module.ts`, `useClass: ClientIpThrottlerGuard`.
- [ ] **Step 4:** Em `main.ts`, depois de `NestFactory.create`: desligar `x-powered-by` (`app.getHttpAdapter().getInstance().disable('x-powered-by')`) e um `app.use` que define `X-Content-Type-Options: nosniff`.
- [ ] **Step 5:** `npm test` → PASS (todos). Na VM: `tsc --noEmit -p backend` e checagem de `resolveClientIp` com JS compilado.

### Task 3: Seed que não apaga dados

**Files:**
- Modify: `backend/prisma/seed.ts`

O seed atual apaga **todos os orçamentos** (`prisma.budget.deleteMany()`), além de serviços, segmentos e notícias. Rodá-lo em produção apaga os contatos de clientes.

- [ ] **Step 1:** Remover `budget.deleteMany()`. Para `service`, `segment` e `news`: `createMany` só quando `count() === 0`; caso contrário, logar que a tabela já tem dados e pular. O admin continua com `upsert`.
- [ ] **Step 2:** Na VM: `tsc --noEmit` sobre o seed (mesmo tsconfig do backend). Manual (usuário, banco local): rodar o seed duas vezes e confirmar que um orçamento criado entre as execuções continua lá.

### Task 4: Endereço da API e repasse `/api/*`

**Files:**
- Create: `frontend/src/lib/api-base.ts`
- Modify: `frontend/next.config.mjs` (`rewrites`)
- Modify: `frontend/src/lib/api-client.ts:3`
- Modify: `frontend/.env.example`, `.env.example` (raiz)

**Interfaces:**
- Produces: `export const BACKEND_ORIGIN: string` (`process.env.BACKEND_URL ?? 'http://localhost:3333'`, sem barra final) e `export function getApiBase(): string` → `${BACKEND_ORIGIN}/api` no servidor (`typeof window === 'undefined'`), `'/api'` no navegador.

- [ ] **Step 1:** Criar `api-base.ts`. `next.config.mjs`: `async rewrites()` com `{ source: '/api/:path*', destination: `${backend}/api/:path*` }`, onde `backend` é lido de `process.env.BACKEND_URL` com o mesmo padrão (o config é `.mjs` e não importa o arquivo TS; repetir as duas linhas é aceitável).
- [ ] **Step 2:** `api-client.ts` passa a usar `getApiBase()` em `fetchApi`; a mensagem de `ApiError` status 0 não deve mais citar a URL.
- [ ] **Step 3:** `.env.example`s: trocar `NEXT_PUBLIC_API_URL` por `BACKEND_URL=http://localhost:3333`.
- [ ] **Step 4:** Na VM: `tsc --noEmit -p frontend` → sem erros. Usuário: `npm run build` no Windows; com a API local rodando, enviar um orçamento pela página `/orcamento` e confirmar no Network que a chamada vai para `/api/budget` no próprio site.

### Task 5: Sessão do painel (`proxy.ts`, logout, 401)

**Files:**
- Delete: `frontend/src/middleware.ts` · Create: `frontend/src/proxy.ts`
- Create: `frontend/src/lib/admin-api.ts`
- Modify: `frontend/src/app/admin/layout.tsx`
- Modify: `frontend/src/app/admin/login/page.tsx`, `admin/budgets/page.tsx`, `admin/news/page.tsx`, `admin/services/page.tsx`

**Interfaces:**
- Consumes: `getApiBase()` (Task 4)
- Produces: `export async function adminFetch(path: string, init?: RequestInit): Promise<Response>`: chama `getApiBase() + path` com `credentials: 'include'` e `Content-Type: application/json`; em 401 faz `window.location.assign('/admin/login')` e lança `Error('Unauthorized')`.
- Produces: `export async function logout(): Promise<void>`: `POST /auth/logout` via `adminFetch`, ignora erro de rede e depois `window.location.assign('/admin/login')`.

- [ ] **Step 1:** `proxy.ts` com o mesmo comportamento de `middleware.ts`, função exportada como `proxy`, mesmo `config.matcher`. Ref.: `node_modules/next/dist/docs/01-app/02-guides/upgrading/version-16.md:596`. Apagar `middleware.ts` (precisa de permissão de exclusão na pasta).
- [ ] **Step 2:** `layout.tsx`: remover o `useEffect` que lê `document.cookie` e o estado `isAuth`. Em `/admin/login`, renderizar só `children` (sem a barra lateral). O botão "Sair do Painel" chama `logout()`.
- [ ] **Step 3:** Páginas do painel e o login: trocar a montagem da URL com `NEXT_PUBLIC_API_URL` por `adminFetch` (login: `getApiBase()` + `fetch`, porque 401 no login é "senha errada", não sessão expirada).
- [ ] **Step 4:** Na VM: `tsc --noEmit -p frontend` e `grep -rn NEXT_PUBLIC_API_URL frontend/src` → nada. Usuário, local: login → orçamentos aparecem → "Sair" → abrir `/admin/budgets` redireciona ao login. Apagar o cookie `token` pelo DevTools no meio do uso e clicar em algo → vai para o login.

### Task 6: Cabeçalhos de segurança do site

**Files:**
- Modify: `frontend/next.config.mjs` (`headers`)

- [ ] **Step 1:** `async headers()` com `source: '/:path*'` e:
  - `Strict-Transport-Security: max-age=63072000; includeSubDomains`
  - `X-Content-Type-Options: nosniff`
  - `X-Frame-Options: DENY`
  - `Content-Security-Policy: frame-ancestors 'none'`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- [ ] **Step 2:** Usuário: `npm run build && npm start`, `curl -I http://localhost:3000` mostra os seis cabeçalhos; o vídeo do hero, o tema e o banner de cookies continuam funcionando.

### Task 7: Documentação

**Files:**
- Modify: `README.md:125-135` (seção Segurança), `AGENTS.md` (lista de módulos do backend inclui `job-applications/`; menciona `BACKEND_URL`)

- [ ] **Step 1:** README: `proxy.ts` no lugar de `middleware.ts`; explicar o repasse `/api/*`; remover a recomendação de `sameSite: 'none'`; listar os passos manuais na Vercel do design.
- [ ] **Step 2:** Revisar o texto lido de ponta a ponta.

### Task 8: Verificação final

- [ ] Na VM: `tsc --noEmit` nos dois projetos; `git status` mostra só os arquivos deste plano (mais o `tsconfig.build.tsbuildinfo`, que já estava lá).
- [ ] Revisão do diff completo contra o design.
- [ ] Lista para o usuário rodar no Windows: `backend: npm run lint && npm test && npm run build`; `frontend: npm run lint && npm run build`; o roteiro manual das Tasks 4–6.
