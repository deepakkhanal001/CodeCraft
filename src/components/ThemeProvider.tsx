"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { storageGet, storageSet } from "@/lib/storage";

type Theme = "light" | "dark";

function prefersDarkScheme(): boolean {
  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  } catch {
    return false;
  }
}

const ThemeContext = createContext<{
  theme: Theme;
  toggle: () => void;
}>({ theme: "light", toggle: () => {} });

export function useTheme() {
  return useContext(ThemeContext);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = storageGet("cssm-theme") as Theme | null;
    const systemPrefersDark = prefersDarkScheme();
    // Hydration guard: localStorage/matchMedia are only available on the
    // client, so the theme must be resolved once after mount. This is a
    // deliberate, exception-worthy case of syncing with an external system.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setTheme(stored || (systemPrefersDark ? "dark" : "light"));
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    document.documentElement.setAttribute("data-theme", theme);
    storageSet("cssm-theme", theme);
  }, [theme, mounted]);

  const toggle = () => setTheme((t) => (t === "light" ? "dark" : "light"));

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}
