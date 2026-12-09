import styles from './HeroLedger.module.css';

const DOTS = 14;

/**
 * Dark-theme counterpart of HeroArt: no graphics, only type, hairlines and
 * dots. Each focus area is a ledger row with a dotted leader and a dot
 * "scanner" that a light travels along.
 */
export default function HeroLedger({ ledger, rows = [], className = '' }) {
  return (
    <div className={`${styles.ledger} ${className}`} aria-hidden="true">
      <div className={styles.head}>
        <span>{ledger.title}</span>
        <span className={styles.status}>
          <i className={styles.statusDot} />
          {ledger.status}
        </span>
      </div>

      <ol className={styles.rows}>
        {rows.map((row, i) => (
          <li key={row.label} className={styles.row} style={{ '--i': i }}>
            <span className={styles.index}>{String(i + 1).padStart(2, '0')}</span>
            <span className={styles.key}>{row.label}</span>
            <span className={styles.leader} />
            <span className={styles.value}>{row.meta}</span>
            <span className={styles.scanner}>
              {Array.from({ length: DOTS }, (_, d) => (
                <b key={d} style={{ '--d': d }} />
              ))}
            </span>
          </li>
        ))}
      </ol>

      <div className={styles.foot}>
        <span>{ledger.footer[0]}</span>
        <span className={styles.rule} />
        <span>
          {ledger.footer[1]}
          <i className={styles.cursor} />
        </span>
      </div>
    </div>
  );
}
