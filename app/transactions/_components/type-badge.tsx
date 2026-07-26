import { Badge } from "@/app/_components/ui/badge";
import { Transaction, TransactionType } from "@/src/generated/browser";
import { CircleIcon } from "lucide-react";

interface TransactionTypeBadgeProps {
  transaction: Transaction;
}

const TransactionTypeBadge = ({ transaction }: TransactionTypeBadgeProps) => {
  if (transaction.type === TransactionType.DEPOSIT) {
    return (
      <Badge className="font-bold" variant="default">
        <CircleIcon className="mr-2" size={10} fill="currentColor" />
        Depósito
      </Badge>
    );
  }
  if (transaction.type === TransactionType.EXPENSE) {
    return (
      <Badge className="font-bold" variant="destructive">
        <CircleIcon className="mr-2" size={10} fill="currentColor" />
        Despesa
      </Badge>
    );
  }
  return (
    <Badge className="font-bold" variant="secondary">
      <CircleIcon className="mr-2" size={10} fill="currentColor" />
      Investimento
    </Badge>
  );
};

export default TransactionTypeBadge;
