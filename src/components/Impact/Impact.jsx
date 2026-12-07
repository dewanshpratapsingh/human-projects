import { impact } from '../../data/content.js';
import Section from '../Section/Section.jsx';
import Reveal from '../Reveal/Reveal.jsx';
import Stat from './Stat.jsx';
import styles from './Impact.module.css';

export default function Impact() {
  return (
    <Section id="impact" eyebrow={impact.eyebrow} title={impact.title} tone="dark">
      <div className={styles.grid}>
        {impact.stats.map((stat, i) => (
          <Stat key={stat.label} {...stat} delay={i * 100} />
        ))}
      </div>
      <Reveal as="p" className={styles.note} delay={300}>
        {impact.note}
      </Reveal>
    </Section>
  );
}
