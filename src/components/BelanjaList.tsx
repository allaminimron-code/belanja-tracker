import { KATEGORI_COLORS, type BelanjaItem } from '../lib/supabaseClient';
import { getAdminBadgeClass, getAdminEmoji } from '../lib/theme';
import { useTheme } from '../context/ThemeContext';

interface BelanjaListProps {
  items: BelanjaItem[];
  loading: boolean;
  onDelete: (id: number) => void;
}

function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

function formatTanggal(value: string): string {
  if (!value) return '-';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return value;
  return d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' });
}

function KategoriBadge({ kategori }: { kategori: string }) {
  const color = KATEGORI_COLORS[kategori] ?? '#64748b';
  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold"
      style={{ backgroundColor: `${color}1a`, color }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: color }} />
      {kategori}
    </span>
  );
}

/** Badge "Diinput oleh" — Twig = pink, Kimy = hijau matcha */
function AdminBadge({ name }: { name: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${getAdminBadgeClass(name)}`}
    >
      {getAdminEmoji(name)} {name}
    </span>
  );
}

function DeleteButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      title="Hapus"
      className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="3 6 5 6 21 6" />
        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <line x1="10" y1="11" x2="10" y2="17" />
        <line x1="14" y1="11" x2="14" y2="17" />
      </svg>
    </button>
  );
}

export default function BelanjaList({ items, loading, onDelete }: BelanjaListProps) {
  const { theme } = useTheme();
  const totalFiltered = items.reduce((sum, it) => sum + (Number(it.total_harga) || 0), 0);

  if (loading) {
    return (
      <div className="card p-10 text-center text-sm text-slate-500">
        <svg className={`mx-auto mb-3 h-6 w-6 animate-spin ${theme.primaryText}`} viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.37 0 0 5.37 0 12h4z" />
        </svg>
        Memuat data belanja...
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="card flex flex-col items-center justify-center gap-2 p-12 text-center">
        <span className="text-4xl">🛒</span>
        <p className="text-sm font-semibold text-slate-700">Belum ada data belanja</p>
        <p className="text-xs text-slate-400">
          Tambahkan belanja pertamamu lewat form di atas, atau ubah filter.
        </p>
      </div>
    );
  }

  return (
    <div className="card overflow-hidden">
      {/* Ringkasan hasil filter */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 px-5 py-3.5">
        <p className="text-sm font-semibold text-slate-700">
          Daftar Belanja <span className="text-slate-400">({items.length} item)</span>
        </p>
        <p className={`text-sm font-semibold ${theme.primaryText}`}>
          Total: {formatRupiah(totalFiltered)}
        </p>
      </div>

      {/* Tabel untuk layar >= md */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Tanggal</th>
              <th className="px-4 py-3 font-semibold">Nama Barang</th>
              <th className="px-4 py-3 font-semibold">Kategori</th>
              <th className="px-4 py-3 text-center font-semibold">Qty</th>
              <th className="px-4 py-3 text-right font-semibold">Harga Satuan</th>
              <th className="px-4 py-3 text-right font-semibold">Total</th>
              <th className="px-4 py-3 font-semibold">Toko</th>
              <th className="px-4 py-3 font-semibold">Diinput oleh</th>
              <th className="px-4 py-3 text-center font-semibold">Aksi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((it) => (
              <tr key={it.id} className={`transition ${theme.rowHover}`}>
                <td className="whitespace-nowrap px-4 py-3 text-slate-500">{formatTanggal(it.tanggal)}</td>
                <td className="px-4 py-3">
                  <p className="font-semibold text-slate-800">{it.nama_barang}</p>
                  {it.catatan && <p className="text-xs text-slate-400">{it.catatan}</p>}
                </td>
                <td className="px-4 py-3"><KategoriBadge kategori={it.kategori} /></td>
                <td className="px-4 py-3 text-center text-slate-600">{it.qty}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right text-slate-600">{formatRupiah(it.harga_satuan)}</td>
                <td className="whitespace-nowrap px-4 py-3 text-right font-bold text-slate-800">{formatRupiah(it.total_harga)}</td>
                <td className="px-4 py-3 text-slate-500">{it.toko || '-'}</td>
                <td className="px-4 py-3"><AdminBadge name={it.created_by} /></td>
                <td className="px-4 py-3 text-center">
                  <DeleteButton onClick={() => onDelete(it.id)} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Kartu untuk layar kecil (< md) */}
      <div className="divide-y divide-slate-100 md:hidden">
        {items.map((it) => (
          <div key={it.id} className="p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-800">{it.nama_barang}</p>
                <p className="mt-0.5 text-xs text-slate-400">{formatTanggal(it.tanggal)} • {it.toko || 'Tanpa toko'}</p>
              </div>
              <DeleteButton onClick={() => onDelete(it.id)} />
            </div>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <KategoriBadge kategori={it.kategori} />
              <AdminBadge name={it.created_by} />
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 text-center text-xs">
              <div>
                <p className="text-slate-400">Qty</p>
                <p className="font-bold text-slate-700">{it.qty}</p>
              </div>
              <div>
                <p className="text-slate-400">Harga</p>
                <p className="font-bold text-slate-700">{formatRupiah(it.harga_satuan)}</p>
              </div>
              <div>
                <p className="text-slate-400">Total</p>
                <p className={`font-bold ${theme.primaryText}`}>{formatRupiah(it.total_harga)}</p>
              </div>
            </div>

            {it.catatan && <p className="mt-2 text-xs text-slate-400">📝 {it.catatan}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}
