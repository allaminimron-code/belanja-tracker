// ============================================================
// Logika autentikasi Admin
// Login pakai Username + Password (bukan email).
// Kredensial dibaca dari import.meta.env (.env), TIDAK di-hardcode.
// ============================================================

import { resolveThemeKey, type ThemeKey } from './theme';

export interface AdminSession {
  username: string;
  loginAt: string;
  /** tema yang dipakai admin ini: twig / kimy */
  theme: ThemeKey;
}

export const SESSION_KEY = 'admin_session';

interface AdminAccount {
  username: string;
  password: string;
  theme: ThemeKey;
}

/** Daftar akun admin yang diizinkan login (dibaca dari .env) */
function getAdminAccounts(): AdminAccount[] {
  const accounts: AdminAccount[] = [
    {
      username: import.meta.env.VITE_ADMIN_TWIG_USER,
      password: import.meta.env.VITE_ADMIN_TWIG_PASS,
      theme: 'twig',
    },
    {
      username: import.meta.env.VITE_ADMIN_KIMY_USER,
      password: import.meta.env.VITE_ADMIN_KIMY_PASS,
      theme: 'kimy',
    },
  ];
  return accounts.filter((acc) => Boolean(acc.username && acc.password));
}

/**
 * Cek username & password terhadap daftar admin dari .env.
 * Jika cocok -> simpan session (username, loginAt, theme) ke localStorage
 * (key: admin_session) dan kembalikan session. Jika tidak cocok -> null.
 */
export function loginAdmin(username: string, password: string): AdminSession | null {
  const inputUser = username.trim();
  const inputPass = password;

  const match = getAdminAccounts().find(
    (acc) => acc.username === inputUser && acc.password === inputPass
  );

  if (!match) return null;

  const session: AdminSession = {
    username: match.username,
    loginAt: new Date().toISOString(),
    theme: match.theme,
  };

  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  return session;
}

/** Hapus session (keluar dari dashboard -> tema kembali ke default/emerald) */
export function logout(): void {
  localStorage.removeItem(SESSION_KEY);
}

/** Ambil session yang tersimpan, null jika belum login */
export function getSession(): AdminSession | null {
  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as Partial<AdminSession>;
    if (!parsed || typeof parsed.username !== 'string' || !parsed.username) {
      return null;
    }
    // Session lama mungkin belum punya theme -> diturunkan dari username.
    const theme = parsed.theme ?? resolveThemeKey(parsed.username);
    return {
      username: parsed.username,
      loginAt: parsed.loginAt ?? new Date().toISOString(),
      theme,
    };
  } catch {
    return null;
  }
}

/** true bila admin sudah login */
export function isLoggedIn(): boolean {
  return getSession() !== null;
}
