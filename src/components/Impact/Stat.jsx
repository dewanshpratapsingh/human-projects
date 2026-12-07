import { useInView } from '../../hooks/useInView.js';
import { useCountUp } from '../../hooks/useCountUp.js';
import styles from './Impact.module.css';

// 1000000 -> "1M", 12000 -> "12K", 50 -> "50"
const format = new Intl.NumberFormat('en', { notation: 'compact', maximumFractionDigits: 0 });

export default function Stat({ value, suffix, label, delay = 0 }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  const count = useCountUp(value, { start: inView });

  return (
    <div ref={ref} className={`${styles.stat} ${inView ? styles.visible : ''}`} style={{ transitionDelay: `${delay}ms` }}>
      <span className={styles.value}>
        {format.format(count)}
        <span className={styles.suffix}>{suffix}</span>
      </span>
      <span className={styles.label}>{label}</span>
    </div>
  );
}
