import { supabase } from './supabase';

export type Transaction = {
  id: number;
  title: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
};

// Menjamin Next.js server merender ulang ketika memanggil Supabase Server
export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function getTransactions(): Promise<Transaction[]> {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('date', { ascending: false });

  if (error) {
    console.error('Error fetching transactions:', error);
    return [];
  }
  return data as Transaction[] || [];
}
