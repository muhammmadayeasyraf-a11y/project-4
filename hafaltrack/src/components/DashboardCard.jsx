import styles from '../styles/Home.module.css';

const calendarDays = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

export default function DashboardCard({ entries, totalAyat, weeklyTarget }) {
  const completedDays = Math.min(entries.length, calendarDays.length);

  return (
    <section className={styles.dashboardCard} id="target">
      <div className={styles.dashboardHeader}>
        <div>
          <p className={styles.smallLabel}>Target Hafalan Mingguan</p>
          <h3>Kelola ritme hafalanmu</h3>
        </div>
        <span>{totalAyat}/{weeklyTarget} ayat</span>
      </div>

      <div className={styles.calendarGrid}>
        {calendarDays.map((day, index) => (
          <div
            key={day}
            className={`${styles.calendarDay} ${index < completedDays ? styles.calendarActive : ''}`}
          >
            <span>{day}</span>
          </div>
        ))}
      </div>

      <div className={styles.dashboardFooter}>
        <p>Goal: konsisten membaca hafalan harian dan tetap terinspirasi.</p>
      </div>
    </section>
  );
}
