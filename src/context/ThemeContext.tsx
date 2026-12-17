import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { SESSION_KEY } from '../lib/auth';
import { getTheme, resolveThemeKey, type Theme, type ThemeKey } from '../lib/theme';

interface ThemeContextValue {
  /** object tema aktif (Twig -> pink, Kimy -> hijau matcha, default -> emerald) */
  theme: Theme;
  themeKey: ThemeKey;
  /** username dari admin_session (null jika belum login) */
  username: string | null;
  /** baca ulang admin_session dari localStorage (dipanggil setelah login/logout) */
  refresh: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Baca username dari admin_session di localStorage */
function readSessionUsername(): string | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { username?: unknown };
    return typeof parsed?.username === 'string' ? parsed.username : null;
  } catch {
    return null;
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [username, setUsername] = useState<string | null>(() => readSessionUsername());

  const refresh = useCallback(() => {
    setUsername(readSessionUsername());
  }, []);

  // Sinkronkan tema bila session berubah dari tab lain
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === SESSION_KEY || e.key === null) refresh();
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, [refresh]);

  const themeKey = resolveThemeKey(username);
  const theme = getTheme(themeKey);

  const value = useMemo<ThemeContextValue>(
    () => ({ theme, themeKey, username, refresh }),
    [theme, themeKey, username, refresh]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

/** Hook untuk mengakses tema aktif di seluruh komponen */
export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme harus dipakai di dalam <ThemeProvider>');
  }
  return ctx;
}
