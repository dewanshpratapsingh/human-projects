import Reveal from '../Reveal/Reveal.jsx';
import Icon from '../Icon/Icon.jsx';
import styles from './Pillars.module.css';

export default function PillarCard({ icon, title, text, index }) {
  return (
    <Reveal as="article" className={styles.card} delay={index * 100}>
      <span className={styles.number}>0{index + 1}</span>
      <span className={styles.iconWrap}>
        <Icon name={icon} />
      </span>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardText}>{text}</p>
    </Reveal>
  );
}
