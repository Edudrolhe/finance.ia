import { auth, clerkClient } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Navbar from "../_components/navbar";
import SummaryCards from "./_components/summary-cards";
import TransactionsPieChart from "./_components/transactions-pie-chart";
import ExpensesPerCategory from "./_components/expenses-per-category";
import LastTransactions from "./_components/last-transactions";
import AiReportButton from "./_components/ai-report-button";
import TimeSelect from "./_components/time-select";
import AutoRefresh from "./_components/auto-refresh";
import { getDashboard } from "../_data/get-dashboard";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ month?: string }>;
}) {
  const { userId } = await auth();
  if (!userId) {
    redirect("/login");
  }

  const { month } = await searchParams;
  const currentMonth = new Date().getMonth() + 1;
  const monthParam = String(currentMonth).padStart(2, "0");

  if (!month) {
    redirect(`/?month=${monthParam}`);
  }

  const [dashboard, clerk] = await Promise.all([getDashboard(monthParam), clerkClient()]);

  const user = await clerk.users.getUser(userId);
  const hasPremiumPlan = user.publicMetadata.subscriptionPlan === "premium";

  return (
    <>
      <Navbar />
      <AutoRefresh />
      <div className="mx-auto flex w-full max-w-7xl flex-col space-y-4 p-4 lg:space-y-6 lg:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="flex items-center gap-3">
            <AiReportButton hasPremiumPlan={hasPremiumPlan} month={monthParam} />
            <TimeSelect />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[2fr_1fr] lg:gap-6">
          <div className="flex flex-col gap-4 lg:gap-6">
            <SummaryCards
              month={monthParam}
              balance={dashboard.balance}
              depositsTotal={dashboard.depositsTotal}
              investmentsTotal={dashboard.investmentsTotal}
              expensesTotal={dashboard.expensesTotal}
            />
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-6">
              <TransactionsPieChart
                typesPercentage={dashboard.typesPercentage}
                depositsTotal={dashboard.depositsTotal}
                investmentsTotal={dashboard.investmentsTotal}
                expensesTotal={dashboard.expensesTotal}
              />
              <ExpensesPerCategory expensesPerCategory={dashboard.totalExpensePerCategory} />
            </div>
          </div>
          <LastTransactions lastTransactions={dashboard.lastTransactions} />
        </div>
      </div>
    </>
  );
}
