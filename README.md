<div align="center">
  <img src="public/logo.png" alt="Finance IA" width="240"/>
  <h1>Finance IA</h1>
  <p>Plataforma de gestão financeira pessoal com inteligência artificial</p>
  <p>
    <img src="https://img.shields.io/badge/Next.js-16.2-000?logo=next.js" alt="Next.js 16"/>
    <img src="https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript" alt="TypeScript"/>
    <img src="https://img.shields.io/badge/Prisma-7-2d3748?logo=prisma" alt="Prisma 7"/>
    <img src="https://img.shields.io/badge/Stripe-635bff?logo=stripe" alt="Stripe"/>
    <img src="https://img.shields.io/badge/Clerk-6c47ff?logo=clerk" alt="Clerk"/>
    <img src="https://img.shields.io/badge/Tailwind-4-06b6d4?logo=tailwindcss" alt="Tailwind CSS 4"/>
  </p>
</div>

---

## Visão Geral

Finance IA é um sistema completo de gestão financeira desenvolvido com Next.js 19 + React 19. Dashboard interativo, categorização inteligente de transações, relatórios automatizados, assistente de chat financeiro e assinatura premium via Stripe.

---

## Demonstração

<div align="center">
  <table>
    <tr>
      <td><img src="public/_images/01.png" alt="Dashboard" width="400"/></td>
      <td><img src="public/_images/02.png" alt="Transações" width="400"/></td>
    </tr>
    <tr>
      <td align="center"><em>Dashboard financeiro</em></td>
      <td align="center"><em>Gestão de transações</em></td>
    </tr>
    <tr>
      <td><img src="public/_images/03.png" alt="Chat IA" width="400"/></td>
      <td><img src="public/_images/04.png" alt="Relatório IA" width="400"/></td>
    </tr>
    <tr>
      <td align="center"><em>Chat IA</em></td>
      <td align="center"><em>Relatório inteligente</em></td>
    </tr>
    <tr>
      <td><img src="public/_images/05.png" alt="Assinatura" width="400"/></td>
      <td><img src="public/_images/06.png" alt="Login" width="400"/></td>
    </tr>
    <tr>
      <td align="center"><em>Planos e assinatura</em></td>
      <td align="center"><em>Tela de login</em></td>
    </tr>
  </table>
</div>

---

## Funcionalidades

| Funcionalidade | Descrição |
|---|---|
| **Dashboard** | Cards de saldo, receitas, despesas, investimentos. Gráfico pizza por tipo, despesas por categoria, últimas transações |
| **Transações** | CRUD completo com 10 categorias, 8 métodos de pagamento. Auto-suggest de tipo/categoria ao digitar o nome |
| **Relatório IA** | Geração automatizada de relatório mensal ou anual com insights e recomendações. Exportação em PDF |
| **Chat IA** | Assistente financeiro que responde perguntas sobre saldo, gastos, receitas, investimentos e dá dicas |
| **Assinatura Premium** | Plano Básico (grátis, 10 transações/mês) e Premium (R$19/mês, ilimitado) via Stripe |
| **Autenticação** | Login seguro com Clerk, suporte a múltiplos provedores |
| **Notificações** | Webhook de login que envia e-mail quando alguém acessa o sistema |

---

## Stack

### Frontend

| Tecnologia | Versão | Função |
|---|---|---|
| Next.js | 16.2 (App Router, Turbopack) | Framework full-stack |
| React | 19.2 | UI |
| TypeScript | 5 | Tipagem |
| Tailwind CSS | 4 | Estilização |
| shadcn/ui | — | Componentes base |
| Base UI | 1.6 | Primitivos acessíveis |
| Recharts | 3.8 | Gráficos |
| TanStack Table | 8.21 | Tabela de dados |
| react-hook-form + Zod | — | Formulários e validação |
| react-markdown | — | Renderização Markdown |
| Lucide React | — | Iconografia |

### Backend & Infra

| Tecnologia | Função |
|---|---|
| Prisma 7 + PostgreSQL | ORM e banco de dados |
| Neon | PostgreSQL serverless |
| Clerk | Autenticação e gerenciamento de usuários |
| Stripe | Checkout, assinaturas e webhooks |
| Vercel | Hospedagem e deploy |
| Nodemailer | Notificações por e-mail |

---

## Arquitetura

```
app/
├── (home)/                  # Dashboard
│   ├── _actions/            # Server Actions (relatório IA)
│   ├── _components/         # Cards, gráficos, botões
│   └── _data/               # Data fetching (getDashboard)
├── _actions/                # Server Actions globais (chat, transações)
├── _components/             # Componentes compartilhados (ui/, navbar)
├── _data/                   # Data access layer
├── _lib/                    # Configurações (prisma, stripe, notify)
├── api/
│   ├── stripe/              # Checkout, subscription, webhook, cancel
│   ├── debug/               # Set/remove premium (dev)
│   └── webhooks/clerk       # Clerk webhook (login notification)
├── chat/                    # Chat IA
├── login/                   # Autenticação
├── subscription/            # Planos e assinatura
└── transactions/            # CRUD de transações

prisma/
└── schema.prisma            # Modelo Transaction

public/
├── logo.png                 # Logotipo
├── login.png                # Imagem de fundo do login
├── _images/                 # Screenshots do projeto
└── *.svg                    # Ícones de métodos de pagamento
```

---

## Primeiros Passos

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env.local

# 3. Iniciar banco (Neon PostgreSQL)
npx prisma db push

# 4. Rodar em desenvolvimento
npm run dev

# 5. Build para produção
npm run build
```

---

## Variáveis de Ambiente

```env
# Banco de Dados (Neon)
DATABASE_URL="postgresql://..."

# Clerk (Autenticação)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

# Stripe (Pagamentos)
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000

# E-mail (Notificações de login)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=seuemail@gmail.com
SMTP_PASS=sua_senha_de_app
NOTIFY_EMAIL=email@que.recebe.as.notificacoes
CLERK_WEBHOOK_SECRET=whsec_...
```

---

## Design System

| Token | Valor (Light) | Valor (Dark) |
|---|---|---|
| `--color-primary` | `oklch(52% 0.25 280)` roxo | igual |
| `--color-secondary` | `oklch(62% 0.22 15)` laranja | igual |
| `--color-background` | `hsl(0 0% 100%)` | `hsl(20 14.3% 4.1%)` |
| `--color-foreground` | `hsl(240 10% 3.9%)` | `hsl(0 0% 95%)` |
| `--font` | Mulish (Google Fonts) | igual |
| `--radius` | 0.5rem | igual |

Componentes: shadcn/ui + Base UI. Tema escuro via classe `.dark` no HTML. Ícones: Lucide React.

---

## Deploy

```bash
npx vercel --prod
```

Configurar as variáveis de ambiente no dashboard da Vercel. O webhook do Clerk precisa apontar para `https://seudominio.com/api/webhooks/clerk`.

---

<div align="center">
  <p>Desenvolvido por <strong>Eduardo Drolhe</strong></p>
  <p>Finance IA — Gestão financeira com inteligência artificial</p>
</div>
