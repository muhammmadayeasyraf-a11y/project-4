import { useEffect, useMemo, useState } from 'react';
import { FiSun, FiMoon } from 'react-icons/fi';
import { BsClipboardPlus } from 'react-icons/bs';
import { MdSchedule, MdInsertChart, MdOutlineCalendarToday } from 'react-icons/md';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HistoryList from './components/HistoryList';
import StatsCard from './components/StatsCard';
import DashboardCard from './components/DashboardCard';
import Home from './pages/Home';
import styles from './styles/App.module.css';

const storageKey = 'hafaltrack-data-v1';

const initialEntries = [
  { id: 1, surah: 'Al-Fatihah', ayat: 7, date: '2026-05-20' },
  { id: 2, surah: 'Al-Baqarah', ayat: 3, date: '2026-05-22' },
];

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    if (typeof window === 'undefined') return false;
    const stored = window.localStorage.getItem('hafaltrack-theme-v1');
    if (stored) return stored === 'dark';
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
  });
  const [entries, setEntries] = useState([]);
  const [weeklyTarget, setWeeklyTarget] = useState(25);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      try {
        const payload = JSON.parse(saved);
        setEntries(payload.entries ?? []);
        setWeeklyTarget(payload.weeklyTarget ?? 25);
      } catch {
        setEntries(initialEntries);
      }
    } else {
      setEntries(initialEntries);
    }
    const timer = window.setTimeout(() => setLoading(false), 600);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        storageKey,
        JSON.stringify({ entries, weeklyTarget })
      );
    }
  }, [entries, weeklyTarget, loading]);

  useEffect(() => {
    window.localStorage.setItem('hafaltrack-theme-v1', darkMode ? 'dark' : 'light');
  }, [darkMode]);

  const totalAyat = useMemo(
    () => entries.reduce((sum, entry) => sum + Number(entry.ayat || 0), 0),
    [entries]
  );

  const totalSurah = useMemo(() => new Set(entries.map((entry) => entry.surah)).size, [entries]);
  const progressPercent = Math.min(Math.round((totalAyat / weeklyTarget) * 100), 100);
  const recentEntries = entries.slice(-5).reverse();

  const handleAddEntry = (entry) => {
    setEntries((prev) => [
      ...prev,
      { ...entry, id: Date.now(), date: new Date().toISOString().slice(0, 10) },
    ]);
  };

  const handleTargetChange = (value) => {
    setWeeklyTarget(Number(value));
  };

  if (loading) {
    return (
      <div className={styles.loadingPage}>
        <div className={styles.spinner} />
        <p>Memuat Quran Tracker ...</p>
      </div>
    );
  }

  return (
    <div className={`${styles.app} ${darkMode ? styles.dark : ''}`}>
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />
      <main className={styles.main}>
        <Home
          totalAyat={totalAyat}
          totalSurah={totalSurah}
          weeklyTarget={weeklyTarget}
          progressPercent={progressPercent}
          entries={entries}
          recentEntries={recentEntries}
          onAddEntry={handleAddEntry}
          onTargetChange={handleTargetChange}
        />

        <section className={styles.dashboardSection} id="progress">
          <div className={styles.sectionHeader}>
            <div>
              <p className={styles.subtitle}>Dashboard Hafalan</p>
              <h2>Statistik dan tujuan harian</h2>
            </div>
            <div className={styles.tagBadge}>
              <MdOutlineCalendarToday /> Minggu ini
            </div>
          </div>

          <div className={styles.gridCards}>
            <StatsCard
              icon={<MdInsertChart />}
              title="Total Surah"
              value={totalSurah}
              description="Surah yang sudah dicatat"
            />
            <StatsCard
              icon={<MdSchedule />}
              title="Total Ayat"
              value={totalAyat}
              description="Jumlah ayat hafalan saat ini"
            />
            <StatsCard
              icon={<BsClipboardPlus />}
              title="Progress"
              value={`${progressPercent}%`}
              description="Menuju target mingguan"
            />
          </div>

          <DashboardCard entries={entries} totalAyat={totalAyat} weeklyTarget={weeklyTarget} />
        </section>
      </main>
      <Footer />
    </div>
  );
}
