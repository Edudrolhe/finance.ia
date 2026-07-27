"use server";

import { prisma } from "@/app/_lib/prisma";
import { auth } from "@clerk/nextjs/server";
import {
  TransactionCategory,
  TransactionPaymentMethod,
  TransactionType,
} from "@/prisma/generated/enums";
import { upsertTransactionSchema } from "./schema";
import { revalidatePath } from "next/cache";

interface UpsertTransactionParams {
  id?: string;
  name: string;
  amount: number;
  type: string;
  category: string;
  paymentMethod: string;
  date: Date;
  description?: string;
}

export const upsertTransaction = async (params: UpsertTransactionParams) => {
  upsertTransactionSchema.parse(params);
  const { userId } = await auth();
  if (!userId) {
    throw new Error("Unauthorized");
  }
  await prisma.transaction.upsert({
    where: { id: params.id ?? "" },
    update: {
      name: params.name,
      amount: params.amount,
      type: params.type as TransactionType,
      category: params.category as TransactionCategory,
      paymentMethod: params.paymentMethod as TransactionPaymentMethod,
      date: params.date,
      description: params.description ?? null,
      userId,
    },
    create: {
      name: params.name,
      amount: params.amount,
      type: params.type as TransactionType,
      category: params.category as TransactionCategory,
      paymentMethod: params.paymentMethod as TransactionPaymentMethod,
      date: params.date,
      description: params.description ?? null,
      userId,
    },
  });
  revalidatePath("/transactions");
};
