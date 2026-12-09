import { useState } from 'react';
import { nav } from '../../data/content.js';
import { useScrolled } from '../../hooks/useScrolled.js';
import Logo from '../Logo/Logo.jsx';
import ThemeToggle from '../ThemeToggle/ThemeToggle.jsx';
import styles from './Navbar.module.css';

export default function Navbar() {
  const scrolled = useScrolled();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav} aria-label="Main">
        <a href="#top" className={styles.brand} onClick={close} aria-label={`${nav.brand}, back to top`}>
          <Logo size={30} wordmark />
        </a>

        <ThemeToggle className={styles.theme} />

        <button
          type="button"
          className={`${styles.toggle} ${open ? styles.toggleOpen : ''}`}
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>

        <ul id="nav-links" className={`${styles.links} ${open ? styles.open : ''}`}>
          {nav.links.map((link) => (
            <li key={link.href}>
              <a href={link.href} className={styles.link} onClick={close}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a href={nav.cta.href} className={styles.cta} onClick={close}>
              {nav.cta.label}
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
