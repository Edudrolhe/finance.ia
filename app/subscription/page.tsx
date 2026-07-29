import { auth, clerkClient } from "@clerk/nextjs/server";
import Navbar from "../_components/navbar";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader } from "../_components/ui/card";
import { CheckIcon, XIcon } from "lucide-react";
import AcquirePlanButton from "./_components/acquire-plan-button";
import { Badge } from "../_components/ui/badge";
import { getCurrentMonthTransactions } from "../_data/get-current-month-transactions";

const SubscriptionPage = async (props: {
  searchParams: Promise<{ success?: string; canceled?: string }>;
}) => {
  const { userId } = await auth();
  if (!userId) {
    redirect("/login");
  }
  const searchParams = await props.searchParams;
  const clerk = await clerkClient();
  const user = await clerk.users.getUser(userId);
  const currentMonthTransactions = await getCurrentMonthTransactions();
  const hasPremiumPlan = user.publicMetadata.subscriptionPlan == "premium";
  return (
    <>
      <Navbar />
      <div className="space-y-4 p-4 lg:space-y-6 lg:p-6">
        {searchParams.success && (
          <div className="rounded-lg border border-green-500 bg-green-500/10 p-4 text-center text-green-600">
            Assinatura realizada com sucesso! Seu plano já está ativo.
          </div>
        )}
        {searchParams.canceled && (
          <div className="rounded-lg border border-yellow-500 bg-yellow-500/10 p-4 text-center text-yellow-600">
            Pagamento cancelado. Você ainda está no plano gratuito.
          </div>
        )}
        <h1 className="text-2xl font-bold">Assinatura</h1>

        <div className="flex flex-col gap-4 lg:flex-row lg:gap-6">
          <Card className="w-full lg:w-112.5">
            <CardHeader className="border-b border-solid py-8">
              <h2 className="text-center text-2xl font-semibold">Plano Básico</h2>
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl">R$</span>
                <span className="text-6xl font-semibold">0</span>
                <div className="text-muted-foreground text-2xl">/mês</div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 py-8">
              <div className="flex items-center gap-2">
                <CheckIcon className="text-primary" />
                <p>Apenas 10 transações por mês ({currentMonthTransactions}/10)</p>
              </div>
              <div className="flex items-center gap-2">
                <XIcon />
                <p>Relatórios de IA</p>
              </div>
            </CardContent>
          </Card>

          <Card className="w-full lg:w-112.5">
            <CardHeader className="relative border-b border-solid py-8">
              {hasPremiumPlan && (
                <Badge className="bg-primary/10 text-primary absolute top-12 left-4">Ativo</Badge>
              )}
              <h2 className="text-center text-2xl font-semibold">Plano Premium</h2>
              <div className="flex items-center justify-center gap-3">
                <span className="text-4xl">R$</span>
                <span className="text-6xl font-semibold">19</span>
                <div className="text-muted-foreground text-2xl">/mês</div>
              </div>
            </CardHeader>
            <CardContent className="space-y-6 py-8">
              <div className="flex items-center gap-2">
                <CheckIcon className="text-primary" />
                <p>Transações ilimitadas</p>
              </div>
              <div className="flex items-center gap-2">
                <CheckIcon className="text-primary" />
                <p>Relatórios de IA</p>
              </div>
              <AcquirePlanButton hasPremiumPlan={hasPremiumPlan} />
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default SubscriptionPage;
