"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { cn, toRupiahWords } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function MagicBar() {
  const [type, setType] = useState<"income" | "expense">("expense");
  const [displayAmount, setDisplayAmount] = useState("");
  const [amount, setAmount] = useState(0);
  const [title, setTitle] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    if (!rawValue) {
      setDisplayAmount("");
      setAmount(0);
      return;
    }
    const numValue = parseInt(rawValue, 10);
    setAmount(numValue);
    setDisplayAmount(numValue.toLocaleString("id-ID"));
  };

  async function handleSubmit() {
    if (!amount || isSubmitting) return;
    setIsSubmitting(true);
    await fetch("/api/transactions", {
      method: "POST",
      body: JSON.stringify({ 
        amount: Number(amount), 
        type, 
        title: title || (type === 'income' ? 'Pemasukan' : 'Pengeluaran'), 
        category: 'Umum' 
      }),
      headers: { "Content-Type": "application/json" }
    });
    setAmount(0);
    setDisplayAmount("");
    setTitle("");
    setIsSubmitting(false);
    router.refresh();
  }

  return (
    <div className="fixed bottom-4 sm:bottom-8 left-1/2 -translate-x-1/2 w-[95%] sm:w-[90%] max-w-2xl z-50">
      
      {/* Teks terbilang */}
      <div className={cn(
        "absolute -top-12 left-1/2 -translate-x-1/2 bg-black/80 dark:bg-white/90 text-white dark:text-black backdrop-blur-xl px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap shadow-xl transition-all duration-300 pointer-events-none z-40 border border-white/5",
        amount > 0 ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-95"
      )}>
        {amount > 0 ? toRupiahWords(amount) : ""}
      </div>

      <div className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-2xl rounded-3xl sm:rounded-[2.5rem] p-2 sm:p-2.5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-white/40 dark:border-white/10 transition-all gap-3 sm:gap-0 relative z-50">
        
        {/* Mobile: Baris 1 (Toggle + Tombol Submit) // Dekstop: Kolom Kiri */}
        <div className="flex items-center justify-between w-full sm:w-auto pr-1 sm:pr-0">
          <div className="flex bg-zinc-100/60 dark:bg-zinc-800/60 rounded-full p-1 mx-1 sm:mx-2 flex-shrink-0">
            <button
              onClick={() => setType("income")}
              className={cn(
                "px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200",
                type === "income" 
                  ? "bg-white dark:bg-zinc-700 text-apple-green shadow-sm" 
                  : "text-muted hover:text-foreground"
              )}
            >
              Masuk
            </button>
            <button
              onClick={() => setType("expense")}
              className={cn(
                "px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold rounded-full transition-all duration-200",
                type === "expense" 
                  ? "bg-white dark:bg-zinc-700 text-apple-red shadow-sm" 
                  : "text-muted hover:text-foreground"
              )}
            >
              Keluar
            </button>
          </div>
          
          {/* Tombol Submit KHUSUS Mobile */}
          <button 
            onClick={handleSubmit} 
            disabled={isSubmitting || !amount}
            className="flex sm:hidden bg-apple-blue hover:bg-blue-600 active:scale-95 transition-all duration-200 text-white rounded-full p-2.5 shadow-md flex-shrink-0 disabled:opacity-50"
          >
            <Plus size={20} strokeWidth={2.5} />
          </button>
        </div>

        {/* Baris 2 (Area Input Teks & Nominal) */}
        <div className="flex-1 px-2 sm:px-4 sm:border-l border-zinc-200 dark:border-zinc-700/50 flex items-center gap-3 sm:gap-4 pb-1 sm:pb-0">
          <input
            type="text"
            placeholder="Keterangan..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit() }}
            className="w-[45%] sm:w-1/2 bg-transparent border-none outline-none text-sm sm:text-lg text-foreground placeholder:text-muted/60 tracking-tight"
          />
          <div className="flex items-center flex-1 border-l border-zinc-200 dark:border-zinc-700/50 pl-3 sm:pl-4">
            <span className="text-muted mr-1 font-medium text-xs sm:text-lg">Rp</span>
            <input
              type="text"
              placeholder="0"
              value={displayAmount}
              onChange={handleAmountChange}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit() }}
              className="w-full bg-transparent border-none outline-none text-lg sm:text-2xl font-bold text-foreground placeholder:text-muted/40 tracking-tight"
            />
          </div>
        </div>

        {/* Tombol Submit KHUSUS Desktop */}
        <button 
          onClick={handleSubmit} 
          disabled={isSubmitting || !amount}
          className="hidden sm:flex bg-apple-blue hover:bg-blue-600 active:scale-95 transition-all duration-200 text-white rounded-full p-3.5 shadow-md flex-shrink-0 disabled:opacity-50"
        >
          <Plus size={24} strokeWidth={2.5} />
        </button>

      </div>
    </div>
  );
}
