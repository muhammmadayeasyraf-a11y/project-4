import { useState } from 'react';
import { BsFillBookmarkStarFill } from 'react-icons/bs';
import { MdAddCircle } from 'react-icons/md';
import HistoryList from '../components/HistoryList';
import styles from '../styles/Home.module.css';

export default function Home({
  totalAyat,
  totalSurah,
  weeklyTarget,
  progressPercent,
  entries,
  recentEntries,
  onAddEntry,
  onTargetChange,
}) {
  const [surah, setSurah] = useState('');
  const [ayat, setAyat] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!surah.trim() || !ayat.trim()) return;
    onAddEntry({ surah: surah.trim(), ayat: Number(ayat) });
    setSurah('');
    setAyat('');
  };

  return (
    <section className={styles.homeSection} id="home">
      <div className={styles.heroPanel}>
        <div className={styles.heroContent}>
          <span className={styles.pill}>Quran Tracker Premium</span>
          <h1>Penghitung Hafalan Quran Modern untuk Perjalanan Iman</h1>
          <p>
            Pantau hafalan harianmu dengan dashboard elegan, progress bar intuitif, dan target mingguan.
            Lebih mudah, lebih fokus, lebih berkah.
          </p>
          <div className={styles.heroOptions}>
            <div className={styles.kpiCard}>
              <p>Total Ayat</p>
              <strong>{totalAyat}</strong>
            </div>
            <div className={styles.kpiCard}>
              <p>Progress</p>
              <strong>{progressPercent}%</strong>
            </div>
          </div>
        </div>
        <div className={styles.heroVisual}>
          <div className={styles.glassPanel}>
            <p className={styles.panelTitle}>Target Mingguan</p>
            <div className={styles.targetValue}>{weeklyTarget} Ayat</div>
            <div className={styles.panelMeta}>
              <BsFillBookmarkStarFill /> <span>Jaga konsistensi setiap hari</span>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.homeGrid}>
        <div className={styles.formCard}>
          <div className={styles.cardHeader}>
            <div>
              <p className={styles.cardLabel}>Tambah Hafalan</p>
              <h2>Catat surah dan ayat baru</h2>
            </div>
            <MdAddCircle className={styles.cardIcon} />
          </div>
          <form className={styles.entryForm} onSubmit={handleSubmit}>
            <label>
              Nama Surah
              <input
                value={surah}
                onChange={(event) => setSurah(event.target.value)}
                placeholder="Contoh: Al-Ikhlas"
              />
            </label>
            <label>
              Jumlah Ayat
              <input
                type="number"
                min="1"
                value={ayat}
                onChange={(event) => setAyat(event.target.value)}
                placeholder="Contoh: 4"
              />
            </label>
            <button type="submit" className={styles.buttonPrimary}>
              Tambah Hafalan
            </button>
          </form>

          <div className={styles.progressBlock}>
            <div className={styles.progressHeader}>
              <p>Progress Hafalan Mingguan</p>
              <span>{progressPercent}%</span>
            </div>
            <div className={styles.progressBar}>
              <div className={styles.progressFill} style={{ width: `${progressPercent}%` }} />
            </div>
          </div>
        </div>

        <div className={styles.statCards}>
          <div className={styles.summaryCard}>
            <p>Statistik Hafalan</p>
            <div>
              <strong>{totalSurah}</strong>
              <span>Surah dihafal</span>
            </div>
          </div>
          <div className={styles.summaryCard}>
            <p>Perkiraan kemajuan</p>
            <div>
              <strong>{progressPercent}%</strong>
              <span>Tercapai dari target</span>
            </div>
          </div>
          <div className={styles.summaryCard}>
            <p>Target mingguan</p>
            <div>
              <strong>{weeklyTarget}</strong>
              <span>Ayat</span>
            </div>
          </div>
          <div className={styles.targetInput}>
            <label>
              Atur Target Mingguan
              <input
                type="number"
                min="5"
                value={weeklyTarget}
                onChange={(event) => onTargetChange(event.target.value)}
              />
            </label>
          </div>
        </div>
      </div>

      <div className={styles.historyPanel}>
        <div className={styles.historyHeader}>
          <div>
            <p className={styles.sectionLabel}>Riwayat Hafalan</p>
            <h2>Catatan harian terbaru</h2>
          </div>
          <span>{entries.length} entri tersimpan</span>
        </div>
        <HistoryList entries={recentEntries} />
      </div>
    </section>
  );
}
