import { prisma } from "@/app/_lib/prisma";
import { TotalExpensePerCategory, TransactionPercentagePerType } from "./types";

export interface GetDashboardData {
  balance: number;
  depositsTotal: number;
  investmentsTotal: number;
  expensesTotal: number;
  typesPercentage: TransactionPercentagePerType;
  totalExpensePerCategory: TotalExpensePerCategory[];
  lastTransactions: {
    id: string;
    name: string;
    type: string;
    amount: number;
    category: string;
    paymentMethod: string;
    date: Date;
    description: string | null;
  }[];
}

export async function getDashboard(month: string): Promise<GetDashboardData> {
  const where = {
    date: {
      gte: new Date(`2026-${month}-01`),
      lt: new Date(`2026-${month}-31`),
    },
  };

  const depositsTotal =
    (
      await prisma.transaction.aggregate({
        where: { ...where, type: "DEPOSIT" },
        _sum: { amount: true },
      })
    )._sum.amount ?? 0;

  const investmentsTotal =
    (
      await prisma.transaction.aggregate({
        where: { ...where, type: "INVESTMENT" },
        _sum: { amount: true },
      })
    )._sum.amount ?? 0;

  const expensesTotal =
    (
      await prisma.transaction.aggregate({
        where: { ...where, type: "EXPENSE" },
        _sum: { amount: true },
      })
    )._sum.amount ?? 0;

  const balance = Number(depositsTotal) - Number(expensesTotal);

  const transactionsTotal =
    Number(depositsTotal) + Number(expensesTotal) + Number(investmentsTotal);

  const typesPercentage: TransactionPercentagePerType = {
    DEPOSIT:
      transactionsTotal > 0 ? Math.round((Number(depositsTotal) / transactionsTotal) * 100) : 0,
    EXPENSE:
      transactionsTotal > 0 ? Math.round((Number(expensesTotal) / transactionsTotal) * 100) : 0,
    INVESTMENT:
      transactionsTotal > 0 ? Math.round((Number(investmentsTotal) / transactionsTotal) * 100) : 0,
  };

  const expenses = await prisma.transaction.findMany({
    where: { ...where, type: "EXPENSE" },
  });

  const totalExpense = expenses.reduce((acc, exp) => acc + Number(exp.amount), 0);

  const expensesByCategory = expenses.reduce<Record<string, number>>((acc, exp) => {
    acc[exp.category] = (acc[exp.category] || 0) + Number(exp.amount);
    return acc;
  }, {});

  const totalExpensePerCategory: TotalExpensePerCategory[] = Object.entries(expensesByCategory).map(
    ([category, totalAmount]) => ({
      category,
      totalAmount,
      percentageOfTotal: totalExpense > 0 ? Math.round((totalAmount / totalExpense) * 100) : 0,
    }),
  );

  const lastTransactions = (
    await prisma.transaction.findMany({
      where,
      orderBy: { date: "desc" },
      take: 15,
    })
  ).map((t) => ({
    ...t,
    amount: Number(t.amount),
  }));

  return {
    balance: Number(balance),
    depositsTotal: Number(depositsTotal),
    investmentsTotal: Number(investmentsTotal),
    expensesTotal: Number(expensesTotal),
    typesPercentage,
    totalExpensePerCategory,
    lastTransactions,
  };
}
