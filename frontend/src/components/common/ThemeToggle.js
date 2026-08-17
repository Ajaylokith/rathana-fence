import React from 'react';
import { useTheme } from '../../store/themeStore';

/**
 * ThemeToggle
 * Animated pill toggle with 🌙 / ☀️ icons.
 * Designed to be placed as a fixed top-right floating button.
 */
export default function ThemeToggle() {
  const { isDark, toggle } = useTheme();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      style={{
        position: 'fixed',
        top: '16px',
        right: '16px',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        padding: '6px 16px',
        borderRadius: '999px',
        border: isDark ? '1px solid rgba(148,163,184,0.2)' : '1px solid rgba(0,0,0,0.1)',
        background: isDark
          ? 'rgba(30,41,59,0.85)'
          : 'rgba(255,255,255,0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
        boxShadow: isDark
          ? '0 4px 24px rgba(0,0,0,0.4)'
          : '0 4px 24px rgba(0,0,0,0.12)',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        outline: 'none',
        userSelect: 'none',
      }}
    >
      {/* Text only */}
      <span style={{
        fontSize: '13px',
        fontWeight: 600,
        letterSpacing: '0.03em',
        color: isDark ? '#e2e8f0' : '#1e293b',
        transition: 'color 0.3s ease',
        whiteSpace: 'nowrap',
      }}>
        {isDark ? 'Dark' : 'Light'}
      </span>
    </button>
  );
}
