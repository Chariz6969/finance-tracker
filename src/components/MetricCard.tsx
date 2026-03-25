import { cn } from "@/lib/utils";

export function MetricCard({ 
  title, 
  amount, 
  trend, 
  isMain = false 
}: { 
  title: string; 
  amount: string; 
  trend?: { value: string; isPositive: boolean };
  isMain?: boolean;
}) {
  return (
    <div className={cn(
      "rounded-3xl p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-border relative overflow-hidden transition-all hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)]",
      isMain ? "bg-gradient-to-br from-white to-zinc-50 dark:from-zinc-900 dark:to-zinc-950 sm:col-span-3 lg:col-span-1" : "bg-card"
    )}>
      {isMain && (
        <div 
          className="absolute inset-0 opacity-[0.03] dark:opacity-[0.08] pointer-events-none" 
          style={{ 
            backgroundImage: "radial-gradient(circle at 100% 100%, var(--color-apple-blue) 0%, transparent 50%), radial-gradient(circle at 0% 0%, var(--color-apple-green) 0%, transparent 50%)" 
          }} 
        />
      )}
      <div className="relative z-10 flex flex-col h-full justify-between">
        <div>
          <p className="text-sm text-muted font-medium uppercase tracking-wider">{title}</p>
          <p className={cn(
            "font-bold mt-2 tracking-tight text-foreground/90",
            isMain ? "text-5xl lg:text-6xl" : "text-4xl"
          )}>
            {amount}
          </p>
        </div>
        {trend && (
          <div className="mt-6 flex items-center text-sm font-medium">
            <span className={cn(
              "px-2.5 py-1 rounded-xl",
              trend.isPositive ? "bg-apple-green/10 text-apple-green" : "bg-apple-red/10 text-apple-red"
            )}>
              {trend.isPositive ? "+" : "-"}{trend.value}
            </span>
            <span className="text-muted ml-2 text-xs uppercase tracking-wide">from prev month</span>
          </div>
        )}
      </div>
    </div>
  );
}
