import Reveal from '../Reveal/Reveal.jsx';
import styles from './Section.module.css';

/** Shared section shell: anchor id, container width, optional eyebrow + title. */
export default function Section({ id, eyebrow, title, tone = 'default', children }) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone] ?? ''}`}>
      <div className={styles.container}>
        {(eyebrow || title) && (
          <Reveal className={styles.header}>
            {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
            {title && <h2 className={styles.title}>{title}</h2>}
          </Reveal>
        )}
        {children}
      </div>
    </section>
  );
}
