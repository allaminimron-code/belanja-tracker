import AuthForm from '../components/AuthForm';
import type { AdminSession } from '../lib/auth';

interface LoginPageProps {
  onLogin: (session: AdminSession) => void;
}

export default function LoginPage({ onLogin }: LoginPageProps) {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-slate-50 via-white to-slate-100 px-4 py-10">
      {/* ornamen latar (netral, agar card tema Twig/Kimy tetap menonjol) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-16 -top-16 h-56 w-56 rounded-full bg-slate-200/50 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 h-64 w-64 rounded-full bg-slate-200/50 blur-3xl" />
      </div>

      <div className="relative z-10 flex w-full flex-col items-center">
        <AuthForm onSuccess={onLogin} />
        <p className="mt-6 text-center text-xs text-slate-400">
          Tracker Belanja Bulanan • Admin Twig &amp; Kimy 🐾
        </p>
      </div>
    </div>
  );
}
