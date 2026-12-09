import { useTheme } from '../../hooks/useTheme.js';
import styles from './ThemeToggle.module.css';

/**
 * Light/dark switch. Its look follows <html data-theme> through CSS, so it is
 * correct from first paint; React state only feeds the accessible checked value.
 */
export default function ThemeToggle({ className = '' }) {
  const { theme, toggle } = useTheme();

  return (
    <button
      type="button"
      role="switch"
      aria-checked={theme === 'dark'}
      aria-label="Dark mode"
      className={`${styles.toggle} ${className}`}
      onClick={toggle}
    >
      <span className={styles.label}>light</span>
      <span className={styles.track} aria-hidden="true">
        <span className={styles.knob} />
      </span>
      <span className={styles.label}>dark</span>
    </button>
  );
}
