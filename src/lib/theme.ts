// ============================================================
// Tema per Admin
//   Twig -> Plum / Lavender / Dusty Pink
//   Kimy -> Biru Toska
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
  /** badge admin (warna disesuaikan dengan tema admin) */
  badgeClass: string;
  /** palet warna grafik donut */
  chartPalette: string[];
}

export const THEMES: Record<'twig' | 'kimy', Theme> = {
  twig: {
    key: 'twig',
    label: 'Plum Lavender',
    emoji: '🐱',
    initial: 'T',
    greeting: 'Halo, Twig! 🐾',
    headerGradient: 'from-[#4a355e] via-[#6d5284] to-[#8d73a8]',
    pageBg: 'bg-[#f7eef2]',
    btnPrimary:
      'bg-gradient-to-r from-[#4a355e] via-[#6d5284] to-[#8d73a8] hover:from-[#392849] hover:via-[#5a426f] hover:to-[#765d91] focus:ring-[#d7b6c7]',
    primaryBg: 'bg-gradient-to-br from-[#4a355e] via-[#6d5284] to-[#8d73a8]',
    primaryText: 'text-[#6d5284]',
    primarySoftBg: 'bg-gradient-to-r from-[#f7eef2] via-[#ebced6] to-[#f7eef2]',
    primarySoftText: 'text-[#4a355e]',
    progressBar: 'bg-gradient-to-r from-[#4a355e] via-[#8d73a8] to-[#d7b6c7]',
    inputFocus: 'focus:border-[#8d73a8] focus:ring-[#ebced6]',
    rowHover: 'hover:bg-[#f7eef2]/70',
    loginCardGradient: 'from-[#f7eef2] via-[#ebced6] to-white',
    badgeClass: 'bg-[#ebced6] text-[#4a355e]',
    chartPalette: ['#4a355e', '#6d5284', '#8d73a8', '#b39ccb', '#d7b6c7', '#ebced6'],
  },
  kimy: {
    key: 'kimy',
    label: 'Biru Toska',
    emoji: '🐰',
    initial: 'K',
    greeting: 'Halo, Kimy! 🌸',
    headerGradient: 'from-sky-700 via-cyan-600 to-teal-500',
    pageBg: 'bg-cyan-50',
    btnPrimary:
      'bg-gradient-to-r from-sky-600 via-cyan-500 to-teal-500 hover:from-sky-700 hover:via-cyan-600 hover:to-teal-600 focus:ring-cyan-300',
    primaryBg: 'bg-gradient-to-br from-sky-500 via-cyan-500 to-teal-400',
    primaryText: 'text-cyan-700',
    primarySoftBg: 'bg-gradient-to-r from-sky-50 via-cyan-50 to-teal-50',
    primarySoftText: 'text-teal-800',
    progressBar: 'bg-gradient-to-r from-sky-500 via-cyan-500 to-teal-400',
    inputFocus: 'focus:border-cyan-600 focus:ring-teal-200',
    rowHover: 'hover:bg-cyan-50/50',
    loginCardGradient: 'from-sky-50 via-cyan-50 to-white',
    badgeClass: 'bg-cyan-100 text-teal-800',
    chartPalette: ['#0369a1', '#0284c7', '#0891b2', '#0d9488', '#14b8a6', '#06b6d4'],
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

/** Class badge untuk kolom "Diinput oleh" sesuai tema admin */
export function getAdminBadgeClass(name: string): string {
  return getThemeForUsername(name).badgeClass;
}

/** Emoji untuk nama admin (Twig 🐱, Kimy 🐰) */
export function getAdminEmoji(name: string): string {
  return getThemeForUsername(name).emoji;
}
