import { db } from "@/app/_lib/prisma";
import { auth } from "@clerk/nextjs/server";

export const getCurrentMonthTransactions = async () => {
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }
  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const startOfNextMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
  return db.transaction.count({
    where: {
      userId,
      date: {
        gte: startOfMonth,
        lt: startOfNextMonth,
      },
    },
  });
};
