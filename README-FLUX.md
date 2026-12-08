# Fluxo do Projeto Soberana (Monorepo)

## 📁 Estrutura Geral

```
projeto_soberana/
├── frontend/ # Next.js 16 + React 19 (porta 3001)
│ ├── src/app/ # Rotas (App Router)
│ ├── src/components/ui/ # Componentes globais
│ ├── src/features/ # Módulos por domínio
│ └── src/lib/ # Tipos + API Client
├── backend/ # NestJS 12 + TypeScript (porta 3333)
│ └── src/{services,segments,news,budget}/ # Módulos da API
├── docs/ # Documentação e diagramas
│ ├── LEIA-ME.txt # Histórico dos templates legados
│ └── architecture-diagram.html # Diagrama interativo
├── vercel.json # Configuração de deploy (aponta para frontend/)
└── README-FLUX.md # Este arquivo
```

## 🔄 Fluxo Completo de Dados

### Request do Usuário → Resposta Final

```
Browser (usuário)
 ↓ HTTP Request
Next.js Server (porta 3001)
 ↓ Server Component executa
api-client.ts → fetch('http://localhost:3333/api/*')
 ↓ HTTP Request interno
NestJS Backend (porta 3333)
 ↓ Controller → Service
Dados em memória (arrays const)
 ↓ Response JSON
Next.js serializa dados como props
 ↓ HTML pré-renderizado (ISR)
Browser renderiza página
 ↓ Client Components hidratam
Interatividade ativa (menu, carrossel, formulário)
```

### Fluxo de Mutação (Orçamento)

```
Usuário preenche formulário → BudgetForm (Client Component)
 ↓ submitBudget(CreateBudgetDto)
POST http://localhost:3333/api/budget
 ↓ CORS check (origin: localhost:3001)
BudgetController.create(@Body dto)
 ↓ Validação básica (sem class-validator ainda)
BudgetService.create(dto)
 ↓ Gera id, createdAt, status: 'new'
Array budgets.push(budget)
 ↓ Response: BudgetRequest
Frontend exibe mensagem de sucesso
```

## 🏗️ Arquitetura Feature-Based (Frontend)

Cada domínio de negócio tem sua própria pasta em `src/features/`:

```
features/
├── hero/ # Hero banner + estatísticas
│ ├── components/Hero.tsx
│ ├── components/Stats.tsx
│ └── index.ts # Barrel file
├── services/ # Carrossel 3D de serviços
│ ├── components/ServicesCarousel.tsx (Client)
│ └── index.ts
├── segments/ # Segmentos de mercado
│ ├── components/Segments.tsx (Server)
│ └── index.ts
├── news/ # Notícias
│ ├── components/News.tsx (Server)
│ └── index.ts
├── budget/ # Formulário de orçamento
│ ├── components/BudgetForm.tsx (Client)
│ └── index.ts
├── team/ # Equipe + liderança
│ ├── components/Team.tsx
│ ├── components/Leadership.tsx
│ └── index.ts
└── social/ # Ação social
 ├── components/SocialAction.tsx
 └── index.ts
```

**Padrão de import nas páginas:**
```typescript
// app/page.tsx
import { Hero, Stats } from '@/features/hero';
import { ServicesCarousel } from '@/features/services';
import { Segments } from '@/features/segments';
// ...etc
```

## 🔌 Contratos entre Frontend e Backend

### Shared Types (`frontend/src/lib/types.ts`)
Espelham os DTOs/interfaces do backend:
- `ServiceItem` ↔ `backend/src/services/services.service.ts`
- `SegmentItem` ↔ `backend/src/segments/segments.service.ts`
- `NewsItem` ↔ `backend/src/news/news.service.ts`
- `CreateBudgetDto` ↔ `backend/src/budget/budget.dto.ts`
- `BudgetRequest` ↔ `backend/src/budget/budget.service.ts`

### API Endpoints Consumidos
| Frontend Function | Backend Endpoint | Método |
|-------------------|------------------|--------|
| `getServices()` | `/api/services` | GET |
| `getSegments()` | `/api/segments` | GET |
| `getNews()` | `/api/news` | GET |
| `submitBudget()` | `/api/budget` | POST |

## 🚀 Como Rodar o Projeto

### Desenvolvimento Local
```bash
# 1. Backend (terminal 1)
cd backend
npm install
npm run start:dev # Porta 3333

# 2. Frontend (terminal 2)
cd frontend
npm install
npm run dev # Porta 3001
```

### Build de Produção
```bash
# Backend
cd backend && npm run build && npm run start:prod

# Frontend
cd frontend && npm run build && npm run start
```

### Deploy (Vercel)
- `vercel.json` na raiz configura `frontend/` como root directory
- Backend precisa de hosting separado (Railway, Render, Fly.io, etc.)
- Variável `NEXT_PUBLIC_API_URL` deve apontar para URL do backend em produção

## 📊 Estratégia de Renderização

| Página | Tipo | Cache | Observação |
|--------|------|-------|------------|
| `/` (Home) | Partial Prerender | ISR 30min | Footer streamado dinamicamente |
| `/orcamento` | Static + Client Form | Estático | BudgetForm hidrata no client |
| `/institucional` | Static | Estático | Conteúdo fixo |
| `/premios` | Static | Estático | Conteúdo fixo |
| `/parceiros` | Static | Estático | Conteúdo fixo |

## ⚠️ Limitações Atuais

1. **Sem banco de dados** — Dados perdidos ao reiniciar backend
2. **Sem autenticação** — Rotas administrativas públicas
3. **Sem validação robusta** — DTOs não validados na entrada
4. **Sem integração de notificação** — Orçamentos não disparam e-mail/WhatsApp
5. **Sem painel admin** — Conteúdo gerenciado apenas via código

## 📈 Próximos Passos Recomendados

1. Adicionar TypeORM/Prisma + PostgreSQL para persistência
2. Implementar `class-validator` ou Zod nos DTOs do backend
3. Criar módulo de autenticação JWT para rotas protegidas
4. Integrar serviço de e-mail (SendGrid, AWS SES) para notificações
5. Construir painel administrativo (`/admin`) com CRUD de conteúdo

## 🔗 Links Úteis

- [Diagrama Interativo da Arquitetura](./docs/architecture-diagram.html)
- [Fluxo do Frontend](./frontend/README-FLUX.md)
- [Fluxo do Backend](./backend/README-FLUX.md)
- [Histórico dos Templates Legados](./docs/LEIA-ME.txt)