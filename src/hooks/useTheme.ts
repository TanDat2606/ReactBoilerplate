import { useEffect, useState } from "react";
import { getTheme, setTheme, applyTheme, type ThemeMode } from "@/utils/theme";

export function useTheme() {
  const [theme, setThemeState] = useState<ThemeMode>(getTheme());

  useEffect(() => {
    applyTheme();

    // Nếu đang để system, lắng nghe thay đổi của OS
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const handler = () => {
      if (getTheme() === "system") {
        applyTheme();
        setThemeState("system");
      }
    };
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, [theme]);

  const changeTheme = (mode: ThemeMode) => {
    setTheme(mode);
    setThemeState(mode);
  };

  return { theme, changeTheme };
}
