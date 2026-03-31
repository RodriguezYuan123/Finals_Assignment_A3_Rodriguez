import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

export type Theme = "light" | "midnight" | "emerald" | "solarized";

export type ThemeContextType = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
};

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: ReactNode }) => {
  const [theme, setTheme] = useState<Theme>("light");

  // Allow body to be updated so that the whole page background respects the theme
  useEffect(() => {
    document.body.className = theme === 'light' ? '' : `theme-${theme}`;
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      <div className={theme === 'light' ? '' : `theme-${theme}`}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
