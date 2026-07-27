import { prisma } from "../_lib/prisma";

export async function getCurrentMonthTransactions() {
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);

  return prisma.transaction.count({
    where: {
      date: {
        gte: startOfMonth,
      },
    },
  });
}
