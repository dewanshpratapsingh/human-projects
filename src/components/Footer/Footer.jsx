import { nav, footer } from '../../data/content.js';
import Logo from '../Logo/Logo.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <Logo size={24} />
          <span>{nav.brand}</span>
        </div>
        <p className={styles.tagline}>{footer.tagline}</p>
        <p className={styles.copy}>&copy; {new Date().getFullYear()} {nav.brand}</p>
      </div>
    </footer>
  );
}
