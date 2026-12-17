import { useTheme } from '../context/ThemeContext';

interface HeaderProps {
  username: string;
  onLogout: () => void;
}

export default function Header({ username, onLogout }: HeaderProps) {
  const { theme } = useTheme();

  // Salam: "Halo, Twig! 🐾" / "Halo, Kimy! 🌸" sesuai tema admin.
  const greeting = theme.key === 'default' ? `Halo, Admin ${username}` : theme.greeting;

  return (
    <header
      className={`sticky top-0 z-20 bg-gradient-to-r ${theme.headerGradient} text-white shadow-sm`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex items-center gap-3">
          {/* Avatar bulat dengan inisial admin (T = pink, K = hijau matcha) */}
          <div
            className={`flex h-10 w-10 items-center justify-center rounded-full text-base font-extrabold
              text-white ring-2 ring-white/50 ${theme.primaryBg}`}
          >
            {theme.initial}
          </div>
          <div className="leading-tight">
            <p className="text-sm font-extrabold tracking-tight sm:text-base">{greeting}</p>
            <p className="text-[11px] font-medium text-white/80 sm:text-xs">
              Tracker Belanja Bulanan
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="hidden text-xl sm:inline" aria-hidden>
            {theme.emoji}
          </span>
          <button
            onClick={onLogout}
            className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-3.5 py-2 text-sm font-semibold
              text-white ring-1 ring-white/25 transition hover:bg-white/25 active:scale-[0.98]"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
