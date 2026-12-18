import { useEffect, useState } from 'react';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import { getSession, logout, type AdminSession } from './lib/auth';
import { useTheme } from './context/ThemeContext';
import PawTrail from './components/PawTrail';

const INACTIVITY_TIMEOUT_MS = 5 * 60 * 1000;
const ACTIVITY_EVENTS = ['pointerdown', 'pointermove', 'keydown', 'scroll', 'touchstart'] as const;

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

  useEffect(() => {
    if (!session) return;

    let timeoutId: number;
    const expireSession = () => {
      logout();
      setSession(null);
      refresh();
    };
    const resetInactivityTimeout = () => {
      window.clearTimeout(timeoutId);
      timeoutId = window.setTimeout(expireSession, INACTIVITY_TIMEOUT_MS);
    };

    resetInactivityTimeout();
    ACTIVITY_EVENTS.forEach((eventName) =>
      window.addEventListener(eventName, resetInactivityTimeout, { passive: true })
    );

    return () => {
      window.clearTimeout(timeoutId);
      ACTIVITY_EVENTS.forEach((eventName) =>
        window.removeEventListener(eventName, resetInactivityTimeout)
      );
    };
  }, [session, refresh]);

  // Proteksi halaman:
  // - Belum login  -> tampilkan Halaman Login.
  // - Sudah login  -> tampilkan Dashboard.
  return (
    <>
      {session ? (
        <HomePage session={session} onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
      <PawTrail />
    </>
  );
}
