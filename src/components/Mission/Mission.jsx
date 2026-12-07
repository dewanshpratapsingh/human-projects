import { mission } from '../../data/content.js';
import Section from '../Section/Section.jsx';
import Reveal from '../Reveal/Reveal.jsx';
import styles from './Mission.module.css';

export default function Mission() {
  return (
    <Section id="mission" eyebrow={mission.eyebrow}>
      <div className={styles.grid}>
        <Reveal as="h2" className={styles.statement}>
          {mission.title}
        </Reveal>
        <div className={styles.body}>
          {mission.paragraphs.map((text, i) => (
            <Reveal as="p" key={text} delay={120 + i * 120}>
              {text}
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
