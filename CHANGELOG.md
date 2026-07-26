# Changelog - Transações

## O que foi feito

### Correção de ambiente
- **Banco de dados**: Docker PostgreSQL estava configurado na porta `5433` mas o serviço não estava rodando. Iniciado o container `finance-ai-database` via `docker compose up -d`.
- **`prisma migrate dev`**: Aplicada a migration existente para criar a tabela `Transaction` no banco.

### Correção de imports (client-side)
- Todos os componentes client-side (`_columns`, `type-badge`, `edit-transaction-button`, `delete-transaction-button`, `_constants`) importavam de `@/src/generated/client` ou `@prisma/client`, que usam o runtime Node.js (`node:module`) e quebram no navegador com Turbopack.
- **Solução**: Alterado para `@/src/generated/browser`, que importa de `@prisma/client/runtime/index-browser` (sem dependência de `node:module`).

### Serialização de Decimal
- O campo `amount` do modelo `Transaction` é `Decimal` (objeto `decimal.js`), que não é serializável para componentes client.
- **Solução**: Em `page.tsx`, os registros são mapeados com `Number(t.amount)` antes de serem passados ao `DataTable`.

### Arquivos criados

| Arquivo | Descrição |
|---|---|
| `app/_components/ui/badge.tsx` | Componente Badge reutilizável com variantes (default, secondary, destructive, outline, ghost, link) |
| `app/_components/ui/data-table.tsx` | DataTable genérico usando `@tanstack/react-table` |
| `app/_components/ui/table.tsx` | Componentes Table (Table, Header, Body, Row, Cell) com estilo base |
| `app/_lib/prisma.ts` | Singleton do PrismaClient com adapter PostgreSQL |
| `app/_constants/transactions.ts` | Labels em português para categorias e métodos de pagamento |
| `app/transactions/_columns/index.tsx` | Definição das colunas da tabela de transações |
| `app/transactions/_components/type-badge.tsx` | Badge colorido por tipo (Depósito/Despesa/Investimento) |
| `app/transactions/_components/edit-transaction-button.tsx` | Botão "Editar" com ícone |
| `app/transactions/_components/delete-transaction-button.tsx` | Botão "Excluir" com ícone |

### Arquivos modificados

| Arquivo | Mudança |
|---|---|
| `app/transactions/page.tsx` | Import corrigido de `transactionscolumns` para `transactionColumns`; serialização de `amount` |
| `package.json` | Adicionada dependência `@tanstack/react-table` |
| `package-lock.json` | Atualizado automaticamente |

### Dependências adicionadas
- `@tanstack/react-table` ^8.21.3
