"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const themeEvent = "portfolio-theme-change";

function getCurrentTheme(): Theme {
  return document.documentElement.classList.contains("is-dark") ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.toggle("is-dark", theme === "dark");
  root.classList.toggle("is-light", theme === "light");
  root.style.colorScheme = theme;
}

export function ThemeControls() {
  const [theme, setTheme] = useState<Theme | null>(null);

  useEffect(() => {
    const syncTheme = () => setTheme(getCurrentTheme());
    const syncStoredTheme = (event: StorageEvent) => {
      if (event.key !== "portfolio-theme" || !event.newValue) return;
      const nextTheme: Theme = event.newValue === "dark" ? "dark" : "light";
      applyTheme(nextTheme);
      setTheme(nextTheme);
    };

    syncTheme();
    window.addEventListener(themeEvent, syncTheme);
    window.addEventListener("storage", syncStoredTheme);

    return () => {
      window.removeEventListener(themeEvent, syncTheme);
      window.removeEventListener("storage", syncStoredTheme);
    };
  }, []);

  function toggleTheme() {
    const nextTheme: Theme = getCurrentTheme() === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
      localStorage.setItem("portfolio-theme", nextTheme);
    } catch {
      // The visual theme still works when storage is unavailable.
    }
    window.dispatchEvent(new Event(themeEvent));
  }

  const isDark = theme === "dark";

  return (
    <div className="theme-controls">
      <button
        aria-label={isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối"}
        aria-pressed={isDark}
        className="nav-icon-button"
        onClick={toggleTheme}
        title={isDark ? "Chế độ sáng" : "Chế độ tối"}
        type="button"
      >
        {isDark ? <Sun aria-hidden size={19} /> : <Moon aria-hidden size={18} />}
      </button>
      <span aria-hidden className="color-dot" />
      <span aria-hidden className="butterfly">♥</span>
    </div>
  );
}
