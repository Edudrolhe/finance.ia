import { Button } from "@/app/_components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/app/_components/ui/card";
import { ScrollArea } from "@/app/_components/ui/scroll-area";
import PaymentMethodIcon from "@/app/_components/payment-method-icon";
import { formatCurrency } from "@/app/_utils/currency";
import { Transaction, TransactionType } from "@/prisma/generated/browser";
import Link from "next/link";

interface LastTransactionsProps {
  lastTransactions: Transaction[];
}

const LastTransactions = ({ lastTransactions }: LastTransactionsProps) => {
  const getAmountColor = (transaction: Transaction) => {
    if (transaction.type === TransactionType.EXPENSE) {
      return "text-destructive";
    }
    if (transaction.type === TransactionType.DEPOSIT) {
      return "text-accent";
    }
    return "text-white";
  };
  const getIconBg = (transaction: Transaction) => {
    if (transaction.type === TransactionType.EXPENSE) {
      return "bg-destructive/10 text-white";
    }
    if (transaction.type === TransactionType.DEPOSIT) {
      return "bg-accent/10 text-white";
    }
    return "bg-invested/10 text-white";
  };
  const getAmountPrefix = (transaction: Transaction) => {
    if (transaction.type === TransactionType.DEPOSIT) {
      return "+";
    }
    return "-";
  };
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between gap-4">
        <CardTitle className="font-bold">Últimas Transações</CardTitle>
        <Button
          variant="outline"
          className="rounded-full font-bold"
          nativeButton={false}
          render={<Link href="/transactions" />}
        >
          Ver mais
        </Button>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ScrollArea className="h-full pr-(--card-spacing)">
          <div className="space-y-6">
            {lastTransactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`rounded-lg p-3 ${getIconBg(transaction)}`}>
                    <PaymentMethodIcon paymentMethod={transaction.paymentMethod} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{transaction.name}</p>
                    <p className="text-muted-foreground text-sm">
                      {new Date(transaction.date).toLocaleDateString("pt-BR", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
                <p className={`text-sm font-bold ${getAmountColor(transaction)}`}>
                  {getAmountPrefix(transaction)}
                  {formatCurrency(Number(transaction.amount))}
                </p>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};

export default LastTransactions;
