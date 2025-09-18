import { STORAGE_KEYS } from "@/utils/constants";

export type ThemeMode = "light" | "dark" | "system";

export function getTheme(): ThemeMode {
  return (localStorage.getItem(STORAGE_KEYS.THEME) as ThemeMode) ?? "system";
}

export function isDark(): boolean {
  const saved = getTheme();
  const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
  return saved === "dark" || (saved === "system" && prefers);
}

export function applyTheme() {
  document.documentElement.classList.toggle("dark", isDark());
}

export function setTheme(mode: ThemeMode) {
  localStorage.setItem(STORAGE_KEYS.THEME, mode);
  applyTheme();
}
