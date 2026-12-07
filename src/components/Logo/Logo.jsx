import { useId } from 'react';
import styles from './Logo.module.css';

/**
 * Human Projects mark: a lowercase "h" whose dot reads as a person's head.
 * Pass `wordmark` to render "humanprojects" beside it.
 */
export default function Logo({ size = 32, wordmark = false, className = '' }) {
  const id = useId();
  const bodyId = `${id}-body`;
  const dotId = `${id}-dot`;

  return (
    <span className={`${styles.logo} ${className}`}>
      <svg
        className={styles.mark}
        width={(size * 240) / 284}
        height={size}
        viewBox="0 0 240 284"
        role="img"
        aria-label={wordmark ? undefined : 'humanprojects'}
        aria-hidden={wordmark ? 'true' : undefined}
      >
        <defs>
          <linearGradient id={bodyId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--brand-violet)" />
            <stop offset="0.55" stopColor="var(--brand-indigo)" />
            <stop offset="1" stopColor="var(--brand-navy)" />
          </linearGradient>
          <linearGradient id={dotId} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="var(--brand-blue)" />
            <stop offset="1" stopColor="var(--brand-indigo)" />
          </linearGradient>
        </defs>
        <path
          fill={`url(#${bodyId})`}
          d="M0 18Q0 8 10 8H55Q75 8 75 28V113C93 104 113 100 133 100C193 100 238 142 238 200V279Q238 283 234 283H167Q163 283 163 279V212C163 185 147 168 119 168C94 168 75 186 75 212V245Q75 283 37 283H4Q0 283 0 279Z"
        />
        <circle className={styles.dot} cx="186" cy="42" r="41" fill={`url(#${dotId})`} />
      </svg>
      {wordmark && <span className={styles.wordmark}>humanprojects</span>}
    </span>
  );
}
