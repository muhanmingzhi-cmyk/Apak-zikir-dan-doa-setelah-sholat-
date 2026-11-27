import { useEffect, useState } from 'react';
import { ArrowLeft, Check, RotateCcw } from 'lucide-react';
import { MATCH_PAIRS } from '../data/learningData';
import type { MatchPair, ViewId } from '../types';
import { playSound } from '../utils/sound';
import { KyaMascot } from './KyaMascot';

interface MatchViewProps {
  muted: boolean;
  onProgressUpdate: (matchedCount: number) => void;
  onNavigate: (view: ViewId) => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function MatchView({ muted, onProgressUpdate, onNavigate }: MatchViewProps) {
  const [leftItems] = useState<MatchPair[]>(() => MATCH_PAIRS);
  const [rightItems, setRightItems] = useState<MatchPair[]>(() => shuffleArray(MATCH_PAIRS));
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongPairKey, setWrongPairKey] = useState<string | null>(null);
  const [attempts, setAttempts] = useState(0);
  const [feedback, setFeedback] = useState('Pilih satu istilah di kiri, lalu pasangkan dengan arti atau bacaan di kanan.');

  const allMatched = matchedIds.length === MATCH_PAIRS.length;

  useEffect(() => {
    onProgressUpdate(matchedIds.length);
  }, [matchedIds.length, onProgressUpdate]);

  const handleReset = () => {
    playSound('tap', muted);
    setRightItems(shuffleArray(MATCH_PAIRS));
    setSelectedLeftId(null);
    setMatchedIds([]);
    setWrongPairKey(null);
    setAttempts(0);
    setFeedback('Pilih satu istilah di kiri, lalu pasangkan dengan arti atau bacaan di kanan.');
  };

  const handleSelectLeft = (id: string) => {
    if (matchedIds.includes(id)) return;
    playSound('tap', muted);
    setSelectedLeftId(id);
    setWrongPairKey(null);
    const chosen = leftItems.find((item) => item.id === id);
    if (chosen) {
      setFeedback(`Terpilih "${chosen.left}". Sekarang pilih pasangannya di sebelah kanan.`);
    }
  };

  const handleSelectRight = (rightItem: MatchPair) => {
    if (matchedIds.includes(rightItem.id)) return;
    if (!selectedLeftId) {
      playSound('error', muted);
      setFeedback('Pilih salah satu kartu di kolom kiri terlebih dahulu ya.');
      return;
    }

    setAttempts((a) => a + 1);

    if (selectedLeftId === rightItem.id) {
      const nextMatched = [...matchedIds, rightItem.id];
      setMatchedIds(nextMatched);
      setSelectedLeftId(null);
      setWrongPairKey(null);

      if (nextMatched.length === MATCH_PAIRS.length) {
        playSound('celebrate', muted);
        setFeedback('Alhamdulillah! Semua pasangan sudah cocok dengan tepat!');
      } else {
        playSound('success', muted);
        setFeedback(`Benar! "${rightItem.left}" pasangannya adalah "${rightItem.right}".`);
      }
    } else {
      playSound('error', muted);
      setWrongPairKey(rightItem.id);
      setFeedback('Belum cocok, coba periksa lagi pasangannya ya!');
      window.setTimeout(() => setWrongPairKey(null), 450);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header status */}
      <div className="bg-white dark:bg-[#2a101d] border border-pink-200/80 dark:border-rose-900/60 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => onNavigate('games')}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-700 dark:text-purple-300 hover:underline cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Pilih Permainan Lain</span>
          </button>
          <h1 className="font-display text-xl sm:text-2xl font-extrabold text-rose-950 dark:text-rose-50">
            Cocokkan Istilah dan Bacaan
          </h1>
          <p className="text-sm text-rose-900/75 dark:text-rose-200/75">{feedback}</p>
        </div>

        <div className="flex items-center gap-4 text-sm font-bold tabular-nums">
          <span className="text-emerald-700 dark:text-emerald-300">
            Pasangan: {matchedIds.length}/{MATCH_PAIRS.length}
          </span>
          <span className="text-rose-700/80 dark:text-rose-300/80">Percobaan: {attempts}</span>
        </div>
      </div>

      {/* Matching Board */}
      <div className="bg-white dark:bg-[#2a101d] border border-rose-200/80 dark:border-rose-900/60 rounded-3xl p-5 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {/* Left Column */}
          <div className="space-y-3">
            <h2 className="font-display text-base font-bold text-rose-800 dark:text-rose-200 px-1">
              1. Pilih Istilah
            </h2>
            {leftItems.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedLeftId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectLeft(item.id)}
                  className={`w-full px-5 py-4 rounded-2xl border-2 font-bold text-base sm:text-lg flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                    isMatched
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-900 dark:text-emerald-200 opacity-80 cursor-default'
                      : isSelected
                        ? 'bg-amber-50 dark:bg-amber-950/50 border-amber-500 text-amber-950 dark:text-amber-100 shadow-sm'
                        : 'bg-rose-50/55 dark:bg-[#200b15] border-rose-200 dark:border-rose-900/60 text-rose-950 dark:text-rose-50 hover:border-rose-400'
                  }`}
                >
                  <span>{item.left}</span>
                  {isMatched ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Cocok
                    </span>
                  ) : isSelected ? (
                    <span className="text-xs font-bold text-amber-700 dark:text-amber-300">
                      Dipilih
                    </span>
                  ) : null}
                </button>
              );
            })}
          </div>

          {/* Right Column */}
          <div className="space-y-3">
            <h2 className="font-display text-base font-bold text-rose-800 dark:text-rose-200 px-1">
              2. Pilih Pasangan Arti / Bacaan
            </h2>
            {rightItems.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isWrong = wrongPairKey === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleSelectRight(item)}
                  className={`w-full px-5 py-4 rounded-2xl border-2 font-bold text-base sm:text-lg flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                    isMatched
                      ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-900 dark:text-emerald-200 opacity-80 cursor-default'
                      : isWrong
                        ? 'bg-red-50 dark:bg-red-950/50 border-red-400 text-red-900 dark:text-red-200 animate-shake'
                        : 'bg-rose-50/55 dark:bg-[#200b15] border-rose-200 dark:border-rose-900/60 text-rose-950 dark:text-rose-50 hover:border-rose-400'
                  }`}
                >
                  <span>{item.right}</span>
                  {isMatched && (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
                      <Check className="w-4 h-4" aria-hidden="true" />
                      Cocok
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Completion Banner or Replay */}
        {allMatched ? (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-5 animate-pop-in">
            <div className="flex items-center gap-4">
              <KyaMascot pose="celebrate" size="sm" />
              <div>
                <h3 className="font-display text-2xl font-extrabold text-emerald-900 dark:text-emerald-100">
                  Semua Pasangan Cocok!
                </h3>
                <p className="text-sm text-emerald-800 dark:text-emerald-200">
                  Kamu menyelesaikannya dalam {attempts} kali percobaan.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-xl cursor-pointer transition-colors"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Main Lagi</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('box')}
                className="px-5 py-3 text-sm font-bold text-rose-800 dark:text-rose-100 bg-rose-100 dark:bg-rose-900/60 hover:bg-rose-200 dark:hover:bg-rose-800/70 rounded-xl cursor-pointer transition-colors"
              >
                Buka Kotak →
              </button>
            </div>
          </div>
        ) : (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-rose-800 dark:text-rose-100 bg-rose-100 dark:bg-rose-900/60 hover:bg-rose-200 dark:hover:bg-rose-800/70 rounded-xl cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Acak Ulang</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
