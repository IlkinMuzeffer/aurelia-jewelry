import { NextResponse } from 'next/server';
import { randomUUID } from 'crypto';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export async function POST(request) {
  const body = await request.json();

  const { name, phone, city, address, payment, items, total } = body;

  if (!name || !phone || !city || !address || !items?.length) {
    return NextResponse.json({ error: 'Отсутствуют обязательные поля' }, { status: 400 });
  }

  const authHeader = request.headers.get('authorization');

  const supabase = authHeader
    ? createClient(supabaseUrl, supabaseAnonKey, { global: { headers: { Authorization: authHeader } } })
    : createClient(supabaseUrl, supabaseAnonKey);

  const orderId = randomUUID();

  const { error } = await supabase
    .from('orders')
    .insert({
      id: orderId,
      customer_name: name,
      phone,
      city,
      address,
      payment_method: payment,
      items,
      total
    });

  if (error) {
    console.error('SUPABASE ORDER ERROR:', error);
    return NextResponse.json({
      error: error.message,
      code: error.code,
      details: error.details,
      hint: error.hint
    }, { status: 500 });
  }

  return NextResponse.json({ orderId });
}
