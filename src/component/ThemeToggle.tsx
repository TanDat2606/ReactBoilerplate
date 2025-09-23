import { useTheme } from '../hooks/useTheme';

export default function ThemeToggle() {
  const { theme, changeTheme } = useTheme();
  const next = theme === 'light' ? 'dark' : 'light';

  return (
    <button
      aria-label="Toggle theme"
      className="px-3 py-2 rounded-xl border shadow-sm bg-white/70 dark:bg-slate-800 hover:opacity-90 transition"
      onClick={() => changeTheme(next)}
    >
      {theme === 'light' ? '🌙 Dark' : '🌞 Light'}
    </button>
  );
}
