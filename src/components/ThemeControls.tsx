"use client";

import { useState } from "react";

export function ThemeControls() {
  const [dark, setDark] = useState(false);

  function toggleTheme() {
    const next = !dark;
    document.documentElement.classList.toggle("is-dark", next);
    document.documentElement.classList.toggle("is-light", !next);
    setDark(next);
  }

  return (
    <div className="theme-controls">
      <button aria-label="Toggle theme" className="nav-icon-button" onClick={toggleTheme}>
        {dark ? "☀" : "☼"}
      </button>
      <span aria-hidden className="color-dot" />
      <span aria-hidden className="butterfly">♥</span>
    </div>
  );
}
