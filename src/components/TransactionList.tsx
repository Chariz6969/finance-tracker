"use client";

import { useState } from "react";
import { ArrowDownToLine, ReceiptText, Trash2 } from "lucide-react";
import { cn, formatIDR } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function TransactionList({ transactions }: { transactions: any[] }) {
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState<number | null>(null);

  if (!transactions || transactions.length === 0) {
    return <div className="text-center text-muted py-8">Belum ada transaksi</div>;
  }

  async function handleDelete(id: number) {
    if(!confirm("Yakin ingin menghapus transaksi ini?")) return;
    
    setIsDeleting(id);
    await fetch("/api/transactions", {
      method: "DELETE",
      body: JSON.stringify({ id }),
      headers: { "Content-Type": "application/json" }
    });
    setIsDeleting(null);
    router.refresh();
  }

  return (
    <div className="bg-card rounded-3xl p-6 md:p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border">
      <div className="flex items-center justify-between mb-6 px-2">
        <h2 className="text-xl font-semibold tracking-tight text-foreground/90">Aktivitas Terakhir</h2>
        <button className="text-apple-blue text-sm font-medium hover:underline active:opacity-70 transition-opacity">Lihat Semua</button>
      </div>

      <div className="flex flex-col">
        {transactions.slice(0, 5).map((t, i) => {
          const isPositive = t.type === 'income';
          return (
            <div 
              key={t.id} 
              className={cn(
                "group relative overflow-hidden flex items-center py-4 transition-all hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-2xl px-3",
                i !== Math.min(transactions.length, 5) - 1 && "border-b border-border/70",
                isDeleting === t.id && "opacity-50 pointer-events-none"
              )}
            >
              <div className={cn("p-3.5 rounded-2xl md:rounded-full mr-4 flex-shrink-0 z-10 bg-card group-hover:bg-transparent transition-colors", isPositive ? "bg-apple-green/10 text-apple-green" : "bg-apple-red/10 text-apple-red")}>
                {isPositive ? <ArrowDownToLine size={22} strokeWidth={2.5} /> : <ReceiptText size={22} strokeWidth={2.5} />}
              </div>
              
              <div className="flex-1 flex flex-col mr-2 sm:mr-4 z-10 transition-all">
                <span className="font-semibold text-foreground/90 text-[17px] tracking-tight">{t.title}</span>
                <span className="text-sm text-muted mt-0.5">
                  {t.category} • {new Date(t.date).toLocaleDateString("id-ID")}
                </span>
              </div>

              <div className="text-right flex flex-col justify-center transition-transform duration-300 ease-out group-hover:-translate-x-[50px] sm:group-hover:-translate-x-[60px] z-10 bg-card group-hover:bg-transparent">
                <span className={cn(
                  "font-medium tracking-tight text-[17px]",
                  isPositive ? "text-apple-green" : "text-foreground"
                )}>
                  {isPositive ? "+" : ""}
                  {formatIDR(t.amount)}
                </span>
              </div>

              {/* Reveal Delete Button */}
              <button 
                onClick={(e) => { e.stopPropagation(); handleDelete(t.id); }}
                disabled={isDeleting === t.id}
                className="absolute right-0 h-full px-4 sm:px-5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-all duration-300 ease-out bg-red-100 text-red-600 hover:bg-red-200 dark:bg-red-900/40 dark:text-red-500 dark:hover:bg-red-900/60 flex items-center justify-center translate-x-full group-hover:translate-x-0 z-20"
                title="Hapus Transaksi"
              >
                <Trash2 size={20} strokeWidth={2} />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
