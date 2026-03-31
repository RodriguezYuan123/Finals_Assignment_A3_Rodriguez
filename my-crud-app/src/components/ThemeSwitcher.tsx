import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export default function ThemeSwitcher() {
  const context = useContext(ThemeContext);

  if (!context) {
    return null; /* Return null if used outside provider */
  }

  const { theme, setTheme } = context;

  return (
    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
      <label htmlFor="theme-select" style={{ fontSize: '0.875rem', fontWeight: 600 }}>Theme:</label>
      <select 
        id="theme-select"
        value={theme}
        onChange={(e) => setTheme(e.target.value as any)}
        style={{
          padding: '0.25rem 0.5rem',
          borderRadius: '4px',
          border: '1px solid var(--border-color)',
          background: 'var(--surface-color)',
          color: 'var(--text-color)',
          fontFamily: 'inherit',
          cursor: 'pointer'
        }}
      >
        <option value="light">Light</option>
        <option value="midnight">Midnight</option>
        <option value="emerald">Emerald</option>
        <option value="solarized">Solarized</option>
      </select>
    </div>
  );
}
