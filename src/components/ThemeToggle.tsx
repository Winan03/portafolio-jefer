"use client";

import { useTheme } from "@/components/providers";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <button className="p-2 border border-border bg-background text-foreground font-mono flex items-center gap-2 text-sm opacity-50 cursor-default">
        <Moon size={18} />
        <span className="hidden md:inline">THEME</span>
      </button>
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="p-2 border border-border bg-background text-foreground hover:bg-secondary transition-colors focus:outline-none focus:ring-2 focus:ring-primary font-mono flex items-center gap-2 text-sm"
      aria-label="Alternar modo claro/oscuro"
    >
      {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      <span className="hidden md:inline">THEME</span>
    </button>
  );
}
