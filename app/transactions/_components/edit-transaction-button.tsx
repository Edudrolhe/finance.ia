"use client";

import { useState } from "react";
import type { Transaction } from "@/prisma/generated/browser";
import { Button } from "@/app/_components/ui/button";
import UpsertTransactionDialog from "@/app/_components/upsert-transaction-dialog";
import { PencilIcon } from "lucide-react";

interface EditTransactionButtonProps {
  transaction: Transaction;
}

const EditTransactionButton = ({ transaction }: EditTransactionButtonProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setDialogIsOpen(true)}>
        <PencilIcon size={14} />
        <span className="hidden sm:ml-2 sm:inline">Editar</span>
      </Button>
      <UpsertTransactionDialog
        isOpen={dialogIsOpen}
        setIsOpen={setDialogIsOpen}
        transactionId={transaction.id}
        defaultValues={{
          name: transaction.name,
          amount: Number(transaction.amount),
          type: transaction.type,
          category: transaction.category,
          paymentMethod: transaction.paymentMethod,
          date: new Date(transaction.date),
          description: transaction.description ?? "",
        }}
      />
    </>
  );
};

export default EditTransactionButton;
