import {
  TransactionCategory,
  TransactionPaymentMethod,
  TransactionType,
} from "@/prisma/generated/enums";
import { z } from "zod";

export const upsertTransactionSchema = z.object({
  name: z.string().trim().min(1),
  amount: z.number().positive(),
  type: z.nativeEnum(TransactionType),
  category: z.nativeEnum(TransactionCategory),
  paymentMethod: z.nativeEnum(TransactionPaymentMethod),
  date: z.date(),
  description: z.string().optional(),
});
