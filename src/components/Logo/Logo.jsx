import styles from './Logo.module.css';

/** A small globe with an orbiting dot: the world, and people moving around it. */
export default function Logo({ size = 28 }) {
  return (
    <svg className={styles.logo} width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <circle cx="16" cy="16" r="14" fill="var(--color-primary)" />
      <circle cx="16" cy="16" r="5.5" fill="var(--color-accent)" />
      <g className={styles.orbit}>
        <circle cx="16" cy="4.5" r="2" fill="#fff" />
      </g>
    </svg>
  );
}
