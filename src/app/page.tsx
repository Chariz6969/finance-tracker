import { MagicBar } from "@/components/MagicBar";
import { MetricCard } from "@/components/MetricCard";
import { BalanceChart, ExpenseChart } from "@/components/Charts";
import { TransactionList } from "@/components/TransactionList";
import { getTransactions } from "@/lib/data";
import { formatIDR } from "@/lib/utils";
import { Calendar } from "lucide-react";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function Home() {
  const transactions = await getTransactions();
  
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpense = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + Math.abs(t.amount), 0);
  const totalBalance = totalIncome - totalExpense;

  return (
    <div className="flex flex-col gap-10 w-full relative">
      {/* Header */}
      <header className="mb-8 px-2 flex justify-between items-center sm:items-end">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full overflow-hidden shadow-sm border-2 border-white/50 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800 flex-shrink-0">
            {/* Logo Image */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.png" alt="Logo App" className="w-full h-full object-cover" />
          </div>
          <div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-foreground">Dompetku</h1>
            <p className="text-muted text-sm sm:text-base mt-1 font-medium">Buku Kas Pribadi</p>
          </div>
        </div>
        <div className="hidden sm:flex bg-zinc-100/50 dark:bg-zinc-800/50 rounded-full p-2.5 hover:bg-zinc-200/50 dark:hover:bg-zinc-700/50 transition-colors cursor-pointer self-start sm:self-auto mt-1 sm:mt-0">
          <Calendar size={20} className="text-muted-foreground" strokeWidth={2.5} />
        </div>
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

      <div className="w-full flex justify-center pb-24 sm:pb-32">
        <p className="text-xs sm:text-sm font-semibold tracking-widest text-muted/40 uppercase">
          BY SYAA
        </p>
      </div>

      <MagicBar />
    </div>
  );
}
