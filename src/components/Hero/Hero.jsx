import { hero } from '../../data/content.js';
import Button from '../Button/Button.jsx';
import HeroArt from '../HeroArt/HeroArt.jsx';
import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="top" className={styles.hero}>
      <div className={styles.glow} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <span className={styles.pulse} aria-hidden="true" />
            {hero.eyebrow}
          </span>

          <h1 className={styles.title}>
            {hero.titleLines.map((line, i) => (
              <span key={line} className={styles.line}>
                <span className={styles.lineInner} style={{ animationDelay: `${150 + i * 120}ms` }}>
                  {i === 1 ? <span className={styles.highlight}>{line}</span> : line}
                </span>
              </span>
            ))}
          </h1>

          <p className={styles.lead}>{hero.lead}</p>

          <div className={styles.actions}>
            <Button href={hero.primary.href}>{hero.primary.label}</Button>
            <Button href={hero.secondary.href} variant="ghost">
              {hero.secondary.label}
            </Button>
          </div>
        </div>

        <HeroArt cards={hero.art} className={styles.art} />
      </div>
    </section>
  );
}
