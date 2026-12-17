// ============================================================
// Tema per Admin
//   Twig -> Pink / Rose
//   Kimy -> Hijau Matcha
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
  /** badge admin (Twig = pink, Kimy = hijau matcha) */
  badgeClass: string;
  /** palet warna grafik donut */
  chartPalette: string[];
}

export const THEMES: Record<'twig' | 'kimy', Theme> = {
  twig: {
    key: 'twig',
    label: 'Pink Raspberry',
    emoji: '🐱',
    initial: 'T',
    greeting: 'Halo, Twig! 🐾',
    headerGradient: 'from-pink-700 via-rose-600 to-fuchsia-500',
    pageBg: 'bg-rose-50',
    btnPrimary: 'bg-rose-600 hover:bg-pink-700 focus:ring-pink-300',
    primaryBg: 'bg-rose-600',
    primaryText: 'text-rose-700',
    primarySoftBg: 'bg-rose-50',
    primarySoftText: 'text-rose-800',
    progressBar: 'bg-rose-500',
    inputFocus: 'focus:border-rose-600 focus:ring-pink-200',
    rowHover: 'hover:bg-rose-50/40',
    loginCardGradient: 'from-rose-50 via-pink-50 to-white',
    badgeClass: 'bg-rose-100 text-rose-800',
    chartPalette: ['#9d174d', '#be185d', '#db2777', '#e11d48', '#f43f5e', '#d946ef'],
  },
  kimy: {
    key: 'kimy',
    label: 'Hijau Matcha',
    emoji: '🐰',
    initial: 'K',
    greeting: 'Halo, Kimy! 🌸',
    headerGradient: 'from-lime-700 via-green-600 to-lime-500',
    pageBg: 'bg-lime-50',
    btnPrimary: 'bg-lime-600 hover:bg-lime-700 focus:ring-lime-300',
    primaryBg: 'bg-lime-600',
    primaryText: 'text-lime-700',
    primarySoftBg: 'bg-lime-50',
    primarySoftText: 'text-lime-800',
    progressBar: 'bg-lime-500',
    inputFocus: 'focus:border-lime-600 focus:ring-lime-200',
    rowHover: 'hover:bg-lime-50/40',
    loginCardGradient: 'from-lime-50 to-white',
    badgeClass: 'bg-lime-100 text-lime-800',
    chartPalette: ['#657c45', '#7a9061', '#94a66f', '#aabd82', '#bbc99a', '#d0d7b4'],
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

/** Class badge untuk kolom "Diinput oleh" (Twig = pink, Kimy = hijau matcha) */
export function getAdminBadgeClass(name: string): string {
  return getThemeForUsername(name).badgeClass;
}

/** Emoji untuk nama admin (Twig 🐱, Kimy 🐰) */
export function getAdminEmoji(name: string): string {
  return getThemeForUsername(name).emoji;
}
