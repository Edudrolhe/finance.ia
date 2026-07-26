# Changelog — Módulo de Transações

## Escopo

Implementação da página de listagem de transações financeiras com tabela interativa, badges de tipo, componentes reutilizáveis e seed do banco de dados.

---

## Arquivos criados

### UI — `app/_components/ui/`

| Arquivo | Descrição |
|---|---|
| `badge.tsx` | Componente `Badge` com variantes (default, secondary, destructive, outline, ghost, link) via `class-variance-authority` |
| `data-table.tsx` | `DataTable` genérico usando `@tanstack/react-table` com `useReactTable` |
| `table.tsx` | Primitivas de tabela (Table, Header, Body, Row, Cell) com estilização base |

### Transações — `app/transactions/`

| Arquivo | Descrição |
|---|---|
| `_columns/index.tsx` | Definição das colunas com `ColumnDef<Transaction>`. Renderiza nome, tipo (badge), categoria, método de pagamento, data (pt-BR), valor (BRL) e ações |
| `_components/type-badge.tsx` | Badge colorido por tipo: Depósito (default/verde), Despesa (destructive/vermelho), Investimento (secondary/cinza) com ícone `CircleIcon` preenchido |
| `_components/edit-transaction-button.tsx` | Botão "Editar" com ícone `PencilIcon` |
| `_components/delete-transaction-button.tsx` | Botão "Excluir" com ícone `TrashIcon` |

### Dados — `app/`

| Arquivo | Descrição |
|---|---|
| `_constants/transactions.ts` | Mapas de labels em português para `TransactionCategory` e `TransactionPaymentMethod` |
| `_lib/prisma.ts` | Singleton do `PrismaClient` com `PrismaPg` adapter e caching global |

### Database

| Arquivo | Descrição |
|---|---|
| `prisma/seed.ts` | Seed que limpa transações antigas e insere 3 registros de exemplo (despesa, depósito, investimento) vinculados a `user_teste_clerk` |

---

## Arquivos modificados

| Arquivo | Mudança |
|---|---|
| `app/transactions/page.tsx` | Server component que busca dados via Prisma, serializa `Decimal` → `Number` e renderiza `<DataTable>`. Import corrigido de `transactionscolumns` → `transactionColumns` |
| `prisma.config.ts` | Adicionado `migrations.seed: "npx tsx prisma/seed.ts"` |
| `package.json` | Adicionada dependência `@tanstack/react-table` ^8.21.3 |

---

## Correções aplicadas

### 1. Import de Prisma em client-side
`@prisma/client/runtime/client.mjs` usa `node:module` (incompatível com browser).  
**Solução**: componentes `"use client"` importam de `@/src/generated/browser` (usa runtime `index-browser`).

### 2. Serialização de Decimal
O campo `amount` é `Decimal` (objeto não serializável).  
**Solução**: `page.tsx` converte com `Number(t.amount)` antes de passar ao DataTable.

### 3. Conexão com banco
Docker PostgreSQL parado na porta 5433.  
**Solução**: `docker compose up -d`.

### 4. Seed sem dotenv
`process.env.DATABASE_URL` não era carregado ao rodar com `tsx`.  
**Solução**: `import "dotenv/config"` no topo do seed.

### 5. PrismaClient sem adapter
Prisma v7 exige `adapter` no construtor.  
**Solução**: `new PrismaClient({ adapter })` com `PrismaPg` + `Pool` externo.

### 6. fill do CircleIcon
Lucide define `fill="none"` inline que sobrescreve CSS.  
**Solução**: passado `fill="currentColor"` como prop no componente.

---

## Setup para novo dev

```bash
# 1. Subir banco
docker compose up -d

# 2. Aplicar migrations
npx prisma migrate dev

# 3. Popular com dados de teste
npx prisma db seed

# 4. Rodar app
npm run dev
```
