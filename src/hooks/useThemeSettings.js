import { useEffect, useState } from 'react';
import { content } from '../content.js';

const STORAGE_KEY = 'cv-theme';
export const ACCENTS = [
  { id: 'indigo', label: 'Indigo', color: '#4338ca' },
  { id: 'teal', label: 'Teal', color: '#0f766e' },
  { id: 'rose', label: 'Rose', color: '#be123c' },
  { id: 'amber', label: 'Amber', color: '#b45309' },
];

/**
 * Light/dark mode and accent color. The initial values are set by an inline script in
 * index.html before first paint; this hook only reads them and saves changes.
 */
export function useThemeSettings({ forceLight = false } = {}) {
  const root = document.documentElement;
  const [mode, setMode] = useState(() => (root.dataset.theme === 'dark' ? 'dark' : 'light'));
  // With the picker turned off (a real client site), the accent always comes from content.js.
  const [accent, setAccent] = useState(() =>
    content.theme.showThemePicker
      ? root.dataset.accent || content.theme.accent
      : content.theme.accent,
  );

  useEffect(() => {
    root.dataset.theme = forceLight ? 'light' : mode;
    root.dataset.accent = accent;
    if (forceLight) return;
    try {
      const saved = { mode, ...(content.theme.showThemePicker ? { accent } : {}) };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
    } catch {
      // Without localStorage the choice isn't saved, but the site still works.
    }
  }, [root, mode, accent, forceLight]);

  return {
    mode,
    toggleMode: () => setMode((current) => (current === 'dark' ? 'light' : 'dark')),
    accent,
    setAccent,
  };
}
