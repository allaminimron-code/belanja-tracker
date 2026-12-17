import { useState } from 'react';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import { getSession, logout, type AdminSession } from './lib/auth';
import { useTheme } from './context/ThemeContext';

export default function App() {
  // Ambil session dari localStorage (key: admin_session) saat pertama load.
  const [session, setSession] = useState<AdminSession | null>(() => getSession());
  const { refresh } = useTheme();

  function handleLogin(newSession: AdminSession) {
    setSession(newSession);
    // Sinkronkan tema dengan session yang baru tersimpan (Twig/Kimy).
    refresh();
  }

  function handleLogout() {
    logout();
    setSession(null);
    // Reset tema ke default (emerald).
    refresh();
  }

  // Proteksi halaman:
  // - Belum login  -> tampilkan Halaman Login.
  // - Sudah login  -> tampilkan Dashboard.
  if (!session) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return <HomePage session={session} onLogout={handleLogout} />;
}
