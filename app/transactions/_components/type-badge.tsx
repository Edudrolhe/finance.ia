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
      <Badge className="border-zinc-700 bg-transparent font-bold text-white hover:bg-zinc-900/50">
        <CircleIcon className="mr-2 fill-zinc-400" size={10} />
        Depósito
      </Badge>
    );
  }
  if (transaction.type === TransactionType.EXPENSE) {
    return (
      <Badge className="border-red-800 bg-red-950/40 font-bold text-white hover:bg-red-900/60">
        <CircleIcon className="mr-2 fill-red-400" size={10} />
        Despesa
      </Badge>
    );
  }
  return (
    <Badge className="border-purple-800 bg-purple-950/40 font-bold text-white hover:bg-purple-900/60">
      <CircleIcon className="mr-2 fill-purple-400" size={10} />
      Investimento
    </Badge>
  );
};

export default TransactionTypeBadge;
