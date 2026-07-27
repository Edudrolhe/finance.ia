"use client";

import { useState } from "react";
import { Button } from "@/app/_components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/app/_components/ui/dialog";
import { TrashIcon } from "lucide-react";
import { deleteTransaction } from "@/app/_actions/delete-transaction";

interface DeleteTransactionButtonProps {
  transactionId: string;
}

const DeleteTransactionButton = ({ transactionId }: DeleteTransactionButtonProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  const handleDelete = async () => {
    await deleteTransaction(transactionId);
    setDialogIsOpen(false);
  };

  return (
    <>
      <Button variant="outline" size="sm" onClick={() => setDialogIsOpen(true)}>
        <TrashIcon size={14} />
        <span className="hidden sm:ml-2 sm:inline">Excluir</span>
      </Button>
      <Dialog open={dialogIsOpen} onOpenChange={setDialogIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Excluir transação</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja excluir esta transação? Esta ação não pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setDialogIsOpen(false)}>
              Cancelar
            </Button>
            <Button type="button" variant="destructive" onClick={handleDelete}>
              Excluir
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DeleteTransactionButton;
