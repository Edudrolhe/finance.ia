import AddTransactionButton from "@/app/_components/add-transaction-button";
import { Card, CardContent, CardHeader } from "@/app/_components/ui/card";
import { ReactNode } from "react";

interface SummaryCardProps {
  icon: ReactNode;
  title: string;
  amount: number;
  size?: "small" | "large";
  userCanAddTransaction?: boolean;
}

const SummaryCard = ({
  icon,
  title,
  amount,
  size = "small",
  userCanAddTransaction,
}: SummaryCardProps) => {
  return (
    <Card>
      <CardHeader className="flex-row items-center gap-3 pb-0">
        <div className="rounded-lg bg-white/5 p-2.5">{icon}</div>
        <p className={`${size === "small" ? "text-muted-foreground" : "text-white opacity-70"}`}>
          {title}
        </p>
        {size === "large" && (
          <div className="ml-auto">
            <AddTransactionButton userCanAddTransaction={userCanAddTransaction} />
          </div>
        )}
      </CardHeader>
      <CardContent className="pt-4">
        <p className={`font-bold ${size === "small" ? "text-xl" : "text-4xl"}`}>
          {Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: "BRL",
          }).format(amount)}
        </p>
      </CardContent>
    </Card>
  );
};

export default SummaryCard;
