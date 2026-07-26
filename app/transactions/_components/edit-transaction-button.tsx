import { Transaction } from "@/src/generated/browser";
import { Button } from "@/app/_components/ui/button";
import { PencilIcon } from "lucide-react";

interface EditTransactionButtonProps {
  transaction: Transaction;
}

const EditTransactionButton = ({ transaction }: EditTransactionButtonProps) => {
  return (
    <Button variant="outline" size="sm">
      <PencilIcon className="mr-2" size={14} />
      Editar
    </Button>
  );
};

export default EditTransactionButton;
