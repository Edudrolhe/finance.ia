"use server";

import { db } from "@/app/_lib/prisma";
import { auth, clerkClient } from "@clerk/nextjs/server";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

type CategoryKey =
  | "HOUSING"
  | "TRANSPORTATION"
  | "FOOD"
  | "ENTERTAINMENT"
  | "HEALTH"
  | "EDUCATION"
  | "OTHER"
  | "SALARY"
  | "FREELANCE"
  | "BANK_DEPOSIT"
  | "FIXED_INCOME"
  | "VARIABLE_INCOME"
  | "STOCKS"
  | "CRYPTO"
  | "REAL_STATE";

const categoryNames: Record<CategoryKey, string> = {
  HOUSING: "Moradia",
  TRANSPORTATION: "Transporte",
  FOOD: "Alimentação",
  ENTERTAINMENT: "Entretenimento",
  HEALTH: "Saúde",
  EDUCATION: "Educação",
  OTHER: "Outras",
  SALARY: "Salário",
  FREELANCE: "Freelance",
  BANK_DEPOSIT: "Depósito Bancário",
  FIXED_INCOME: "Renda Fixa",
  VARIABLE_INCOME: "Renda Variável",
  STOCKS: "Ações",
  CRYPTO: "Criptomoedas",
  REAL_STATE: "Imóveis",
};

function formatBRL(value: number): string {
  return value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function getFinancialSummary(transactions: { amount: number; type: string; category: string }[]) {
  const incomes = transactions.filter((t) => t.type === "DEPOSIT");
  const expenses = transactions.filter((t) => t.type === "EXPENSE");
  const investments = transactions.filter((t) => t.type === "INVESTMENT");

  const totalIncome = incomes.reduce((s, t) => s + Number(t.amount), 0);
  const totalExpense = expenses.reduce((s, t) => s + Number(t.amount), 0);
  const totalInvestment = investments.reduce((s, t) => s + Number(t.amount), 0);

  const expenseByCategory: Record<string, number> = {};
  for (const t of expenses) {
    const cat = categoryNames[t.category as CategoryKey] || t.category;
    expenseByCategory[cat] = (expenseByCategory[cat] || 0) + Number(t.amount);
  }

  const sortedExpenses = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1]);

  return {
    totalIncome,
    totalExpense,
    totalInvestment,
    sortedExpenses,
    expenseCount: expenses.length,
    incomeCount: incomes.length,
    investmentCount: investments.length,
  };
}

function getResponse(
  messages: ChatMessage[],
  summary: ReturnType<typeof getFinancialSummary>,
): string {
  const lastMessage = messages[messages.length - 1].content.toLowerCase();

  if (/saldo|quanto.*tenho|balanço|balance/.test(lastMessage)) {
    const balance = summary.totalIncome - summary.totalExpense - summary.totalInvestment;
    const parts = [`💰 **Saldo Financeiro**\n\n`];
    parts.push(`- Receitas: ${formatBRL(summary.totalIncome)}`);
    parts.push(`- Despesas: ${formatBRL(summary.totalExpense)}`);
    parts.push(`- Investimentos: ${formatBRL(summary.totalInvestment)}`);
    parts.push(`\n**Saldo líquido: ${formatBRL(balance)}**`);
    return parts.join("\n");
  }

  if (/gasto.*?total|total.*?gasto|quanto.*?gastei|despesas/.test(lastMessage)) {
    return `📉 **Total de despesas:** ${formatBRL(summary.totalExpense)} em ${summary.expenseCount} transações.`;
  }

  if (/receita|ganhei|renda|entrada|recebimento/.test(lastMessage)) {
    return `📈 **Total de receitas:** ${formatBRL(summary.totalIncome)} em ${summary.incomeCount} transações.`;
  }

  if (/investimento|investi|aplicação|renda fixa|ações|cripto/.test(lastMessage)) {
    return `📊 **Total investido:** ${formatBRL(summary.totalInvestment)} em ${summary.investmentCount} transações.`;
  }

  if (
    /gasto.*categoria|categoria.*gasto|maior.*despesa|onde.*gasto|como.*gasto/.test(lastMessage)
  ) {
    if (summary.sortedExpenses.length === 0) return "Nenhuma despesa encontrada.";
    const parts = ["📋 **Despesas por Categoria**\n"];
    for (const [cat, val] of summary.sortedExpenses) {
      const pct = ((val / summary.totalExpense) * 100).toFixed(1);
      parts.push(`- ${cat}: ${formatBRL(val)} (${pct}%)`);
    }
    return parts.join("\n");
  }

  if (
    /dica|sugestão|melhorar|economizar|poupar|otimizar|diminuir.*gasto|reduzir.*gasto|reduzir.*despesa|cortar.*gasto/.test(
      lastMessage,
    )
  ) {
    const tips: string[] = ["💡 **Dicas Financeiras**\n"];
    if (summary.totalExpense > summary.totalIncome) {
      tips.push("⚠️ Suas despesas superam suas receitas. Reveja gastos não essenciais.");
    }
    if (summary.sortedExpenses[0]) {
      const topCat = summary.sortedExpenses[0];
      const pct = ((topCat[1] / summary.totalExpense) * 100).toFixed(1);
      tips.push(`📌 Sua maior despesa é ${topCat[0]} (${pct}%). Avalie se pode reduzir.`);
    }
    tips.push(
      "📊 Tente seguir a regra 50/30/20: 50% necessidades, 30% lazer, 20% poupança/investimentos.",
    );
    return tips.join("\n");
  }

  return "Pergunte sobre saldo, receitas, despesas, investimentos, categorias ou peça dicas financeiras.";
}

export async function sendChatMessage(messages: ChatMessage[]) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const clerk = await clerkClient();
  const user = await clerk.users.getUser(userId);
  const hasPremiumPlan = user.publicMetadata.subscriptionPlan === "premium";
  if (!hasPremiumPlan) throw new Error("Plano premium necessário");

  const transactions = await db.transaction.findMany({
    where: { userId },
    orderBy: { date: "desc" },
    take: 100,
  });

  const summary = getFinancialSummary(
    transactions.map((t) => ({
      amount: Number(t.amount),
      type: t.type,
      category: t.category,
    })),
  );
  return getResponse(messages, summary);
}
