'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { THEME_CONFIG } from '@/lib/constants';
import type { ThemeContextValue } from '@/lib/types';

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/** Read persisted theme from localStorage, falling back to default on any error. */
function getStoredTheme(): 'dark' | 'light' {
  try {
    const stored = localStorage.getItem(THEME_CONFIG.storageKey);
    if (stored === 'dark' || stored === 'light') return stored;
  } catch {
    // localStorage unavailable (private browsing, storage full, SSR)
  }
  return THEME_CONFIG.defaultTheme;
}

/** Persist theme to localStorage, silently ignoring errors. */
function storeTheme(theme: 'dark' | 'light') {
  try {
    localStorage.setItem(THEME_CONFIG.storageKey, theme);
  } catch {
    // graceful fallback — in-memory only
  }
}

/** Apply or remove the `dark` class and theme-transition on <html>. */
function applyThemeToDOM(theme: 'dark' | 'light') {
  const root = document.documentElement;
  root.style.transition = `color ${THEME_CONFIG.transitionDuration}ms ease, background-color ${THEME_CONFIG.transitionDuration}ms ease`;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>(THEME_CONFIG.defaultTheme);

  // On mount, read persisted preference and sync DOM
  useEffect(() => {
    const stored = getStoredTheme();
    setTheme(stored);
    applyThemeToDOM(stored);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      storeTheme(next);
      applyThemeToDOM(next);
      return next;
    });
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
