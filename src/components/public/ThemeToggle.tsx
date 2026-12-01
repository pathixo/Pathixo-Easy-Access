"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const [isDark, setIsDark] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setIsDark(document.documentElement.classList.contains("dark"));
  }, []);

  const toggleTheme = () => {
    const nextDark = !isDark;
    setIsDark(nextDark);
    const root = document.documentElement;
    if (nextDark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    try {
      localStorage.setItem("px_theme", nextDark ? "dark" : "light");
    } catch {
      // Safe ignore when storage is unavailable
    }
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to daylight theme" : "Switch to dark theme"}
      aria-pressed={isDark}
      title={isDark ? "Daylight mode (for bright halls)" : "Dark mode"}
      className={`inline-flex h-11 min-w-[44px] items-center justify-center gap-2 rounded-full border border-hairline bg-elevated px-3 text-xs font-medium text-ink-secondary transition hover:border-hairline-strong hover:text-ink active:scale-95 cursor-pointer ${className}`}
    >
      {mounted ? (
        isDark ? (
          <>
            <Sun className="h-4 w-4 text-accent-soft-text" aria-hidden="true" />
            <span className="hidden sm:inline">Daylight</span>
          </>
        ) : (
          <>
            <Moon className="h-4 w-4 text-accent" aria-hidden="true" />
            <span className="hidden sm:inline">Dark</span>
          </>
        )
      ) : (
        <Sun className="h-4 w-4 opacity-70" aria-hidden="true" />
      )}
    </button>
  );
}
