import { useState } from 'react';
import { FiMenu, FiSun, FiMoon, FiX } from 'react-icons/fi';
import styles from '../styles/Navbar.module.css';

export default function Navbar({ darkMode, setDarkMode }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className={styles.navbar}>
      <div className={styles.brandBar}>
        <div className={styles.brandBadge}>Quran Tracker</div>
        <nav className={styles.menu}>
          <a href="#home">Home</a>
          <a href="#progress">Progress</a>
          <a href="#target">Target Hafalan</a>
          <a href="#about">About</a>
        </nav>
      </div>

      <div className={styles.actions}>
        <button
          className={styles.modeButton}
          type="button"
          onClick={() => setDarkMode((prev) => !prev)}
          aria-label="Toggle dark mode"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>
        <button
          className={styles.menuButton}
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      <div className={`${styles.menuOverlay} ${mobileOpen ? styles.open : ''}`} onClick={handleNavClick} />
      <div className={`${styles.mobileMenu} ${mobileOpen ? styles.open : ''}`}>
        <a href="#home" onClick={handleNavClick}>Home</a>
        <a href="#progress" onClick={handleNavClick}>Progress</a>
        <a href="#target" onClick={handleNavClick}>Target Hafalan</a>
        <a href="#about" onClick={handleNavClick}>About</a>
      </div>
    </header>
  );
}
