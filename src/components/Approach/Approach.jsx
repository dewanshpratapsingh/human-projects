import { approach } from '../../data/content.js';
import { useInView } from '../../hooks/useInView.js';
import Section from '../Section/Section.jsx';
import Reveal from '../Reveal/Reveal.jsx';
import styles from './Approach.module.css';

export default function Approach() {
  const [ref, inView] = useInView({ threshold: 0.3 });

  return (
    <Section id="approach" eyebrow={approach.eyebrow} title={approach.title}>
      <ol ref={ref} className={`${styles.steps} ${inView ? styles.drawn : ''}`}>
        {approach.steps.map((step, i) => (
          <Reveal as="li" key={step.title} className={styles.step} delay={200 + i * 150}>
            <span className={styles.dot}>{i + 1}</span>
            <h3 className={styles.stepTitle}>{step.title}</h3>
            <p className={styles.stepText}>{step.text}</p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
