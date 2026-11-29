import { createContext, useContext, useLayoutEffect, type ReactNode } from 'react';
import { useAppContext } from './AppContext';

interface ThemeContextValue { theme: 'dark' | 'light'; toggleTheme: () => void }
const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({children}: {children: ReactNode}) {
  const { state, dispatch } = useAppContext();
  const theme = state.settings.theme;
  useLayoutEffect(() => { document.documentElement.setAttribute('data-theme', theme); }, [theme]);
  return <ThemeContext.Provider value={{theme, toggleTheme:() => dispatch({type:'TOGGLE_THEME'})}}>{children}</ThemeContext.Provider>;
}
export function useTheme(): ThemeContextValue {
  const value = useContext(ThemeContext);
  if (!value) throw new Error('ThemeProvider required');
  return value;
}
