import { MagicBar } from "@/components/MagicBar";
import { MetricCard } from "@/components/MetricCard";
import { BalanceChart, ExpenseChart } from "@/components/Charts";
import { TransactionList } from "@/components/TransactionList";
import { getTransactions } from "@/lib/data";
import { formatIDR } from "@/lib/utils";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const transactions = await getTransactions();
  
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + Math.abs(t.amount), 0);
  const totalBalance = totalIncome - totalExpense;

  return (
    <div className="flex flex-col gap-10 w-full relative">
      <header className="pt-2 pb-4">
        <h1 className="text-3xl font-bold tracking-tight">Dompetku</h1>
      </header>

      {/* Metric Cards Section (Wallet View) */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <MetricCard 
          title="Total Saldo" 
          amount={formatIDR(totalBalance)} 
          isMain={true} 
        />
        <MetricCard 
          title="Pemasukan Bulanan" 
          amount={formatIDR(totalIncome)} 
        />
        <MetricCard 
          title="Pengeluaran Bulanan" 
          amount={formatIDR(totalExpense)} 
        />
      </section>

      {/* Visual Data Section (Health App Style Tracking) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <h2 className="text-lg font-semibold tracking-tight">Tren Saldo</h2>
          <BalanceChart transactions={transactions} />
        </div>
        <div className="lg:col-span-1 bg-card rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]">
          <h2 className="text-lg font-semibold tracking-tight">Pengeluaran Terbesar</h2>
          <ExpenseChart transactions={transactions} />
        </div>
      </section>

      <section className="mb-24">
        <TransactionList transactions={transactions} />
      </section>

      <MagicBar />
    </div>
  );
}
