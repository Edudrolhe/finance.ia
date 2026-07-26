import { Button } from "@/app/_components/ui/button";
import { TrashIcon } from "lucide-react";

interface DeleteTransactionButtonProps {
  transactionId: string;
}

const DeleteTransactionButton = ({ transactionId }: DeleteTransactionButtonProps) => {
  return (
    <Button variant="destructive" size="sm">
      <TrashIcon className="mr-2" size={14} />
      Excluir
    </Button>
  );
};

export default DeleteTransactionButton;
