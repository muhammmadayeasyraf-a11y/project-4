import styles from '../styles/Home.module.css';

export default function HistoryList({ entries }) {
  if (!entries.length) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyCircle} />
        <div>
          <h3>Riwayat Hafalan Kosong</h3>
          <p>Tambahkan hafalan baru dan lihat catatan harianmu tumbuh secara bertahap.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.historyList}>
      {entries.map((entry) => (
        <article key={entry.id} className={styles.historyItem}>
          <div>
            <h4>{entry.surah}</h4>
            <p>Ayat: {entry.ayat}</p>
          </div>
          <span>{entry.date}</span>
        </article>
      ))}
    </div>
  );
}
