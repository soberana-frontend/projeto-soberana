# Fluxo do Backend - Projeto Soberana

## 📁 Estrutura da Pasta

```
backend/
├── src/
│   ├── main.ts                 # Bootstrap NestJS (CORS, prefixo /api, porta 3333)
│   ├── app.module.ts           # Módulo raiz (importa todos os módulos)
│   ├── app.controller.ts       # Health check raiz
│   ├── app.service.ts          # Serviço base
│   ├── services/               # Módulo de Serviços
│   │   ├── services.module.ts
│   │   ├── services.controller.ts
│   │   └── services.service.ts
│   ├── segments/               # Módulo de Segmentos
│   │   ├── segments.module.ts
│   │   ├── segments.controller.ts
│   │   └── segments.service.ts
│   ├── news/                   # Módulo de Notícias
│   │   ├── news.module.ts
│   │   ├── news.controller.ts
│   │   └── news.service.ts
│   └── budget/                 # Módulo de Orçamentos
│       ├── budget.module.ts
│       ├── budget.controller.ts
│       ├── budget.service.ts
│       └── budget.dto.ts       # CreateBudgetDto
├── test/                       # Testes E2E
│   └── app.e2e-spec.ts
├── dist/                       # Output de build (gitignored)
├── tsconfig.json               # Configuração TypeScript
├── nest-cli.json               # Configuração NestJS CLI
├── vitest.config.ts            # Configuração Vitest (unitários)
├── vitest.config.e2e.ts        # Configuração Vitest (E2E)
└── package.json                # Dependências (NestJS 12, Vitest, Oxlint)
```

## 🔄 Fluxo de Request

### 1. Inicialização
```
main.ts
  ↓ NestFactory.create(AppModule)
  ↓ enableCors({ origin: FRONTEND_URL || 'http://localhost:3001' })
  ↓ setGlobalPrefix('api')
  ↓ listen(PORT || 3333)
  → Servidor rodando em http://localhost:3333/api
```

### 2. Ciclo de Vida de uma Request
```
HTTP Request → Express Middleware → NestJS Router
  ↓
Controller (@Get/@Post)
  ↓ Validação básica (ParseIntPipe, @Body)
Service (lógica de negócio)
  ↓ Acesso a dados (atualmente em memória)
Response JSON → Cliente
```

### 3. Padrão Controller → Service → Module

Cada módulo segue o padrão NestJS:

**Module** (`*.module.ts`):
- Declara controllers e providers
- Gerencia injeção de dependências
- Importado no `AppModule`

**Controller** (`*.controller.ts`):
- Define rotas HTTP (`@Get`, `@Post`)
- Valida parâmetros de entrada (`@Param`, `@Body`)
- Delega lógica ao service
- Retorna resposta JSON

**Service** (`*.service.ts`):
- Contém lógica de negócio
- Acessa/manipula dados
- Injetado via construtor no controller

## 📡 Endpoints da API

| Método | Rota | Controller | Descrição |
|--------|------|------------|-----------|
| GET | `/api/services` | ServicesController | Lista todos os serviços |
| GET | `/api/services/:id` | ServicesController | Busca serviço por ID |
| GET | `/api/segments` | SegmentsController | Lista segmentos de mercado |
| GET | `/api/news` | NewsController | Lista notícias |
| POST | `/api/budget` | BudgetController | Cria novo orçamento |
| GET | `/api/budget` | BudgetController | Lista orçamentos recebidos |

## 💾 Dados Atuais (Em Memória)

⚠️ **ATENÇÃO**: Todos os dados estão armazenados em arrays `const` nos services. Não há persistência.

### Services (6 itens)
```typescript
interface ServiceItem {
  id: number;
  title: string;
  description: string;
  icon: string; // shield, building, camera, route, users, user-shield
}
```

### Segments (3 itens)
```typescript
interface SegmentItem {
  id: number;
  title: string;
  description: string;
}
```

### News (3 itens)
```typescript
interface NewsItem {
  id: number;
  title: string;
  summary: string;
  date: string;
  featured: boolean;
}
```

### Budget (dinâmico)
```typescript
// Entrada (DTO)
interface CreateBudgetDto {
  name: string;      // required
  email: string;     // required
  phone?: string;    // optional
  company?: string;  // optional
  serviceType?: string; // optional
  message: string;   // required
}

// Saída
interface BudgetRequest extends CreateBudgetDto {
  id: number;
  createdAt: string; // ISO timestamp
  status: 'new' | 'contacted' | 'closed';
}
```

## 🔧 Configuração

### Variáveis de Ambiente
```env
PORT=3333
FRONTEND_URL=http://localhost:3001
```

### CORS
Habilitado em `main.ts`:
- Origin: `process.env.FRONTEND_URL` ou `http://localhost:3001`
- Methods: GET, POST, PUT, DELETE
- Credentials: true

### Prefixo Global
Todas as rotas têm prefixo `/api` automaticamente.

## 🚀 Comandos Disponíveis

```bash
# Desenvolvimento
npm run start:dev      # Watch mode (reinicia automaticamente)
npm run start:debug    # Debug mode com inspector

# Build e Produção
npm run build          # Compila TypeScript → dist/
npm run start:prod     # Executa dist/main.js

# Testes
npm run test           # Testes unitários (Vitest)
npm run test:watch     # Watch mode
npm run test:cov       # Coverage report
npm run test:e2e       # Testes end-to-end

# Qualidade
npm run lint           # Oxlint type-aware
npm run format         # Prettier
```

## 📦 Dependências Principais

**Runtime:**
- `@nestjs/common@12` - Decorators, DI, pipes
- `@nestjs/core@12` - Framework core
- `@nestjs/platform-express@12` - Adapter HTTP
- `reflect-metadata` - Suporte a decorators
- `rxjs` - Observables (usado internamente pelo NestJS)

**Dev:**
- `@nestjs/cli@12` - Scaffolding e build
- `vitest@4` - Test runner rápido
- `oxlint@1.58` - Linter type-aware (mais rápido que ESLint)
- `prettier@3` - Formatação
- `supertest@7` - Testes HTTP E2E
- `typescript@6` - Compilador TS

## ⚠️ Pontos de Atenção

1. **Sem banco de dados** - Dados são perdidos ao reiniciar o servidor
2. **Sem validação de DTO** - `CreateBudgetDto` não valida campos obrigatórios na entrada
3. **Sem autenticação** - `GET /api/budget` é público (qualquer um pode listar orçamentos)
4. **ESM Modules** - `"type": "module"` no package.json; imports usam `.js` extension
5. **Porta padrão 3333** - Diferente do frontend (3001) para evitar conflito

## 🔗 Relação com Frontend

- Backend expõe API REST em `http://localhost:3333/api`
- Frontend consome via `lib/api-client.ts` com fetch tipado
- Tipos devem ser espelhados entre `budget.dto.ts` (backend) e `lib/types.ts` (frontend)
- CORS permite requests apenas de `http://localhost:3001`