import { nav, footer, contact } from '../../data/content.js';
import Logo from '../Logo/Logo.jsx';
import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <Logo size={24} wordmark className={styles.brand} />
        <p className={styles.tagline}>{footer.tagline}</p>
        <a href={`mailto:${contact.email}`} className={styles.email}>
          {contact.email}
        </a>
        {/* Year may differ between build time and visit time; that's expected */}
        <p className={styles.copy} suppressHydrationWarning>&copy; {new Date().getFullYear()} {nav.brand}</p>
      </div>
    </footer>
  );
}
