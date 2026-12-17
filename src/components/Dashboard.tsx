import { useCallback, useEffect, useMemo, useState } from 'react';
import { Pie, PieChart, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import {
  supabase,
  KATEGORI_LIST,
  type BelanjaInput,
  type BelanjaItem,
} from '../lib/supabaseClient';
import { useTheme } from '../context/ThemeContext';
import BudgetCard from './BudgetCard';
import BelanjaForm from './BelanjaForm';
import BelanjaList from './BelanjaList';

interface DashboardProps {
  username: string;
}

const BUDGET_KEY = 'belanja_budget';
const DEFAULT_BUDGET = 3000000;

function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function labelBulan(bulan: string): string {
  if (!bulan) return '-';
  const d = new Date(`${bulan}-01T00:00:00`);
  if (Number.isNaN(d.getTime())) return bulan;
  return d.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' });
}

export default function Dashboard({ username }: DashboardProps) {
  const { theme } = useTheme();

  const [items, setItems] = useState<BelanjaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filter
  const [search, setSearch] = useState('');
  const [filterKategori, setFilterKategori] = useState('Semua');
  const [filterBulan, setFilterBulan] = useState('Semua');
  const [filterAdmin, setFilterAdmin] = useState('Semua');

  // Budget bulanan (disimpan di localStorage)
  const [budget, setBudget] = useState<number>(() => {
    const raw = localStorage.getItem(BUDGET_KEY);
    const n = raw ? Number(raw) : NaN;
    return Number.isFinite(n) && n > 0 ? n : DEFAULT_BUDGET;
  });

  useEffect(() => {
    localStorage.setItem(BUDGET_KEY, String(budget));
  }, [budget]);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError('');
    const { data, error: err } = await supabase
      .from('belanja_bulanan')
      .select('*')
      .order('tanggal', { ascending: false })
      .order('id', { ascending: false });

    if (err) {
      setError(
        `Gagal memuat data: ${err.message}. Pastikan .env (URL & anon key Supabase) sudah benar dan tabel belanja_bulanan sudah dibuat.`
      );
      setItems([]);
    } else {
      setItems((data ?? []) as BelanjaItem[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    void fetchItems();
  }, [fetchItems]);

  const handleAdd = useCallback(
    async (payload: BelanjaInput) => {
      const { error: err } = await supabase.from('belanja_bulanan').insert(payload);
      if (err) throw new Error(err.message);
      await fetchItems();
    },
    [fetchItems]
  );

  const handleDelete = useCallback(async (id: number) => {
    const ok = window.confirm('Hapus data belanja ini?');
    if (!ok) return;
    const { error: err } = await supabase.from('belanja_bulanan').delete().eq('id', id);
    if (err) {
      setError(`Gagal menghapus: ${err.message}`);
      return;
    }
    setItems((prev) => prev.filter((it) => it.id !== id));
  }, []);

  // Opsi filter yang tersedia
  const bulanOptions = useMemo(() => {
    const set = new Set(items.map((it) => it.bulan));
    return Array.from(set).sort().reverse();
  }, [items]);

  const adminOptions = useMemo(() => {
    const set = new Set(items.map((it) => it.created_by));
    return Array.from(set).sort();
  }, [items]);

  const filteredItems = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter((it) => {
      if (filterKategori !== 'Semua' && it.kategori !== filterKategori) return false;
      if (filterBulan !== 'Semua' && it.bulan !== filterBulan) return false;
      if (filterAdmin !== 'Semua' && it.created_by !== filterAdmin) return false;
      if (q) {
        const haystack = `${it.nama_barang} ${it.toko ?? ''} ${it.catatan ?? ''}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [items, search, filterKategori, filterBulan, filterAdmin]);

  // Statistik bulan berjalan
  const currentMonth = new Date().toISOString().slice(0, 7);
  const monthItems = useMemo(
    () => items.filter((it) => it.bulan === currentMonth),
    [items, currentMonth]
  );
  const totalBulanIni = monthItems.reduce((s, it) => s + (Number(it.total_harga) || 0), 0);

  // Data donut per kategori (mengikuti filter) — warna mengikuti tema admin.
  const donutData = useMemo(() => {
    const map = new Map<string, number>();
    filteredItems.forEach((it) => {
      map.set(it.kategori, (map.get(it.kategori) ?? 0) + (Number(it.total_harga) || 0));
    });
    return KATEGORI_LIST.filter((k) => map.has(k)).map((k) => ({
      name: k,
      value: map.get(k) ?? 0,
    }));
  }, [filteredItems]);

  const donutTotal = donutData.reduce((s, d) => s + d.value, 0);
  const donutColor = (index: number) =>
    theme.chartPalette[index % theme.chartPalette.length];

  function resetFilter() {
    setSearch('');
    setFilterKategori('Semua');
    setFilterBulan('Semua');
    setFilterAdmin('Semua');
  }

  function exportCSV() {
    if (filteredItems.length === 0) {
      window.alert('Tidak ada data untuk diexport.');
      return;
    }
    const headers = [
      'Tanggal', 'Nama Barang', 'Kategori', 'Qty', 'Harga Satuan',
      'Total Harga', 'Toko', 'Catatan', 'Bulan', 'Diinput Oleh',
    ];
    const rows = filteredItems.map((it) => [
      it.tanggal, it.nama_barang, it.kategori, it.qty,
      it.harga_satuan, it.total_harga, it.toko ?? '', it.catatan ?? '',
      it.bulan, it.created_by,
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','))
      .join('\n');

    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `belanja_${currentMonth}_${filterAdmin.toLowerCase()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  return (
    <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
      {/* Statistik + Budget */}
      <BudgetCard
        totalBulanIni={totalBulanIni}
        jumlahItem={monthItems.length}
        budget={budget}
        onBudgetChange={setBudget}
      />

      {error && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Form tambah belanja */}
        <div className="lg:col-span-2">
          <BelanjaForm username={username} onAdd={handleAdd} />
        </div>

        {/* Grafik donut */}
        <div className="card p-5">
          <div className="mb-2 flex items-center gap-2">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-lg ${theme.primarySoftBg} ${theme.primaryText}`}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                <path d="M22 12A10 10 0 0 0 12 2v10z" />
              </svg>
            </span>
            <h2 className="text-sm font-bold text-slate-800">Grafik per Kategori</h2>
          </div>

          {donutData.length === 0 ? (
            <div className="flex h-56 flex-col items-center justify-center text-center">
              <span className="text-3xl">📊</span>
              <p className="mt-2 text-xs text-slate-400">Belum ada data untuk ditampilkan.</p>
            </div>
          ) : (
            <>
              <div className="relative h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={donutData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={58}
                      outerRadius={88}
                      paddingAngle={3}
                      stroke="none"
                    >
                      {donutData.map((entry, i) => (
                        <Cell key={entry.name} fill={donutColor(i)} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => formatRupiah(value)}
                      contentStyle={{
                        borderRadius: 12,
                        border: '1px solid #e2e8f0',
                        fontSize: 12,
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[11px] font-medium text-slate-400">Total</span>
                  <span className="text-sm font-extrabold text-slate-800">
                    {formatRupiah(donutTotal)}
                  </span>
                </div>
              </div>

              <ul className="mt-2 space-y-1.5">
                {donutData.map((d, i) => (
                  <li key={d.name} className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-slate-600">
                      <span
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: donutColor(i) }}
                      />
                      {d.name}
                    </span>
                    <span className="font-semibold text-slate-700">{formatRupiah(d.value)}</span>
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      {/* Filter */}
      <div className="card p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative lg:col-span-1">
            <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              type="text"
              className={`input-field pl-9 ${theme.inputFocus}`}
              placeholder="Cari barang, toko, catatan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className={`input-field ${theme.inputFocus}`}
            value={filterKategori}
            onChange={(e) => setFilterKategori(e.target.value)}
          >
            <option value="Semua">Semua Kategori</option>
            {KATEGORI_LIST.map((k) => (
              <option key={k} value={k}>{k}</option>
            ))}
          </select>

          <select
            className={`input-field ${theme.inputFocus}`}
            value={filterBulan}
            onChange={(e) => setFilterBulan(e.target.value)}
          >
            <option value="Semua">Semua Bulan</option>
            {bulanOptions.map((b) => (
              <option key={b} value={b}>{labelBulan(b)}</option>
            ))}
          </select>

          <select
            className={`input-field ${theme.inputFocus}`}
            value={filterAdmin}
            onChange={(e) => setFilterAdmin(e.target.value)}
          >
            <option value="Semua">Semua Admin</option>
            {adminOptions.map((a) => (
              <option key={a} value={a}>{a}</option>
            ))}
          </select>
        </div>

        <div className="mt-3 flex flex-wrap items-center justify-end gap-2">
          <button onClick={resetFilter} className="btn-ghost">
            Reset Filter
          </button>
          <button
            onClick={exportCSV}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-900 active:scale-[0.98]"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Export CSV
          </button>
          <button onClick={() => void fetchItems()} className="btn-ghost">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="23 4 23 10 17 10" />
              <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
            </svg>
            Muat Ulang
          </button>
        </div>
      </div>

      {/* Daftar belanja */}
      <BelanjaList items={filteredItems} loading={loading} onDelete={handleDelete} />
    </main>
  );
}
