import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import i18n from "@/i18n/i18n";
import { MoonIcon, SunIcon } from "@heroicons/react/24/solid";
import { NavLink, useNavigate } from "react-router-dom";
import { auth, AUTH_EVENTS } from "@/utils/auth";
import { api } from "@/utils/request";

const THEME_KEY = "theme"; // "light" | "dark"

function applyTheme(dark: boolean) {
  document.documentElement.classList.toggle("dark", dark);
  document.documentElement.style.colorScheme = dark ? "dark" : "light";
}

export default function Header() {
  const { t } = useTranslation("");
  const navigate = useNavigate();

  const [isDark, setIsDark] = useState(false);
  const [lng, setLng] = useState<"vi" | "en">(
    (i18n.language?.split("-")[0] as "vi" | "en") ?? "vi"
  );
  const [loggedIn, setLoggedIn] = useState(auth.isLoggedIn());

  // Load theme + language + listen auth
  useEffect(() => {
    const saved = localStorage.getItem(THEME_KEY) as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const darkNow = saved === "dark" || (!saved && prefersDark);

    applyTheme(darkNow);
    setIsDark(darkNow);
    document.documentElement.setAttribute("lang", lng);

    const onAuth = () => setLoggedIn(auth.isLoggedIn());
    window.addEventListener(AUTH_EVENTS.CHANGED, onAuth);

    // Đồng bộ theme giữa các tab
    const onStorage = (ev: StorageEvent) => {
      if (ev.key !== THEME_KEY) return;
      const nextDark = ev.newValue === "dark";
      applyTheme(nextDark);
      setIsDark(nextDark);
    };
    window.addEventListener("storage", onStorage);

    return () => {
      window.removeEventListener(AUTH_EVENTS.CHANGED, onAuth);
      window.removeEventListener("storage", onStorage);
    };
  }, [lng]);

  const toggleTheme = () => {
    const next = !isDark;
    localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    applyTheme(next);
    setIsDark(next);
  };

  const changeLanguage = async (nextLng: "vi" | "en") => {
    document.documentElement.setAttribute("lang", nextLng);
    await i18n.changeLanguage(nextLng);
    setLng(nextLng);
  };

  const handleLogout = async () => {
    try {
      await api.post<{ ok: true }>("/logout", {});
    } catch {
      // ignore
    }
    auth.clear();
    navigate("/login", { replace: true });
  };

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-6xl mx-auto px-4 py-2 flex items-center justify-between">
        <nav className="flex gap-4 text-sm">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-2 py-1 ${isActive
                ? "font-medium underline text-blue-600 dark:text-blue-400"
                : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`
            }
          >
            {t("nav.home", "Home")}
          </NavLink>

          {!loggedIn ? (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `px-2 py-1 ${isActive
                  ? "font-medium underline text-blue-600 dark:text-blue-400"
                  : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
                }`
              }
            >
              {t("nav.login", "Login")}
            </NavLink>
          ) : (
            <button
              onClick={handleLogout}
              className="px-2 py-1 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            >
              {t("nav.logout", "Logout")}
            </button>
          )}
          <NavLink
            to="/todos"
            className={({ isActive }) =>
              `px-2 py-1 ${isActive
                ? "font-medium underline text-blue-600 dark:text-blue-400"
                : "text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
              }`
            }
          >
            {t("nav.todos", "Todos")}
          </NavLink>
          
          <NavLink
            to="/register"
            className={
              'px-2 py-1 '
            }
          >
            {t("nav.register", "Register")}
          </NavLink>

        </nav>


        <div className="flex gap-2">
          <select
            value={lng}
            onChange={(e) => changeLanguage(e.target.value as "vi" | "en")}
            className="px-2 py-1 border bg-white dark:bg-slate-900 dark:border-slate-700 text-sm"
          >
            <option value="vi">Tiếng Việt</option>
            <option value="en">English</option>
          </select>
          <button
            onClick={toggleTheme}
            className="h-9 w-9 flex items-center justify-center rounded border bg-white dark:bg-slate-900 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {isDark ? (
              <MoonIcon className="h-5 w-5 text-yellow-400" />
            ) : (
              <SunIcon className="h-5 w-5 text-slate-700" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
