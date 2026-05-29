import styles from '../styles/Home.module.css';

export default function StatsCard({ icon, title, value, description }) {
  return (
    <div className={styles.statsCard}>
      <div className={styles.cardIcon}>{icon}</div>
      <div>
        <p className={styles.cardTitle}>{title}</p>
        <h3>{value}</h3>
        <p className={styles.cardNote}>{description}</p>
      </div>
    </div>
  );
}
