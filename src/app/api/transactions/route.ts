import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

// GET API juga mengambil dari Supabase sebagai fallback alternative
export async function GET() {
  const { data, error } = await supabase
    .from('transactions')
    .select('*')
    .order('date', { ascending: false });
    
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ transactions: data || [] });
}

export async function POST(req: Request) {
  const body = await req.json();
  
  const newTransaction = {
    title: body.title || "Transaksi",
    category: body.category || "Umum",
    date: new Date().toISOString(),
    amount: body.type === "expense" ? -Math.abs(body.amount) : Math.abs(body.amount),
    type: body.type
  };
  
  const { data, error } = await supabase
    .from('transactions')
    .insert([newTransaction])
    .select()
    .single();
  
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true, transaction: data });
}

export async function DELETE(req: Request) {
  try {
    const { id } = await req.json();
    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id);

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, deletedId: id });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}
