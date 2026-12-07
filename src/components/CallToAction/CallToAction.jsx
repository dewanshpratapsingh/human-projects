import { cta } from '../../data/content.js';
import Reveal from '../Reveal/Reveal.jsx';
import Button from '../Button/Button.jsx';
import styles from './CallToAction.module.css';

export default function CallToAction() {
  return (
    <section id="join" className={styles.wrap}>
      <Reveal className={styles.card}>
        <div className={styles.orb} aria-hidden="true" />
        <h2 className={styles.title}>{cta.title}</h2>
        <p className={styles.text}>{cta.text}</p>
        <div className={styles.actions}>
          <Button href={cta.primary.href} variant="light">
            {cta.primary.label}
          </Button>
          <a href={cta.secondary.href} className={styles.secondary}>
            {cta.secondary.label}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
