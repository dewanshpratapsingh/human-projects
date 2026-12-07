import styles from './Button.module.css';

/** Link styled as a button. `variant`: primary | ghost | light. */
export default function Button({ href, variant = 'primary', children, ...rest }) {
  return (
    <a href={href} className={`${styles.button} ${styles[variant]}`} {...rest}>
      <span>{children}</span>
      <svg className={styles.arrow} viewBox="0 0 16 16" aria-hidden="true">
        <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </a>
  );
}
