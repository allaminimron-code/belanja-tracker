import { useMemo, useState } from 'react';
import { loginAdmin, type AdminSession } from '../lib/auth';
import { getThemeForUsername } from '../lib/theme';

interface AuthFormProps {
  onSuccess: (session: AdminSession) => void;
}

/**
 * Form Login Admin (HANYA login, tidak ada register).
 * Login menggunakan Username + Password yang dicek ke import.meta.env.
 *
 * Preview tema: saat username bertipe "Twig" card jadi ungu,
 * "Kimy" jadi pink, selain itu tetap emerald (default).
 */
export default function AuthForm({ onSuccess }: AuthFormProps) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Tema preview mengikuti apa yang sedang diketik di kolom username.
  const theme = useMemo(() => getThemeForUsername(username), [username]);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (!username.trim() || !password) {
      setError('Username atau Password salah');
      return;
    }

    setLoading(true);
    // sedikit delay supaya terasa "memproses"
    window.setTimeout(() => {
      const session = loginAdmin(username, password);
      setLoading(false);

      if (!session) {
        setError('Username atau Password salah');
        return;
      }
      onSuccess(session);
    }, 350);
  }

  const previewChip = (active: boolean, activeClass: string) =>
    `inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition active:scale-95 ${
      active ? `${activeClass} text-white shadow-sm` : 'bg-white text-slate-500 ring-1 ring-slate-200 hover:bg-slate-50'
    }`;

  return (
    <div className="w-full max-w-sm animate-fade-in">
      {/* Toggle preview lucu di atas form */}
      <div className="mb-4 flex flex-col items-center gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setUsername('Twig')}
            className={previewChip(theme.key === 'twig', 'bg-violet-500')}
          >
            🐱 Twig
          </button>
          <button
            type="button"
            onClick={() => setUsername('Kimy')}
            className={previewChip(theme.key === 'kimy', 'bg-pink-500')}
          >
            🐰 Kimy
          </button>
          <button
            type="button"
            onClick={() => setUsername('')}
            className={previewChip(theme.key === 'default', 'bg-emerald-500')}
          >
            ✨ Default
          </button>
        </div>
        <p className="text-[11px] text-slate-400">
          Preview tema: <span className="font-semibold">{theme.label}</span> • coba tulis username ✨
        </p>
      </div>

      <div className="card overflow-hidden">
        {/* Header card */}
        <div
          className={`flex flex-col items-center gap-3 bg-gradient-to-b px-6 pt-8 pb-6 text-center ${theme.loginCardGradient}`}
        >
          <div
            className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-lg ${theme.primaryBg}`}
          >
            {theme.emoji}
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-slate-800">Login Admin</h1>
            <p className="mt-1 text-sm text-slate-500">Tracker Belanja Bulanan</p>
          </div>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="space-y-4 px-6 pb-7 pt-1">
          <div>
            <label className="label-field" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              type="text"
              autoComplete="username"
              className={`input-field ${theme.inputFocus}`}
              placeholder="Masukkan username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div>
            <label className="label-field" htmlFor="password">
              Password
            </label>
            <div className="relative">
              <input
                id="password"
                type={showPass ? 'text' : 'password'}
                autoComplete="current-password"
                className={`input-field pr-11 ${theme.inputFocus}`}
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShowPass((v) => !v)}
                className={`absolute right-2 top-1/2 -translate-y-1/2 rounded-lg p-2 transition hover:bg-slate-100 ${theme.primaryText}`}
                aria-label={showPass ? 'Sembunyikan password' : 'Tampilkan password'}
              >
                {showPass ? (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                    <line x1="1" y1="1" x2="23" y2="23" />
                  </svg>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 rounded-xl border border-red-100 bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-600">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className={`btn-base w-full ${theme.btnPrimary}`}>
            {loading ? (
              <>
                <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 0 1 8-8V0C5.37 0 0 5.37 0 12h4z" />
                </svg>
                Memproses...
              </>
            ) : (
              'Masuk'
            )}
          </button>

          <p className="pt-1 text-center text-xs text-slate-400">
            Hanya admin yang dapat masuk 🔒
          </p>
        </form>
      </div>
    </div>
  );
}
