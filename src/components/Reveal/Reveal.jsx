import { useInView } from '../../hooks/useInView.js';
import styles from './Reveal.module.css';

/**
 * Fades and lifts its children into place when scrolled into view.
 * `delay` (ms) staggers siblings; `as` picks the wrapper element.
 */
export default function Reveal({ as: Tag = 'div', delay = 0, className = '', children, ...rest }) {
  const [ref, inView] = useInView();

  return (
    <Tag
      ref={ref}
      className={`${styles.reveal} ${inView ? styles.visible : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
