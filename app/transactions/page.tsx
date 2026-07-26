import { prisma } from "../_lib/prisma";
import { transactionColumns } from "./_columns";
import { DataTable } from "../_components/ui/data-table";
import AddTransactionButton from "../_components/add-transaction-button";
import type { Transaction } from "@/src/generated/browser";

export default async function TransactionsPage() {
  const transactions = (await prisma.transaction.findMany()).map((t) => ({
    ...t,
    amount: Number(t.amount),
  })) as unknown as Transaction[];

  return (
    <div className="space-y-6 p-6">
      <div className="flex w-full items-center justify-between">
        <h1 className="text-2xl font-bold">Transações</h1>
        <AddTransactionButton />
      </div>
      <DataTable columns={transactionColumns} data={transactions} />
    </div>
  );
}
