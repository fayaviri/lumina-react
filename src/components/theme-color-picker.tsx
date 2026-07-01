"use client";

import * as React from "react";
import { Palette } from "lucide-react";

import { cn } from "@/lib/utils";

const PRIMARY_PRESETS = [
  { name: "Neutral", value: "#171717" },
  { name: "Rojo", value: "#dc2626" },
  { name: "Naranja", value: "#ea580c" },
  { name: "Ámbar", value: "#d97706" },
  { name: "Amarillo", value: "#ca8a04" },
  { name: "Lima", value: "#65a30d" },
  { name: "Verde", value: "#16a34a" },
  { name: "Esmeralda", value: "#059669" },
  { name: "Verde azulado", value: "#0d9488" },
  { name: "Cian", value: "#0891b2" },
  { name: "Cielo", value: "#0284c7" },
  { name: "Azul", value: "#2563eb" },
  { name: "Índigo", value: "#4f46e5" },
  { name: "Violeta", value: "#7c3aed" },
  { name: "Púrpura", value: "#9333ea" },
  { name: "Fucsia", value: "#c026d3" },
  { name: "Rosa", value: "#db2777" },
  { name: "Carmín", value: "#e11d48" },
];

const STORAGE_KEY = "lumina-primary-color";

function applyPrimaryColor(hex: string) {
  const root = document.documentElement.style;
  root.setProperty("--primary", hex);
  root.setProperty("--primary-foreground", "#ffffff");
  root.setProperty("--sidebar-primary", hex);
  root.setProperty("--sidebar-primary-foreground", "#ffffff");
  root.setProperty("--ring", hex);
}

export function ThemeColorPicker() {
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<string | null>(() =>
    typeof window === "undefined"
      ? null
      : window.localStorage.getItem(STORAGE_KEY),
  );

  React.useEffect(() => {
    if (active) {
      applyPrimaryColor(active);
    }
    // Only run once on mount to sync the DOM with the persisted color.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function select(hex: string) {
    applyPrimaryColor(hex);
    window.localStorage.setItem(STORAGE_KEY, hex);
    setActive(hex);
    setOpen(false);
  }

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        className="flex size-9 items-center justify-center rounded-full text-muted-foreground hover:bg-accent hover:text-accent-foreground"
        aria-label="Color principal"
      >
        <Palette className="size-4" />
      </button>

      {open ? (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-50 mt-2 w-64 rounded-md border border-border bg-popover p-3 text-popover-foreground shadow-md">
            <p className="mb-2 text-xs font-medium text-muted-foreground">
              Color principal
            </p>
            <div className="flex flex-wrap gap-2">
              {PRIMARY_PRESETS.map((preset) => (
                <button
                  key={preset.name}
                  type="button"
                  title={preset.name}
                  onClick={() => select(preset.value)}
                  className={cn(
                    "size-6 rounded-full transition-shadow",
                    active === preset.value
                      ? "ring-2 ring-foreground ring-offset-2 ring-offset-popover"
                      : "hover:ring-2 hover:ring-border hover:ring-offset-2 hover:ring-offset-popover",
                  )}
                  style={{ backgroundColor: preset.value }}
                />
              ))}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
}
