import { pillars } from '../../data/content.js';
import Section from '../Section/Section.jsx';
import PillarCard from './PillarCard.jsx';
import styles from './Pillars.module.css';

export default function Pillars() {
  return (
    <Section id="pillars" eyebrow={pillars.eyebrow} title={pillars.title} tone="soft">
      <div className={styles.grid}>
        {pillars.items.map((item, i) => (
          <PillarCard key={item.title} {...item} index={i} />
        ))}
      </div>
    </Section>
  );
}
