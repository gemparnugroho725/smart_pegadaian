import React, { useState, useEffect } from 'react';

const THEME_KEY = 'gps_theme';

export function useTheme() {
  const [theme, setTheme] = useState(() => localStorage.getItem(THEME_KEY) || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => setTheme(t => (t === 'dark' ? 'light' : 'dark'));

  return { theme, setTheme, toggleTheme };
}

export function ThemeSwitcher() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      style={{
        position: 'fixed',
        top: 24,
        right: 24,
        zIndex: 100,
        background: theme === 'dark' ? '#222' : '#fff',
        color: theme === 'dark' ? '#FFD700' : '#0B1120',
        border: '1px solid #FFD700',
        borderRadius: 24,
        padding: '8px 20px',
        fontWeight: 600,
        boxShadow: '0 2px 12px rgba(0,0,0,0.08)',
        cursor: 'pointer',
        transition: 'all 0.2s',
      }}
      aria-label="Toggle dark/light mode"
    >
      {theme === 'dark' ? '🌙 Night' : '☀️ Light'}
    </button>
  );
}
