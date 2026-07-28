# Finance AI

Plataforma de gestão financeira pessoal. Dashboard interativo, relatórios inteligentes, chat financeiro e assinatura premium via Stripe.

## Tech Stack

### Frontend
| Tecnologia | Versão |
|---|---|
| **Framework** | Next.js 16 (App Router, Turbopack) |
| **Linguagem** | TypeScript 5 |
| **UI / Componentes** | React 19, Base UI, shadcn/ui |
| **Estilização** | Tailwind CSS 4, tw-animate-css |
| **Gráficos** | Recharts |
| **Formulários** | react-hook-form + Zod |
| **Tabelas** | TanStack Table |
| **Ícones** | Lucide React |
| **Datas** | date-fns |
| **Markdown** | react-markdown |

### Backend / Infra
| Tecnologia | Função |
|---|---|
| **ORM** | Prisma 7 (PostgreSQL) |
| **Banco** | Neon (PostgreSQL serverless) |
| **Autenticação** | Clerk |
| **Pagamentos** | Stripe (Checkout + Webhooks) |
| **Hospedagem** | Vercel (Production) |
| **Print PDF** | html2pdf.js / window.print() |

## Funcionalidades

- **Dashboard**: Resumo financeiro com saldo, receitas, despesas e investimentos
- **Transações**: CRUD completo com categorias e métodos de pagamento
- **Relatório IA**: Geração de relatório financeiro automatizado com dados reais
- **Chat IA**: Assistente financeiro que responde perguntas sobre seus dados
- **Assinatura Premium**: Planos via Stripe (Básico grátis · Premium R$19/mês)
- **Exportar PDF**: Relatórios exportáveis para salvar no computador

## Design System

- **Cores**: Tema escuro · Primário roxo (`oklch(52% 0.25 280)`) · Destrutivo vermelho
- **Tipografia**: Mulish (Google Fonts)
- **Componentes**: Base UI + shadcn/ui com layout responsivo

## Getting Started

```bash
# Instalar dependências
npm install

# Iniciar dev server
npm run dev

# Build production
npm run build
```

## Ambiente

Copie `.env` e configure:

| Variável | Descrição |
|---|---|
| `DATABASE_URL` | Neon PostgreSQL |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk publishable key |
| `CLERK_SECRET_KEY` | Clerk secret key |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |
| `STRIPE_SECRET_KEY` | Stripe secret key |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook signing secret |
| `NEXT_PUBLIC_APP_URL` | URL da aplicação |

## Deploy

```bash
npx vercel --prod
```

## Estrutura

```
app/
├── (home)/       → Dashboard, resumo financeiro
├── _actions/     → Server Actions (chat, relatório)
├── _components/  → Componentes compartilhados
├── _data/        → Data fetching
├── _lib/         → Config (stripe, prisma)
├── api/          → API Routes (stripe, webhook, debug)
├── chat/         → Chat IA
├── login/        → Autenticação
├── subscription/ → Planos e assinatura
└── transactions/ → Gerenciamento de transações

prisma/
└── schema.prisma → Modelo de dados (Transaction)
```