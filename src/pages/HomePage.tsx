import Header from '../components/Header';
import Dashboard from '../components/Dashboard';
import { useTheme } from '../context/ThemeContext';
import type { AdminSession } from '../lib/auth';

interface HomePageProps {
  session: AdminSession;
  onLogout: () => void;
}

export default function HomePage({ session, onLogout }: HomePageProps) {
  const { theme } = useTheme();

  return (
    <div className={`min-h-screen ${theme.pageBg}`}>
      <Header username={session.username} onLogout={onLogout} />
      <Dashboard username={session.username} />
    </div>
  );
}
