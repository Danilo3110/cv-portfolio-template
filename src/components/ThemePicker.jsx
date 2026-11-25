import { useEffect, useRef, useState } from 'react';
import { Palette } from 'lucide-react';
import { ACCENTS } from '../hooks/useThemeSettings.js';

/** Demo-only accent picker. Turn it off for a client with theme.showThemePicker in content.js. */
export default function ThemePicker({ accent, onChange }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => !rootRef.current.contains(event.target) && setOpen(false);
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div className="theme-picker" ref={rootRef}>
      {open && (
        <div className="theme-picker__panel" id="theme-picker-panel">
          <p className="theme-picker__title">Accent color</p>
          <div className="theme-picker__swatches" role="radiogroup" aria-label="Accent color">
            {ACCENTS.map((option) => (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={accent === option.id}
                aria-label={option.label}
                title={option.label}
                style={{ '--swatch': option.color }}
                onClick={() => onChange(option.id)}
              />
            ))}
          </div>
          <p className="theme-picker__note">Demo only. Each client gets their own colors.</p>
        </div>
      )}
      <button
        type="button"
        className="theme-picker__toggle"
        aria-expanded={open}
        aria-controls="theme-picker-panel"
        onClick={() => setOpen((value) => !value)}
      >
        <Palette size={18} aria-hidden="true" />
        Customize
      </button>
    </div>
  );
}
