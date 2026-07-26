"use server";

import { prisma } from "../_lib/prisma";
import { revalidatePath } from "next/cache";

export async function deleteTransaction(id: string) {
  await prisma.transaction.delete({ where: { id } });
  revalidatePath("/transactions");
}
