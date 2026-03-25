"use client";

import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, PieChart, Pie, Cell } from "recharts";
import { formatIDR } from "@/lib/utils";

export function BalanceChart({ transactions }: { transactions: any[] }) {
  // Compute rolling balance by date (simplified)
  // Data comes sorted latest first, so reverse to chronological
  const chrono = [...transactions].reverse();
  let currentBalance = 0;
  
  const balanceDataMap = new Map();
  chrono.forEach(t => {
    currentBalance += t.amount;
    const dateStr = new Date(t.date).toLocaleDateString("id-ID", { month: "short", day: "numeric" });
    balanceDataMap.set(dateStr, currentBalance);
  });

  const balanceData = Array.from(balanceDataMap.entries()).map(([date, balance]) => ({ date, balance }));
  
  // If no data, provide dummy
  if (balanceData.length === 0) {
    balanceData.push({ date: "Hari Ini", balance: 0 });
  }

  return (
    <div className="h-[250px] w-full mt-4">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={balanceData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
          <XAxis 
            dataKey="date" 
            axisLine={false} 
            tickLine={false} 
            tick={{ fill: 'var(--color-muted)', fontSize: 12 }}
            dy={10}
          />
          <YAxis hide domain={['auto', 'auto']} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.8)', 
              backdropFilter: 'blur(10px)',
              borderRadius: '16px',
              border: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              color: 'var(--color-foreground)',
              fontWeight: 600
            }}
            itemStyle={{ color: 'var(--color-apple-blue)' }}
            cursor={{ stroke: 'var(--color-muted)', strokeWidth: 1, strokeDasharray: '4 4' }}
            formatter={(value: any) => formatIDR(Number(value))}
          />
          <Line 
            type="monotone" 
            dataKey="balance" 
            stroke="var(--color-apple-blue)" 
            strokeWidth={3} 
            dot={false}
            activeDot={{ r: 6, fill: "var(--color-apple-blue)", stroke: "#fff", strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

const COLORS = ["#FF3B30", "#007AFF", "#5856D6", "#FF9500", "#34C759"];

export function ExpenseChart({ transactions }: { transactions: any[] }) {
  const expenses = transactions.filter(t => t.type === 'expense');
  const catMap = new Map<string, number>();
  
  expenses.forEach(e => {
    const amt = Math.abs(e.amount);
    catMap.set(e.category, (catMap.get(e.category) || 0) + amt);
  });

  let expenseData = Array.from(catMap.entries()).map(([name, value], i) => ({
    name,
    value,
    color: COLORS[i % COLORS.length]
  })).sort((a,b) => b.value - a.value);

  if (expenseData.length === 0) {
    expenseData = [{ name: "Belum ada", value: 1, color: "#cccccc" }];
  }

  const topExpense = expenseData[0];

  return (
    <div className="h-[250px] w-full mt-4 relative">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={expenseData}
            cx="50%"
            cy="50%"
            innerRadius={70}
            outerRadius={90}
            paddingAngle={5}
            dataKey="value"
            stroke="none"
          >
            {expenseData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgba(255, 255, 255, 0.8)', 
              backdropFilter: 'blur(10px)',
              borderRadius: '12px',
              border: 'none',
              boxShadow: '0 4px 20px rgba(0,0,0,0.08)',
              color: 'var(--color-foreground)',
              fontWeight: 600
            }}
            itemStyle={{ color: 'var(--color-foreground)' }}
            formatter={(value: any) => formatIDR(Number(value))}
          />
        </PieChart>
      </ResponsiveContainer>
      {/* Center Label */}
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <span className="text-muted text-[10px] uppercase tracking-wide">Terbesar</span>
        <span className="text-xl font-bold text-foreground truncate max-w-[100px] text-center">{topExpense.name}</span>
      </div>
    </div>
  );
}
