// ============================================================
// Tema per Admin
//   Twig -> Ungu / Lilac
//   Kimy -> Pink / Rose
//   default -> Emerald (dipakai saat belum login / username lain)
//
// Semua class Tailwind ditulis lengkap (literal) supaya terdeteksi
// oleh Tailwind saat build. Tidak ada file CSS terpisah.
// ============================================================

export type ThemeKey = 'twig' | 'kimy' | 'default';

export interface Theme {
  key: ThemeKey;
  label: string;
  emoji: string;
  /** inisial untuk avatar di header */
  initial: string;
  /** teks salam di header */
  greeting: string;

  /** gradient header (dipakai bersama `bg-gradient-to-r`) */
  headerGradient: string;
  /** background halaman dashboard */
  pageBg: string;
  /** warna tombol aksi utama */
  btnPrimary: string;

  /** aksen dasar */
  primaryBg: string;
  primaryText: string;
  primarySoftBg: string;
  primarySoftText: string;
  /** warna progress bar budget */
  progressBar: string;
  /** focus input (border + ring) */
  inputFocus: string;
  /** hover baris tabel */
  rowHover: string;

  /** gradient bagian atas card login */
  loginCardGradient: string;
  /** badge admin (Twig = ungu, Kimy = pink) */
  badgeClass: string;
  /** palet warna grafik donut */
  chartPalette: string[];
}

export const THEMES: Record<'twig' | 'kimy', Theme> = {
  twig: {
    key: 'twig',
    label: 'Ungu / Lilac',
    emoji: '🐱',
    initial: 'T',
    greeting: 'Halo, Twig! 🐾',
    headerGradient: 'from-violet-600 via-violet-500 to-fuchsia-500',
    pageBg: 'bg-violet-50',
    btnPrimary: 'bg-violet-500 hover:bg-violet-600 focus:ring-violet-300',
    primaryBg: 'bg-violet-500',
    primaryText: 'text-violet-600',
    primarySoftBg: 'bg-violet-50',
    primarySoftText: 'text-violet-700',
    progressBar: 'bg-violet-500',
    inputFocus: 'focus:border-violet-500 focus:ring-violet-200',
    rowHover: 'hover:bg-violet-50/40',
    loginCardGradient: 'from-violet-50 to-white',
    badgeClass: 'bg-violet-100 text-violet-700',
    chartPalette: ['#8b5cf6', '#a855f7', '#d946ef', '#c084fc', '#7c3aed', '#e879f9'],
  },
  kimy: {
    key: 'kimy',
    label: 'Pink / Rose',
    emoji: '🐰',
    initial: 'K',
    greeting: 'Halo, Kimy! 🌸',
    headerGradient: 'from-pink-500 via-pink-500 to-rose-500',
    pageBg: 'bg-pink-50',
    btnPrimary: 'bg-pink-500 hover:bg-pink-600 focus:ring-pink-300',
    primaryBg: 'bg-pink-500',
    primaryText: 'text-pink-600',
    primarySoftBg: 'bg-pink-50',
    primarySoftText: 'text-pink-700',
    progressBar: 'bg-pink-500',
    inputFocus: 'focus:border-pink-500 focus:ring-pink-200',
    rowHover: 'hover:bg-pink-50/40',
    loginCardGradient: 'from-pink-50 to-white',
    badgeClass: 'bg-pink-100 text-pink-700',
    chartPalette: ['#ec4899', '#f43f5e', '#fb7185', '#f472b6', '#e11d48', '#fb923c'],
  },
};

export const DEFAULT_THEME: Theme = {
  key: 'default',
  label: 'Emerald',
  emoji: '🐈',
  initial: 'A',
  greeting: 'Halo, Admin!',
  headerGradient: 'from-emerald-600 via-emerald-600 to-teal-600',
  pageBg: 'bg-slate-50',
  btnPrimary: 'bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-300',
  primaryBg: 'bg-emerald-600',
  primaryText: 'text-emerald-600',
  primarySoftBg: 'bg-emerald-50',
  primarySoftText: 'text-emerald-700',
  progressBar: 'bg-emerald-500',
  inputFocus: 'focus:border-emerald-500 focus:ring-emerald-200',
  rowHover: 'hover:bg-emerald-50/40',
  loginCardGradient: 'from-emerald-50 to-white',
  badgeClass: 'bg-emerald-100 text-emerald-700',
  chartPalette: ['#059669', '#0ea5e9', '#f59e0b', '#8b5cf6', '#ec4899', '#64748b'],
};

/** Tentukan key tema dari username (case-insensitive) */
export function resolveThemeKey(username: string | null | undefined): ThemeKey {
  const u = (username ?? '').trim().toLowerCase();
  if (u === 'twig') return 'twig';
  if (u === 'kimy') return 'kimy';
  return 'default';
}

/** Ambil object tema dari key */
export function getTheme(key: ThemeKey): Theme {
  if (key === 'twig') return THEMES.twig;
  if (key === 'kimy') return THEMES.kimy;
  return DEFAULT_THEME;
}

/** Ambil tema berdasarkan username */
export function getThemeForUsername(username: string | null | undefined): Theme {
  return getTheme(resolveThemeKey(username));
}

/** Class badge untuk kolom "Diinput oleh" (Twig = ungu, Kimy = pink) */
export function getAdminBadgeClass(name: string): string {
  return getThemeForUsername(name).badgeClass;
}

/** Emoji untuk nama admin (Twig 🐱, Kimy 🐰) */
export function getAdminEmoji(name: string): string {
  return getThemeForUsername(name).emoji;
}
