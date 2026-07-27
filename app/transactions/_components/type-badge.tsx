import { Badge } from "@/app/_components/ui/badge";
import { TransactionType } from "@/prisma/generated/enums";
import type { Transaction } from "@/prisma/generated/browser";
import { CircleIcon } from "lucide-react";

interface TransactionTypeBadgeProps {
  transaction: Transaction;
}

const TransactionTypeBadge = ({ transaction }: TransactionTypeBadgeProps) => {
  if (transaction.type === TransactionType.DEPOSIT) {
    return (
      <Badge className="border-accent bg-accent/10 text-accent hover:bg-accent/20 font-bold">
        <CircleIcon className="fill-accent mr-2" size={10} />
        Depósito
      </Badge>
    );
  }
  if (transaction.type === TransactionType.EXPENSE) {
    return (
      <Badge className="border-destructive bg-destructive/10 text-destructive hover:bg-destructive/20 font-bold">
        <CircleIcon className="fill-destructive mr-2" size={10} />
        Despesa
      </Badge>
    );
  }
  return (
    <Badge className="border-invested bg-invested/10 hover:bg-invested/20 font-bold text-white">
      <CircleIcon className="fill-invested mr-2" size={10} />
      Investimento
    </Badge>
  );
};

export default TransactionTypeBadge;
