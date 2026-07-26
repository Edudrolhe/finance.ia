"use server";

import { prisma } from "../_lib/prisma";
import { revalidatePath } from "next/cache";
import type {
  TransactionType,
  TransactionCategory,
  TransactionPaymentMethod,
} from "@/src/generated/browser";

interface UpsertTransactionInput {
  id?: string;
  name: string;
  amount: number;
  type: string;
  category: string;
  paymentMethod: string;
  date: Date;
}

export async function upsertTransaction(input: UpsertTransactionInput) {
  const data = {
    name: input.name,
    amount: input.amount,
    type: input.type as TransactionType,
    category: input.category as TransactionCategory,
    paymentMethod: input.paymentMethod as TransactionPaymentMethod,
    date: input.date,
    userId: "user_teste_clerk",
    updated: new Date(),
  };

  if (input.id) {
    await prisma.transaction.update({
      where: { id: input.id },
      data,
    });
  } else {
    await prisma.transaction.create({ data });
  }

  revalidatePath("/transactions");
}
