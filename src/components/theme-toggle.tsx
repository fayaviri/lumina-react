"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";

const STORAGE_KEY = "lumina-theme";

export function ThemeToggle() {
  // Starts "not mounted" so the first client render matches the server
  // (always Moon) — the real value is only read after mount, same fix as
  // useIsMobile. suppressHydrationWarning alone doesn't cover a child whose
  // element type changes (Sun vs Moon are different components).
  const [mounted, setMounted] = React.useState(false);
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const mql = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      setIsDark(stored ? stored === "dark" : mql.matches);
      setMounted(true);
    };
    sync();
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground"
      aria-label="Cambiar tema"
    >
      {mounted && isDark ? (
        <Sun className="size-4" />
      ) : (
        <Moon className="size-4" />
      )}
    </button>
  );
}
