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

function generateReport(
  month: string,
  transactions: {
    amount: number;
    type: string;
    category: string;
    date: Date;
  }[],
): string {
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
  const monthName = monthNames[Number(month) - 1];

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

  let report = `### Relatório Financeiro - ${monthName}\n\n`;

  report += `#### Resumo Geral\n\n`;
  report += `- **Receitas:** ${formatBRL(totalIncome)}\n`;
  report += `- **Despesas:** ${formatBRL(totalExpense)}\n`;
  report += `- **Investimentos:** ${formatBRL(totalInvestment)}\n`;
  report += `- **Saldo do mês:** ${formatBRL(balance)}\n`;

  const savingsRate =
    totalIncome > 0 ? (((totalIncome - totalExpense) / totalIncome) * 100).toFixed(1) : "0.0";
  report += `- **Taxa de poupança:** ${savingsRate}%\n\n`;

  if (totalExpense > 0) {
    report += `#### Despesas por Categoria\n\n`;
    for (const [cat, value] of sortedExpenseCategories) {
      const pct = ((value / totalExpense) * 100).toFixed(1);
      report += `- **${cat}:** ${formatBRL(value)} (${pct}%)\n`;
    }
    report += "\n";
  }

  if (totalInvestment > 0) {
    report += `#### Investimentos\n\n`;
    for (const [cat, value] of Object.entries(investmentByType)) {
      report += `- **${cat}:** ${formatBRL(value)}\n`;
    }
    report += "\n";
  }

  report += `#### Insights e Recomendações\n\n`;

  if (balance < 0) {
    report += `⚠️ **Atenção:** Suas despesas e investimentos superaram suas receitas em ${formatBRL(Math.abs(balance))}. `;
    report += `Tente reduzir gastos não essenciais ou buscar fontes adicionais de renda.\n\n`;
  } else if (balance === 0) {
    report += `📊 **Equilíbrio:** Suas receitas e despesas estão equilibradas. `;
    report += `Busque aumentar sua margem de poupança para construir uma reserva de emergência.\n\n`;
  } else {
    report += `✅ **Positivo:** Você encerrou o mês com saldo positivo de ${formatBRL(balance)}. `;
    report += `Considere destinar esse valor para investimentos ou reserva de emergência.\n\n`;
  }

  if (biggestCategory) {
    const pct = ((biggestCategory[1] / totalExpense) * 100).toFixed(1);
    report += `📌 **Maior despesa:** ${biggestCategory[0]} representa ${pct}% dos seus gastos (${formatBRL(biggestCategory[1])}). `;
    report += `Avalie se esse valor está alinhado com seu orçamento planejado.\n\n`;
  }

  if (Number(savingsRate) < 10) {
    report += `💡 **Dica:** Sua taxa de poupança está abaixo de 10%. O recomendado é poupar pelo menos 20% da sua renda. `;
    report += `Tente reduzir pequenos gastos do dia a dia para aumentar essa margem.\n\n`;
  } else if (Number(savingsRate) >= 20) {
    report += `🌟 **Dica:** Sua taxa de poupança está excelente! Continue assim e considere diversificar seus investimentos.\n\n`;
  }

  if (totalInvestment === 0 && balance > 0) {
    report += `📈 **Oportunidade:** Você tem saldo positivo mas não investiu este mês. `;
    report += `Considere aportar em renda fixa ou ações para fazer o dinheiro trabalhar pra você.\n\n`;
  }

  if (totalInvestment > 0 && totalIncome > 0) {
    const investPct = ((totalInvestment / totalIncome) * 100).toFixed(1);
    report += `📊 **Investimentos:** Você destinou ${investPct}% da sua renda para investimentos. `;
    if (Number(investPct) >= 15) {
      report += `Ótimo percentual para construção de patrimônio!`;
    } else {
      report += `Tente aumentar gradualmente para pelo menos 15% da sua renda.`;
    }
    report += "\n\n";
  }

  report += `---\n*Relatório gerado automaticamente com base nas suas transações de ${monthName}.*`;

  return report;
}

export const generateAiReport = async ({ month }: GenerateAiReportSchema) => {
  generateAiReportSchema.parse({ month });
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const clerk = await clerkClient();
  const user = await clerk.users.getUser(userId);
  const hasPremiumPlan = user.publicMetadata.subscriptionPlan === "premium";
  if (!hasPremiumPlan) throw new Error("Plano premium necessário");

  const year = new Date().getFullYear();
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

  return generateReport(
    month,
    transactions.map((t) => ({
      amount: Number(t.amount),
      type: t.type,
      category: t.category,
      date: t.date,
    })),
  );
};
