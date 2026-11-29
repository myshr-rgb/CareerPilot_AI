import { createContext, useContext, useLayoutEffect, type ReactNode } from 'react';

interface ThemeContextValue { theme: 'dark'; toggleTheme: () => void }
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({children}: {children: ReactNode}) {
  useLayoutEffect(() => { document.documentElement.setAttribute('data-theme', 'dark'); }, []);
  return <ThemeContext.Provider value={{theme: 'dark', toggleTheme: () => {}}}>{children}</ThemeContext.Provider>;
}
export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) return { theme: 'dark', toggleTheme: () => {} };
  return value;
}

