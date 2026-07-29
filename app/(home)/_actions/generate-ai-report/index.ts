"use server";

import { db } from "@/app/_lib/prisma";
import { auth, clerkClient } from "@clerk/nextjs/server";
import { GenerateAiReportSchema, generateAiReportSchema } from "./schema";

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

const monthNames = [
  "Janeiro",
  "Fevereiro",
  "Março",
  "Abril",
  "Maio",
  "Junho",
  "Julho",
  "Agosto",
  "Setembro",
  "Outubro",
  "Novembro",
  "Dezembro",
];

function buildReportSection(
  title: string,
  transactions: { amount: number; type: string; category: string }[],
): string {
  const incomes = transactions.filter((t) => t.type === "DEPOSIT");
  const expenses = transactions.filter((t) => t.type === "EXPENSE");
  const investments = transactions.filter((t) => t.type === "INVESTMENT");

  const totalIncome = incomes.reduce((s, t) => s + Number(t.amount), 0);
  const totalExpense = expenses.reduce((s, t) => s + Number(t.amount), 0);
  const totalInvestment = investments.reduce((s, t) => s + Number(t.amount), 0);
  const balance = totalIncome - totalExpense - totalInvestment;

  const expenseByCategory: Record<string, number> = {};
  for (const t of expenses) {
    const cat = categoryNames[t.category as CategoryKey] || t.category;
    expenseByCategory[cat] = (expenseByCategory[cat] || 0) + Number(t.amount);
  }
  const sortedExpenseCategories = Object.entries(expenseByCategory).sort((a, b) => b[1] - a[1]);
  const biggestCategory = sortedExpenseCategories[0];

  const investmentByType: Record<string, number> = {};
  for (const t of investments) {
    const cat = categoryNames[t.category as CategoryKey] || t.category;
    investmentByType[cat] = (investmentByType[cat] || 0) + Number(t.amount);
  }

  const savingsRate =
    totalIncome > 0 ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) : "0.0";

  let report = `### ${title}\n\n`;
  report += `- **Receitas:** ${formatBRL(totalIncome)}\n`;
  report += `- **Despesas:** ${formatBRL(totalExpense)}\n`;
  report += `- **Investimentos:** ${formatBRL(totalInvestment)}\n`;
  report += `- **Saldo:** ${formatBRL(balance)}\n`;
  report += `- **Taxa de poupança:** ${savingsRate}%\n\n`;

  if (totalExpense > 0) {
    report += `**Despesas por Categoria**\n\n`;
    for (const [cat, value] of sortedExpenseCategories) {
      const pct = ((value / totalExpense) * 100).toFixed(1);
      report += `- ${cat}: ${formatBRL(value)} (${pct}%)\n`;
    }
    report += "\n";
  }

  if (totalInvestment > 0) {
    report += `**Investimentos**\n\n`;
    for (const [cat, value] of Object.entries(investmentByType)) {
      report += `- ${cat}: ${formatBRL(value)}\n`;
    }
    report += "\n";
  }

  if (balance < 0) {
    report += `⚠️ Despesas superaram receitas em ${formatBRL(Math.abs(balance))}.\n\n`;
  } else if (balance > 0) {
    report += `✅ Saldo positivo de ${formatBRL(balance)}.\n\n`;
  }

  if (biggestCategory) {
    const pct = ((biggestCategory[1] / totalExpense) * 100).toFixed(1);
    report += `📌 Maior despesa: ${biggestCategory[0]} (${pct}%)\n\n`;
  }

  report += `---\n\n`;
  return report;
}

function generateMonthlyReport(
  month: string,
  transactions: { amount: number; type: string; category: string; date: Date }[],
): string {
  return (
    buildReportSection(`Relatório Financeiro - ${monthNames[Number(month) - 1]}`, transactions) +
    `*Relatório gerado automaticamente com base nas suas transações de ${monthNames[Number(month) - 1]}.*`
  );
}

function generateYearlyReport(
  year: number,
  transactionsByMonth: Record<
    string,
    { amount: number; type: string; category: string; date: Date }[]
  >,
  allTransactions: { amount: number; type: string; category: string; date: Date }[],
): string {
  let report = `# Relatório Anual ${year}\n\n`;

  report += `## Resumo do Ano\n\n`;
  report += buildReportSection("Consolidado Anual", allTransactions);

  for (let i = 0; i < 12; i++) {
    const monthStr = String(i + 1).padStart(2, "0");
    const tx = transactionsByMonth[monthStr] || [];
    if (tx.length > 0) {
      report += buildReportSection(monthNames[i], tx);
    }
  }

  report += `*Relatório anual gerado automaticamente com base nas suas transações de ${year}.*`;
  return report;
}

export const generateAiReport = async ({ month, year: reportYear }: GenerateAiReportSchema) => {
  generateAiReportSchema.parse({ month, year: reportYear });
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const clerk = await clerkClient();
  const user = await clerk.users.getUser(userId);
  const hasPremiumPlan = user.publicMetadata.subscriptionPlan === "premium";
  if (!hasPremiumPlan) throw new Error("Plano premium necessário");

  const year = reportYear ?? new Date().getFullYear();

  if (month === "all") {
    const transactionsByMonth: Record<
      string,
      { amount: number; type: string; category: string; date: Date }[]
    > = {};
    let allTransactions: { amount: number; type: string; category: string; date: Date }[] = [];

    for (let i = 1; i <= 12; i++) {
      const monthStr = String(i).padStart(2, "0");
      const tx = await db.transaction.findMany({
        where: {
          userId,
          date: {
            gte: new Date(year, i - 1, 1),
            lt: new Date(year, i, 1),
          },
        },
      });
      const mapped = tx.map((t) => ({
        amount: Number(t.amount),
        type: t.type,
        category: t.category,
        date: t.date,
      }));
      if (mapped.length > 0) {
        transactionsByMonth[monthStr] = mapped;
        allTransactions = [...allTransactions, ...mapped];
      }
    }

    return generateYearlyReport(year, transactionsByMonth, allTransactions);
  }

  const monthNum = parseInt(month, 10);
  const transactions = await db.transaction.findMany({
    where: {
      userId,
      date: {
        gte: new Date(year, monthNum - 1, 1),
        lt: new Date(year, monthNum, 1),
      },
    },
  });

  return generateMonthlyReport(
    month,
    transactions.map((t) => ({
      amount: Number(t.amount),
      type: t.type,
      category: t.category,
      date: t.date,
    })),
  );
};
