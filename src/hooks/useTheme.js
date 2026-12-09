import { useCallback, useEffect, useState } from 'react';
import { flushSync } from 'react-dom';

const STORAGE_KEY = 'hp-theme';
const THEME_COLORS = { light: '#4f3ce0', dark: '#040a07' };

const readTheme = () => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light');

/**
 * Current theme plus a toggle. The initial theme is applied before paint by
 * the inline script in index.html; this hook only reads and changes it.
 * Switching plays a circular reveal from the click point where supported.
 */
export function useTheme() {
  // 'light' on the server and first client render, so hydration matches.
  const [theme, setTheme] = useState('light');

  useEffect(() => setTheme(readTheme()), []);

  const toggle = useCallback((event) => {
    const next = readTheme() === 'dark' ? 'light' : 'dark';

    const apply = () => {
      document.documentElement.dataset.theme = next;
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLORS[next]);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* storage unavailable: theme still applies for this visit */
      }
      setTheme(next);
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!document.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    const x = event?.clientX ?? window.innerWidth / 2;
    const y = event?.clientY ?? 0;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    const transition = document.startViewTransition(() => flushSync(apply));
    transition.ready.then(() => {
      document.documentElement.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 750, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    });
  }, []);

  return { theme, toggle };
}
