// ============================================================
// CareerPilot AI — Theme Context
// ============================================================
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { readKey, writeKey, isString } from '../utils/storage';
import { STORAGE_KEYS } from '../data/constants';

type Theme = 'dark' | 'light';

interface ThemeContextValue {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => {
    // Read from settings in localStorage
    const raw = readKey(STORAGE_KEYS.settings, (v): v is Record<string, unknown> =>
      typeof v === 'object' && v !== null
    );
    const savedTheme = raw?.['theme'];
    if (savedTheme === 'dark' || savedTheme === 'light') return savedTheme;
    return 'dark';
  });

  useEffect(() => {
    applyTheme(theme);
    // Persist theme change to settings
    const rawSettings = readKey(STORAGE_KEYS.settings, (v): v is Record<string, unknown> =>
      typeof v === 'object' && v !== null && !Array.isArray(v)
    ) ?? {};
    writeKey(STORAGE_KEYS.settings, { ...rawSettings, theme });
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}

// standalone hook for components that read isString
export { isString };
