import { useCallback, useEffect, useState } from 'react';
import { ArrowLeft, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { AnimationStage } from './components/AnimationStage';
import { AppLogo } from './components/AppLogo';
import { BoxView } from './components/BoxView';
import { GamesHubView } from './components/GamesHubView';
import { HomeView } from './components/HomeView';
import { MatchView } from './components/MatchView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { QuizView } from './components/QuizView';
import type { ProgressStats, ViewId } from './types';
import { stopSpeaking } from './utils/sound';

const STORAGE_KEY = 'kya_zikir_doa_progress_v1';

const DEFAULT_STATS: ProgressStats = {
  videoCompleted: false,
  quizBest: 0,
  matchBestCount: 0,
  boxOpenedCount: 0,
};

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('home');
  const [initialSceneIndex, setInitialSceneIndex] = useState<number>(0);
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem('kya_theme') === 'dark';
  });
  const [muted, setMuted] = useState<boolean>(false);
  const [stats, setStats] = useState<ProgressStats>(() => {
    if (typeof window === 'undefined') return DEFAULT_STATS;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? { ...DEFAULT_STATS, ...JSON.parse(saved) } : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem('kya_theme', darkMode ? 'dark' : 'light');
    } catch {
      // Ignore storage failures
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
    } catch {
      // Ignore storage failures
    }
  }, [stats]);

  const handleNavigate = useCallback((view: ViewId, sceneIdx?: number) => {
    stopSpeaking();
    if (typeof sceneIdx === 'number') {
      setInitialSceneIndex(sceneIdx);
    } else if (view === 'video') {
      setInitialSceneIndex(0);
    }
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleVideoComplete = useCallback(() => {
    setStats((prev) => (prev.videoCompleted ? prev : { ...prev, videoCompleted: true }));
  }, []);

  const handleQuizScore = useCallback((score: number) => {
    setStats((prev) => (score > prev.quizBest ? { ...prev, quizBest: score } : prev));
  }, []);

  const handleMatchProgress = useCallback((matchedCount: number) => {
    setStats((prev) => (matchedCount > prev.matchBestCount ? { ...prev, matchBestCount: matchedCount } : prev));
  }, []);

  const handleBoxProgress = useCallback((openedCount: number) => {
    setStats((prev) => (openedCount > prev.boxOpenedCount ? { ...prev, boxOpenedCount: openedCount } : prev));
  }, []);

  const handleToggleMute = () => {
    if (!muted) stopSpeaking();
    setMuted((m) => !m);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5EFE6] dark:bg-[#161917] text-rose-950 dark:text-rose-50 transition-colors">
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-4 sm:py-6 space-y-4">
        {/* App Logo + Sound/Theme/Install controls */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            {activeView !== 'home' ? (
              <button
                type="button"
                onClick={() => handleNavigate('home')}
                className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-bold rounded-xl bg-white dark:bg-[#2a101d] border border-pink-200 dark:border-rose-900/60 text-pink-700 dark:text-pink-300 hover:border-pink-400 cursor-pointer transition-colors shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Kembali ke Beranda</span>
              </button>
            ) : (
              <AppLogo />
            )}
          </div>

          <div className="flex items-center gap-2">
            <PWAInstallButton />

            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Nyalakan suara' : 'Matikan suara'}
              aria-pressed={muted}
              className="p-2 rounded-xl bg-white dark:bg-[#2a101d] border border-pink-200/80 dark:border-rose-900/60 text-rose-900 dark:text-rose-100 hover:border-pink-400 cursor-pointer transition-colors"
            >
              {muted ? <VolumeX className="w-4 h-4" aria-hidden="true" /> : <Volume2 className="w-4 h-4" aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label={darkMode ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'}
              aria-pressed={darkMode}
              className="p-2 rounded-xl bg-white dark:bg-[#2a101d] border border-pink-200/80 dark:border-rose-900/60 text-rose-900 dark:text-rose-100 hover:border-pink-400 cursor-pointer transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" aria-hidden="true" /> : <Moon className="w-4 h-4" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {activeView === 'home' && (
          <HomeView stats={stats} muted={muted} onOpenSection={handleNavigate} />
        )}
        {activeView === 'video' && (
          <AnimationStage
            muted={muted}
            initialSceneIndex={initialSceneIndex}
            onComplete={handleVideoComplete}
            onNavigate={handleNavigate}
          />
        )}
        {activeView === 'quiz' && (
          <QuizView
            muted={muted}
            onScoreUpdate={handleQuizScore}
            onNavigate={handleNavigate}
          />
        )}
        {activeView === 'games' && (
          <GamesHubView stats={stats} muted={muted} onNavigate={handleNavigate} />
        )}
        {activeView === 'match' && (
          <MatchView
            muted={muted}
            onProgressUpdate={handleMatchProgress}
            onNavigate={handleNavigate}
          />
        )}
        {activeView === 'box' && (
          <BoxView
            muted={muted}
            onOpenedChange={handleBoxProgress}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <OfflineIndicator />
    </div>
  );
}
