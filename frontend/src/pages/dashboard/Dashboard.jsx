
import Navbar from '../../components/layout/Navbar';
import Sidebar from '../../components/layout/Sidebar';
import SummaryCard from '../../components/shared/SummaryCard';
import { useMonthlySummary } from '../../hooks/useMonthlySummary';

import {
  Wallet,
  TrendingUp,
  TrendingDown,
} from 'lucide-react';

function Dashboard() {
  const now = new Date();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const { data, isLoading, isError, error } =
    useMonthlySummary(month, year);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-8">
          <div className="mb-8">
            <h2 className="text-3xl font-bold">Dashboard</h2>
            <p className="mt-2 text-muted-foreground">
              Here's an overview of your finances.
            </p>
          </div>

          {isLoading && <p>Loading financial summary...</p>}

          {isError && (
            <p className="text-red-600">
              {error.response?.data?.message || error.message}
            </p>
          )}

          {data && (
            <>
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                <SummaryCard
                  title="Total Balance"
                  amount={`${data.balance.toLocaleString()} `}
                  icon={Wallet}
                />

                <SummaryCard
                  title="Total Income"
                  amount={`${data.totalIncome.toLocaleString()} `}
                  icon={TrendingUp}
                />

                <SummaryCard
                  title="Total Expenses"
                  amount={`${data.totalExpenses.toLocaleString()} `}
                  icon={TrendingDown}
                />
              </div>

              <div className="mt-8 rounded-xl border bg-white p-8">
                <h3 className="text-lg font-semibold">
                  Financial Overview
                </h3>

                <p className="mt-2 text-sm text-muted-foreground">
                  {data.month}/{data.year}
                </p>

                <p className="mt-4 text-sm">
                  Your balance is income minus expenses for this month.
                </p>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

export default Dashboard;
