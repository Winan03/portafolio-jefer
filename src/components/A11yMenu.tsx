"use client";

import { Eye, Accessibility } from "lucide-react";
import { useState, useEffect } from "react";

export function A11yMenu() {
  const [highContrast, setHighContrast] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const isHC = localStorage.getItem("high-contrast") === "true";
    setHighContrast(isHC);
    if (isHC) document.documentElement.classList.add("high-contrast");
  }, []);

  const toggleHighContrast = () => {
    const newState = !highContrast;
    setHighContrast(newState);
    localStorage.setItem("high-contrast", String(newState));
    if (newState) {
      document.documentElement.classList.add("high-contrast");
    } else {
      document.documentElement.classList.remove("high-contrast");
    }
  };

  if (!mounted) {
    return (
      <button className="p-2 border border-border bg-background text-foreground font-mono flex items-center gap-2 text-sm opacity-50 cursor-default">
        <Eye size={18} />
        <span className="hidden md:inline font-bold">ALTO CONTRASTE</span>
      </button>
    );
  }

  return (
    <button
      onClick={toggleHighContrast}
      className={`p-2 border transition-colors focus:outline-none focus:ring-2 focus:ring-primary flex items-center gap-2 text-sm font-mono ${
        highContrast ? "bg-primary text-primary-foreground border-primary" : "bg-background text-foreground border-border hover:bg-secondary"
      }`}
      aria-label="Alternar modo de alto contraste"
      title="Modo Alto Contraste"
    >
      <Eye size={18} />
      <span className="hidden md:inline font-bold">ALTO CONTRASTE</span>
    </button>
  );
}
