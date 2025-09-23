const KEY = 'theme'; 

(function initTheme() {
  const saved = (localStorage.getItem(KEY) as 'light' | 'dark' | 'system' | null) ?? 'system';
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  const isDark = saved === 'dark' || (saved === 'system' && prefersDark);

  document.documentElement.classList.toggle('dark', isDark);
})();
