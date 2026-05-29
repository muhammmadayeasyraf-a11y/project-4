import styles from '../styles/Footer.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer} id="about">
      <div className={styles.footerCard}>
        <p className={styles.title}>Quran Tracker</p>
        <p className={styles.description}>
          Mencatat kemajuan hafalan Quran dengan desain modern, responsif, dan fitur yang
          mudah dikembangkan.
        </p>
        <span>Terus berkah dengan hafalan dan niat yang ikhlas.</span>
      </div>
      <div className={styles.bottomBar}>
        <p>© 2026 Quran Tracker. Semua hak dilindungi.</p>
        <p>Dibangun untuk perjalanan hafalan yang lebih elegan.</p>
      </div>
    </footer>
  );
}
