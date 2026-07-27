import { prisma } from "../_lib/prisma";
import { transactionColumns } from "./_columns";
import { DataTable } from "../_components/ui/data-table";
import AddTransactionButton from "../_components/add-transaction-button";
import type { Transaction } from "@/prisma/generated/browser";
import Navbar from "../_components/navbar";

export default async function TransactionsPage() {
  const transactions = (await prisma.transaction.findMany()).map((t) => ({
    ...t,
    amount: Number(t.amount),
  })) as unknown as Transaction[];

  return (
    <>
      <Navbar />
      <div className="mx-auto w-full max-w-7xl space-y-4 p-4 lg:space-y-6 lg:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold">Transações</h1>
          <AddTransactionButton />
        </div>
        <div className="max-h-[calc(100vh-180px)] overflow-auto">
          <DataTable columns={transactionColumns} data={transactions} />
        </div>
      </div>
    </>
  );
}
