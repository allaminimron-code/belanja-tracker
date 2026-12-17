import { createClient } from '@supabase/supabase-js';

// Kredensial diambil dari file .env (lihat .env.example)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    '[Supabase] VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY belum diisi. ' +
      'Buat file .env dari .env.example terlebih dahulu.'
  );
}

// Pakai placeholder agar aplikasi tidak crash saat .env belum diisi.
// Query akan gagal dengan pesan error yang ramah di Dashboard.
export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key'
);

/** Satu baris data belanja di tabel public.belanja_bulanan */
export interface BelanjaItem {
  id: number;
  created_at: string;
  tanggal: string; // YYYY-MM-DD
  nama_barang: string;
  kategori: string;
  qty: number;
  harga_satuan: number;
  total_harga: number;
  toko: string | null;
  catatan: string | null;
  bulan: string; // YYYY-MM
  created_by: string; // username admin: Twig / Kimy
}

/** Payload untuk insert data baru (id & created_at diisi Supabase) */
export type BelanjaInput = Omit<BelanjaItem, 'id' | 'created_at'>;

export const KATEGORI_LIST = [
  'Eat Out',
  'Jajan',
  'Meal Prep',
  'Monthly Groceries',
  'Pet Suplies',
  'Bills',
  'Others',
] as const;

export type Kategori = (typeof KATEGORI_LIST)[number];

/** Warna donut per kategori (nuansa emerald) */
export const KATEGORI_COLORS: Record<string, string> = {
  'Eat Out': '#059669',
  'Jajan': '#0ea5e9',
  'Meal Prep': '#f59e0b',
  'Monthly Groceries': '#8b5cf6',
  'Pet Suplies': '#ec4899',
  'Bills': '#070593',
  'Others': '#64748b',
};
