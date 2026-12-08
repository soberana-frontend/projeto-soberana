# Fluxo do Frontend - Projeto Soberana

## 📁 Estrutura da Pasta

```
frontend/
├── src/
│   ├── app/                 # Rotas (App Router Next.js 16)
│   │   ├── page.tsx         # Home (Server Component + Partial Prerender)
│   │   ├── layout.tsx       # Root Layout (Server Component)
│   │   ├── loading.tsx      # Suspense fallback global
│   │   ├── error.tsx        # Error boundary (Client Component)
│   │   ├── not-found.tsx    # Página 404
│   │   └── orcamento/       # Rota de orçamento
│   │       └── page.tsx     # Server Component que usa BudgetForm
│   ├── components/ui/       # Componentes globais reutilizáveis
│   │   ├── Header.tsx       # Menu mobile (Client - useState)
│   │   ├── Footer.tsx       # Rodapé (Server - connection())
│   │   ├── Logo.tsx         # Logo da empresa
│   │   ├── WhatsAppButton.tsx
│   │   └── CtaBanner.tsx    # Banner de call-to-action
│   ├── features/            # Módulos por domínio de negócio
│   │   ├── hero/            # Hero + Stats (home)
│   │   ├── services/        # Carrossel 3D de serviços (Client)
│   │   ├── segments/        # Segmentos de mercado (Server)
│   │   ├── news/            # Notícias (Server)
│   │   ├── budget/          # Formulário de orçamento (Client)
│   │   ├── team/            # Equipe + Liderança
│   │   └── social/          # Ação social
│   └── lib/                 # Utilitários e configurações
│       ├── types.ts         # Interfaces compartilhadas (espelha DTOs do backend)
│       └── api-client.ts    # Cliente HTTP tipado com revalidação
├── public/                  # Assets estáticos (imagens, vídeos)
│   └── images/              # Imagens movidas da raiz
├── tsconfig.json            # Configuração TypeScript
└── package.json             # Dependências (Next.js 16, React 19)
```

## 🔄 Fluxo de Dados

### 1. Request do Usuário
```
Browser → Next.js Server (porta 3001) → API REST (porta 3333)
```

### 2. Renderização de Páginas

**Server Components (maioria das páginas):**
- `page.tsx` executa no servidor
- Chama `getServices()`, `getSegments()`, `getNews()` via `api-client.ts`
- API client faz `fetch` para `http://localhost:3333/api/*`
- Dados são serializados e enviados ao browser como props
- HTML é pré-renderizado (ISR com revalidação)

**Client Components (interatividade):**
- `Header.tsx` - Gerencia estado do menu mobile (`useState`)
- `ServicesCarousel.tsx` - Carrossel 3D com drag/touch events
- `BudgetForm.tsx` - Formulário com validação e submit
- `error.tsx` - Error boundary com botão de reset

**Partial Prerendering (Home):**
- Shell HTML é estático (Hero, Stats, Services, etc.)
- Footer com `new Date()` é streamado dinamicamente via `await connection()`

### 3. Estratégias de Cache (ISR)

| Rota | Revalidação | Comportamento |
|------|-------------|---------------|
| `/` (Home) | 30 minutos | Partial Prerender + ISR |
| `/services` | 1 hora | Revalida dados de serviços |
| `/segments` | 1 hora | Revalida segmentos |
| `/news` | 30 minutos | Revalida notícias |
| `/orcamento` | Estático | Formulário é Client Component |

### 4. Mutação de Dados (POST)

```
BudgetForm (Client)
  ↓ submitBudget(dto)
api-client.ts → POST /api/budget
  ↓
NestJS BudgetController → BudgetService
  ↓
Array em memória (futuro: banco de dados)
  ↓
Response: BudgetRequest { id, createdAt, status }
```

## 🎨 Padrões de Arquitetura

### Feature-Based Architecture
Cada feature em `src/features/{domain}/` contém:
- `components/` - Componentes React específicos do domínio
- `services/` - Chamadas de API (futuro, se necessário)
- `types/` - Interfaces específicas (reutiliza de `lib/types.ts`)
- `index.ts` - Barrel file para exports simplificados

### Shared Types
- `lib/types.ts` espelha os DTOs do backend (`CreateBudgetDto`, `ServiceItem`, etc.)
- Garante type-safety entre frontend e backend
- Single source of truth para contratos de dados

### Barrel Files
Cada feature tem um `index.ts` que exporta seus componentes:
```typescript
// features/hero/index.ts
export { default as Hero } from './components/Hero';
export { default as Stats } from './components/Stats';

// Uso na page.tsx:
import { Hero, Stats } from '@/features/hero';
```

## 🚀 Comandos Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de dev (porta 3001)

# Build
npm run build        # Build de produção (Next.js 16 + Turbopack)
npm run start        # Inicia servidor de produção

# Qualidade
npm run lint         # ESLint com regras Next.js
```

## 🔧 Configuração

### Variáveis de Ambiente
```env
NEXT_PUBLIC_API_URL=http://localhost:3333/api
```

### TypeScript
- `tsconfig.json` configurado com paths `@/*` → `./src/*`
- Strict mode habilitado
- Incremental compilation para builds rápidos

## 📦 Dependências Principais

- **next@16.4.6** - Framework com App Router, Partial Prerendering, Cache Components
- **react@19.3.0** - UI library com Server/Client Components
- **typescript@6.0** - Tipagem estrita
- **eslint@9** - Linting com eslint-config-next

## 🎯 Pontos de Atenção

1. **Sem banco de dados no frontend** - Toda persistência é feita via API REST
2. **Footer usa `await connection()`** - Necessário para Next.js 16 aceitar `new Date()` em Server Component
3. **Carrossel 3D é Client Component** - Requer interatividade (drag/touch)
4. **Barrel files são opcionais** - Mas simplificam imports nas páginas

## 🔗 Relação com Backend

- Frontend consome API REST em `http://localhost:3333/api`
- Tipos em `lib/types.ts` devem sempre espelhar os DTOs do backend
- CORS está habilitado no backend para `http://localhost:3001`
- Prefixo global `/api` em todas as rotas do backend