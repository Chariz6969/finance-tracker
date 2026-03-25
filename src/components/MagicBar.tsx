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
    // Membersihkan karakter selain angka
    const rawValue = e.target.value.replace(/\D/g, "");
    if (!rawValue) {
      setDisplayAmount("");
      setAmount(0);
      return;
    }
    const numValue = parseInt(rawValue, 10);
    setAmount(numValue);
    // Format desimal otomatis dengan locale 'id-ID' (menggunakan titik)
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
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-2xl z-50">
      
      {/* Toltip untuk terbilang teks (Merapikan UI dengan cara mengembang di atas bar) */}
      <div className={cn(
        "absolute -top-12 left-1/2 -translate-x-1/2 bg-black/80 dark:bg-white/90 text-white dark:text-black backdrop-blur-xl px-5 py-2.5 rounded-full text-sm font-semibold tracking-wide whitespace-nowrap shadow-xl transition-all duration-300 pointer-events-none z-40 border border-white/5",
        amount > 0 ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-3 scale-95"
      )}>
        {amount > 0 ? toRupiahWords(amount) : ""}
      </div>

      <div className="bg-white/80 dark:bg-black/80 backdrop-blur-2xl rounded-[2.5rem] p-2 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.15)] border border-white/40 dark:border-white/10 transition-all relative z-50">
        
        {/* Type Toggle */}
        <div className="flex bg-zinc-100/50 dark:bg-zinc-800/50 rounded-full p-1 mx-2 flex-shrink-0">
          <button
            onClick={() => setType("income")}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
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
              "px-4 py-2 text-sm font-medium rounded-full transition-all duration-300",
              type === "expense" 
                ? "bg-white dark:bg-zinc-700 text-apple-red shadow-sm" 
                : "text-muted hover:text-foreground"
            )}
          >
            Keluar
          </button>
        </div>

        {/* Input Area */}
        <div className="flex-1 px-4 border-l border-border flex items-center gap-4">
          <input
            type="text"
            placeholder="Keterangan..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit() }}
            className="w-1/2 bg-transparent border-none outline-none text-lg text-foreground placeholder:text-muted/40 tracking-tight"
          />
          <div className="flex items-center w-1/2 border-l border-border/50 pl-4">
            <span className="text-muted mr-1 font-medium text-lg">Rp</span>
            <input
              type="text" // Menggunakan type text untuk mengakomodasi titik/koma internal formatter
              placeholder="0"
              value={displayAmount}
              onChange={handleAmountChange}
              onKeyDown={(e) => { if (e.key === 'Enter') handleSubmit() }}
              className="w-full bg-transparent border-none outline-none text-xl lg:text-2xl font-bold text-foreground placeholder:text-muted/40 tracking-tight"
            />
          </div>
        </div>

        {/* Submit */}
        <button 
          onClick={handleSubmit} 
          disabled={isSubmitting || !amount}
          className="bg-apple-blue hover:bg-blue-600 active:scale-95 transition-all duration-200 text-white rounded-full p-4 shadow-md flex-shrink-0 mr-1 disabled:opacity-50"
        >
          <Plus size={24} strokeWidth={2.5} />
        </button>

      </div>
    </div>
  );
}
