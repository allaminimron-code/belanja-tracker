import { useMemo, useState } from 'react';
import { KATEGORI_LIST, type BelanjaInput, type Kategori } from '../lib/supabaseClient';
import { useTheme } from '../context/ThemeContext';

interface BelanjaFormProps {
  username: string;
  onAdd: (payload: BelanjaInput) => Promise<void>;
}

function todayString(): string {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60 * 1000).toISOString().slice(0, 10);
}

const emptyForm = {
  tanggal: todayString(),
  nama_barang: '',
  kategori: 'Makanan' as Kategori,
  qty: '1',
  harga_satuan: '',
  toko: '',
  catatan: '',
};

export default function BelanjaForm({ username, onAdd }: BelanjaFormProps) {
  const { theme } = useTheme();
  const [form, setForm] = useState({ ...emptyForm });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const total = useMemo(() => {
    const qty = Number(form.qty) || 0;
    const harga = Number(form.harga_satuan) || 0;
    return qty * harga;
  }, [form.qty, form.harga_satuan]);

  const formatRupiah = (value: number) =>
    new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(value || 0);

  function update<K extends keyof typeof form>(key: K, value: (typeof form)[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage(null);

    if (!form.tanggal || !form.nama_barang.trim()) {
      setMessage({ type: 'err', text: 'Tanggal dan Nama Barang wajib diisi.' });
      return;
    }

    const qty = Number(form.qty) || 0;
    const harga = Number(form.harga_satuan) || 0;
    if (qty <= 0) {
      setMessage({ type: 'err', text: 'Qty harus lebih dari 0.' });
      return;
    }

    setSaving(true);
    try {
      await onAdd({
        tanggal: form.tanggal,
        nama_barang: form.nama_barang.trim(),
        kategori: form.kategori,
        qty,
        harga_satuan: harga,
        total_harga: qty * harga,
        toko: form.toko.trim() || null,
        catatan: form.catatan.trim() || null,
        bulan: form.tanggal.slice(0, 7),
        created_by: username,
      });
      setForm({ ...emptyForm, tanggal: form.tanggal });
      setMessage({ type: 'ok', text: 'Data belanja berhasil disimpan 🎉' });
    } catch (err) {
      setMessage({
        type: 'err',
        text: err instanceof Error ? err.message : 'Gagal menyimpan data.',
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card p-5 sm:p-6">
      <div className="mb-4 flex items-center gap-2">
        <span className={`flex h-9 w-9 items-center justify-center rounded-xl text-white ${theme.primaryBg}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
        </span>
        <div>
          <h2 className="text-base font-bold text-slate-800">Tambah Belanja</h2>
          <p className="text-xs text-slate-500">
            Diinput oleh: <span className={`font-semibold ${theme.primaryText}`}>{username}</span>
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="label-field">Tanggal</label>
          <input
            type="date"
            className={`input-field ${theme.inputFocus}`}
            value={form.tanggal}
            onChange={(e) => update('tanggal', e.target.value)}
          />
        </div>

        <div>
          <label className="label-field">Nama Barang</label>
          <input
            type="text"
            className={`input-field ${theme.inputFocus}`}
            placeholder="cth: Beras 5kg"
            value={form.nama_barang}
            onChange={(e) => update('nama_barang', e.target.value)}
          />
        </div>

        <div>
          <label className="label-field">Kategori</label>
          <select
            className={`input-field ${theme.inputFocus}`}
            value={form.kategori}
            onChange={(e) => update('kategori', e.target.value as Kategori)}
          >
            {KATEGORI_LIST.map((k) => (
              <option key={k} value={k}>
                {k}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="label-field">Toko</label>
          <input
            type="text"
            className={`input-field ${theme.inputFocus}`}
            placeholder="cth: Indomaret"
            value={form.toko}
            onChange={(e) => update('toko', e.target.value)}
          />
        </div>

        <div>
          <label className="label-field">Qty</label>
          <input
            type="number"
            min={1}
            step={1}
            className={`input-field ${theme.inputFocus}`}
            value={form.qty}
            onChange={(e) => update('qty', e.target.value)}
          />
        </div>

        <div>
          <label className="label-field">Harga Satuan (Rp)</label>
          <input
            type="number"
            min={0}
            step={500}
            className={`input-field ${theme.inputFocus}`}
            placeholder="0"
            value={form.harga_satuan}
            onChange={(e) => update('harga_satuan', e.target.value)}
          />
        </div>

        <div className="sm:col-span-2">
          <label className="label-field">Catatan</label>
          <input
            type="text"
            className={`input-field ${theme.inputFocus}`}
            placeholder="Opsional"
            value={form.catatan}
            onChange={(e) => update('catatan', e.target.value)}
          />
        </div>
      </div>

      {/* Total otomatis + tombol */}
      <div className="mt-5 flex flex-col gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className={`rounded-xl px-4 py-3 ${theme.primarySoftBg}`}>
          <p className={`text-xs font-semibold uppercase tracking-wide ${theme.primarySoftText}`}>
            Total Harga
          </p>
          <p className={`text-lg font-extrabold ${theme.primarySoftText}`}>{formatRupiah(total)}</p>
        </div>

        <button type="submit" disabled={saving} className={`btn-base sm:w-auto ${theme.btnPrimary}`}>
          {saving ? 'Menyimpan...' : 'Simpan Belanja'}
        </button>
      </div>

      {message && (
        <div
          className={`mt-4 rounded-xl px-4 py-3 text-sm font-medium ${
            message.type === 'ok'
              ? 'border border-emerald-100 bg-emerald-50 text-emerald-700'
              : 'border border-red-100 bg-red-50 text-red-600'
          }`}
        >
          {message.text}
        </div>
      )}
    </form>
  );
}
