# Projeto Soberana

Responda em português; código, nomes e mensagens de commit em inglês.

As regras por área vivem nos `AGENTS.md` de cada aplicação, mantidos junto com os
frameworks. Este arquivo é o que carrega em toda sessão; ele aponta para elas e guarda só o
que não está lá.

## 1. O que é este repositório

Monorepo com duas aplicações independentes:

- `frontend/` — Next.js **16.4.6** com React **19.3.0**, TypeScript 6, ESLint. `app/` no
  padrão do App Router.
- `backend/` — NestJS **12.0.1**, ESM (`"type": "module"`), Prisma **6.19.3** sobre Postgres.
- `.env.example` na raiz lista as variáveis.
- `docs/` guarda material de apoio do projeto.

Módulos do backend em `backend/src/`: `auth/`, `budget/`, `job-applications/`, `news/`,
`segments/`, `services/`, `common/`, `prisma/`. O navegador chama a API por `/api` no próprio
site (repasse em `frontend/next.config.mjs` para `BACKEND_URL`); use `getApiBase()` de
`frontend/src/lib/api-base.ts` e, no painel, `adminFetch()` de `frontend/src/lib/admin-api.ts`.
Schema em `backend/prisma/schema.prisma`, migrações em
`backend/prisma/migrations/`.

## 2. A documentação da versão vence a sua memória

Estas duas stacks são mais novas do que o seu conhecimento de treino. Não confie na memória
para APIs, convenções, estrutura de pastas ou nomes de pacotes. Antes de escrever código em
uma área, leia o `AGENTS.md` dela:

- **Frontend** → `frontend/AGENTS.md`. A documentação do Next desta versão vem embutida em
  `frontend/node_modules/next/dist/docs/` (`index.md`, `01-app/`, `02-pages/`,
  `03-architecture/`, `04-community/`). Consulte o guia relevante **antes** de escrever
  código e cite na resposta qual arquivo embasou a decisão.
- **Backend** → `backend/AGENTS.md`. Cobre os pacotes de primeira parte do NestJS 12,
  `StandardSchemaValidationPipe`, `NodeAdapter` e o NestJS Observe.

Se a documentação contradisser o que você lembra, a documentação ganha — e diga isso
explicitamente na resposta.

`frontend/AGENTS.md` é reescrito pelo `next dev`: o bloco entre `BEGIN/END:nextjs-agent-rules`
volta toda vez que o servidor roda. Não tente "limpar" a alteração pendente apagando o
trecho; se ela incomodar no diff, commite junto com o seu trabalho.

## 3. Convenções que quebram o build se ignoradas

- **ESM no backend:** imports relativos terminam em `.js`, inclusive ao importar arquivos
  `.ts`. `__dirname` não existe — use `import.meta.dirname`.
- **Testes em Vitest:** `vi.fn()`, `vi.mock()`, `vi.spyOn()`. Nunca `jest.*`.
- **Lint do backend é oxlint** (`oxlint --type-aware`), não ESLint. O frontend usa ESLint
  puro. Não misture configurações nem sugira migrar uma para a outra.
- **Validação:** os DTOs hoje usam `class-validator`. O NestJS 12 prefere
  `StandardSchemaValidationPipe`, mas a migração não foi feita e não deve entrar de carona
  numa tarefa — só se for pedida.
- **Telemetria:** `ObserveModule` não está registrado no `app.module.ts`. Nada é enviado ao
  NestJS Observe; não presuma traces, métricas ou logs de produção ativos.
- **Prisma:** o client é gerado em `backend/node_modules/.prisma/client`. Se estiver ausente,
  rode `npm run prisma:generate` antes de investigar qualquer erro de import.

## 4. Comandos

Backend (`cd backend`):

| Comando | O que faz |
|---|---|
| `npm run start:dev` | sobe com watch |
| `npm run lint` | oxlint type-aware em `src/` e `test/` |
| `npm test` | Vitest (unit) |
| `npm run test:e2e` | Vitest com `vitest.config.e2e.ts` |
| `npm run prisma:migrate` | `prisma migrate dev` |
| `npm run prisma:seed` | seed via `tsx prisma/seed.ts` |

Frontend (`cd frontend`):

| Comando | O que faz |
|---|---|
| `npm run dev` | `next dev` (regenera o `AGENTS.md`) |
| `npm run build` | `next build` |
| `npm run lint` | ESLint |

## 5. Como trabalhar

1. Leia o `AGENTS.md` da área e a documentação local da versão.
2. Leia o código em volta do ponto da mudança antes de alterar — controllers, services, DTOs
   e o schema do Prisma formam um conjunto.
3. Faça a menor mudança que resolve o problema. Sem refatoração de carona, sem renomear o que
   não foi pedido.
4. Rode o que a área oferece: lint e testes. Se não puder rodar, diga por quê.
5. Relate o que mudou, onde, o que você verificou e **o que não verificou**. Ao apontar
   código, use `caminho/arquivo.ts:linha`.

## 6. Git

- Não faça commit, push, rebase, troca de branch ou merge sem pedido explícito.
- **Nunca descarte alterações não commitadas** para "deixar a árvore limpa": sem
  `git checkout -- .`, `git stash`, `git reset --hard` ou equivalentes.
- O repositório costuma ter trabalho em andamento além do que você está fazendo. Trate o que
  já está na árvore como de outra pessoa: não é seu para reverter nem para "consertar" sem
  pedir.

## 7. Limites

- Não edite arquivos gerados: `node_modules/`, `.prisma/client`, `frontend/AGENTS.md`.
- Não adicione dependências sem pedir. Antes de propor uma biblioteca, verifique se existe
  pacote de primeira parte (a lista está no `backend/AGENTS.md`).
- Não leia nem imprima valores de `.env`. `.env.example` serve para entender quais variáveis
  existem.
- Se o enunciado partir de premissa errada, diga isso antes de executar.
