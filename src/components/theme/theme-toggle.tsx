"use client";

import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "kong-theme";

export function ThemeToggle() {
  function toggleTheme() {
    const currentTheme =
      document.documentElement.dataset.theme === "dark"
        ? "dark"
        : "light";

    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle theme"
      title="Toggle theme"
      className="theme-toggle group relative flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--surface-soft)] text-[var(--text-secondary)] transition-all duration-300 hover:border-[var(--accent)] hover:bg-[var(--surface-hover)] hover:text-[var(--accent)]"
    >
      <Sun
        size={17}
        strokeWidth={1.7}
        aria-hidden="true"
        className="theme-toggle-sun absolute transition-transform duration-300 group-hover:rotate-45"
      />

      <Moon
        size={17}
        strokeWidth={1.7}
        aria-hidden="true"
        className="theme-toggle-moon absolute transition-transform duration-300 group-hover:-rotate-12"
      />
    </button>
  );
}