import { useTheme } from '../context/ThemeContext';

interface BudgetCardProps {
  totalBulanIni: number;
  jumlahItem: number;
  budget: number;
  onBudgetChange: (value: number) => void;
}

function formatRupiah(value: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(value || 0);
}

export default function BudgetCard({
  totalBulanIni,
  jumlahItem,
  budget,
  onBudgetChange,
}: BudgetCardProps) {
  const { theme } = useTheme();

  const percent = budget > 0 ? Math.min((totalBulanIni / budget) * 100, 100) : 0;
  const sisa = budget - totalBulanIni;

  // Progress bar ikut tema; merah bila sudah lewat budget.
  const barColor = percent >= 100 ? 'bg-red-500' : theme.progressBar;

  const iconSquare = `flex h-8 w-8 items-center justify-center rounded-lg ${theme.primarySoftBg} ${theme.primaryText}`;

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
      {/* Total bulan ini */}
      <div className="card p-5">
        <div className="flex items-center gap-2 text-slate-500">
          <span className={iconSquare}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wide">Total Bulan Ini</span>
        </div>
        <p className="mt-3 text-2xl font-extrabold tracking-tight text-slate-800">
          {formatRupiah(totalBulanIni)}
        </p>
      </div>

      {/* Jumlah item */}
      <div className="card p-5">
        <div className="flex items-center gap-2 text-slate-500">
          <span className={iconSquare}>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </span>
          <span className="text-xs font-semibold uppercase tracking-wide">Jumlah Item</span>
        </div>
        <p className="mt-3 text-2xl font-extrabold tracking-tight text-slate-800">
          {jumlahItem}
          <span className="ml-1 text-sm font-medium text-slate-400">item</span>
        </p>
      </div>

      {/* Budget + progress */}
      <div className="card p-5 sm:col-span-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-slate-500">
            <span className={iconSquare}>
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5z" />
                <path d="M16 12h5" />
              </svg>
            </span>
            <span className="text-xs font-semibold uppercase tracking-wide">Budget Bulanan</span>
          </div>
          <span className="text-xs font-bold text-slate-500">{percent.toFixed(0)}%</span>
        </div>

        <div className="mt-3 flex items-center gap-2">
          <span className="text-sm font-semibold text-slate-400">Rp</span>
          <input
            type="number"
            min={0}
            value={budget}
            onChange={(e) => onBudgetChange(Number(e.target.value) || 0)}
            className={`input-field px-3 py-1.5 text-base font-bold ${theme.inputFocus}`}
          />
        </div>

        <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-500 ${barColor}`}
            style={{ width: `${percent}%` }}
          />
        </div>

        <p className="mt-2 text-xs font-medium text-slate-500">
          {sisa >= 0 ? (
            <>
              Sisa <span className={`font-bold ${theme.primaryText}`}>{formatRupiah(sisa)}</span>
            </>
          ) : (
            <>
              Lewat budget{' '}
              <span className="font-bold text-red-600">{formatRupiah(Math.abs(sisa))}</span>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
