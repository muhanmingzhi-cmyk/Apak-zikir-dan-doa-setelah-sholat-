import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, CheckCircle2, Gift, RotateCcw, Star, X, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/learningData';
import type { QuizQuestion, ViewId } from '../types';
import { playSound } from '../utils/sound';
import { KyaMascot } from './KyaMascot';

interface BoxViewProps {
  muted: boolean;
  onOpenedChange: (openedCount: number) => void;
  onNavigate: (view: ViewId) => void;
}

function shuffleOptions(q: QuizQuestion) {
  const mapped = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));
  for (let i = mapped.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mapped[i], mapped[j]] = [mapped[j], mapped[i]];
  }
  return mapped;
}

export function BoxView({ muted, onOpenedChange, onNavigate }: BoxViewProps) {
  const [openedBoxes, setOpenedBoxes] = useState<number[]>([]);
  const [activeBoxIdx, setActiveBoxIdx] = useState<number | null>(null);
  const [wrongAttempts, setWrongAttempts] = useState<number[]>([]);
  const [modalSolved, setModalSolved] = useState(false);

  const activeQuestion = activeBoxIdx !== null ? QUIZ_QUESTIONS[activeBoxIdx] : null;
  const activeOptions = useMemo(() => {
    if (!activeQuestion) return [];
    return shuffleOptions(activeQuestion);
  }, [activeQuestion]);

  const allOpened = openedBoxes.length === QUIZ_QUESTIONS.length;

  useEffect(() => {
    onOpenedChange(openedBoxes.length);
  }, [openedBoxes.length, onOpenedChange]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeBoxIdx !== null) {
        setActiveBoxIdx(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeBoxIdx]);

  const handleOpenBox = (idx: number) => {
    if (openedBoxes.includes(idx)) return;
    playSound('tap', muted);
    setActiveBoxIdx(idx);
    setWrongAttempts([]);
    setModalSolved(false);
  };

  const handleSelectOption = (optIdx: number, isCorrect: boolean) => {
    if (modalSolved || wrongAttempts.includes(optIdx) || activeBoxIdx === null) return;

    if (isCorrect) {
      setModalSolved(true);
      const nextOpened = [...openedBoxes, activeBoxIdx];
      setOpenedBoxes(nextOpened);
      playSound(nextOpened.length === QUIZ_QUESTIONS.length ? 'celebrate' : 'success', muted);
    } else {
      setWrongAttempts((prev) => [...prev, optIdx]);
      playSound('error', muted);
    }
  };

  const handleReset = () => {
    playSound('tap', muted);
    setOpenedBoxes([]);
    setActiveBoxIdx(null);
    setWrongAttempts([]);
    setModalSolved(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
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
            Buka Kotak Kejutan
          </h1>
          <p className="text-sm text-rose-900/75 dark:text-rose-200/75">
            Pilih nomor kotak, lalu jawab pertanyaannya untuk mendapatkan bintang!
          </p>
        </div>

        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-amber-700 dark:text-amber-300 tabular-nums">
          <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
          Kotak terbuka: {openedBoxes.length}/{QUIZ_QUESTIONS.length}
        </span>
      </div>

      {/* 8 Boxes Grid */}
      <div className="bg-white dark:bg-[#2a101d] border border-pink-200/80 dark:border-rose-900/60 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {QUIZ_QUESTIONS.map((_, idx) => {
            const isOpened = openedBoxes.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                disabled={isOpened}
                onClick={() => handleOpenBox(idx)}
                className={`aspect-square rounded-2xl border-2 flex flex-col items-center justify-center gap-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                  isOpened
                    ? 'bg-emerald-50 dark:bg-emerald-950/50 border-emerald-400 text-emerald-700 dark:text-emerald-200 cursor-default'
                    : 'bg-[#FFF0F7] dark:bg-[#200b15] border-pink-300 dark:border-rose-800 text-rose-800 dark:text-rose-100 hover:border-pink-500 hover:-translate-y-1 shadow-xs'
                }`}
              >
                {isOpened ? (
                  <>
                    <Star className="w-10 h-10 text-amber-500 fill-amber-400" aria-hidden="true" />
                    <span className="text-xs font-bold uppercase tracking-wide">Terbuka</span>
                  </>
                ) : (
                  <>
                    <Gift className="w-8 h-8 text-pink-500 dark:text-pink-300" aria-hidden="true" />
                    <span className="font-display text-3xl sm:text-4xl font-extrabold tabular-nums">
                      {idx + 1}
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {allOpened ? (
          <div className="bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4 animate-pop-in">
            <div className="flex items-center gap-4">
              <KyaMascot pose="celebrate" size="sm" />
              <div>
                <h2 className="font-display text-2xl font-extrabold text-emerald-900 dark:text-emerald-100">
                  Semua Kotak Terbuka!
                </h2>
                <p className="text-sm text-emerald-800 dark:text-emerald-200">
                  Hebat sekali! Kamu berhasil membuka seluruh 8 kotak kejutan.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-5 py-3 text-sm font-bold text-white bg-pink-600 hover:bg-pink-700 rounded-xl cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Main Lagi</span>
            </button>
          </div>
        ) : (
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-bold text-rose-800 dark:text-rose-100 bg-pink-100 dark:bg-rose-900/60 hover:bg-pink-200 dark:hover:bg-rose-800/70 rounded-xl cursor-pointer transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Tutup Semua Kotak</span>
            </button>
          </div>
        )}
      </div>

      {/* Accessible Question Modal */}
      {activeBoxIdx !== null && activeQuestion && (
        <div
          className="fixed inset-0 z-50 bg-rose-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="box-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveBoxIdx(null);
          }}
        >
          <div className="bg-white dark:bg-[#2a101d] border border-pink-200 dark:border-rose-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 shadow-xl animate-pop-in">
            <div className="flex items-center justify-between gap-4">
              <span className="text-sm font-bold text-pink-700 dark:text-pink-300 tabular-nums">
                Kotak Nomor {activeBoxIdx + 1}
              </span>
              <button
                type="button"
                onClick={() => setActiveBoxIdx(null)}
                aria-label="Tutup pertanyaan kotak"
                className="p-2 rounded-xl text-rose-700 dark:text-rose-200 hover:bg-pink-100 dark:hover:bg-rose-900/60 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h2
              id="box-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold text-rose-950 dark:text-rose-50 [text-wrap:balance]"
            >
              {activeQuestion.prompt}
            </h2>

            <div className="space-y-3">
              {activeOptions.map((opt, optIdx) => {
                const isWrong = wrongAttempts.includes(optIdx);
                const isRight = modalSolved && opt.isCorrect;

                return (
                  <button
                    key={optIdx}
                    type="button"
                    disabled={modalSolved || isWrong}
                    onClick={() => handleSelectOption(optIdx, opt.isCorrect)}
                    className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-bold text-base sm:text-lg flex items-center justify-between gap-3 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                      isRight
                        ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100'
                        : isWrong
                          ? 'bg-red-50 dark:bg-red-950/50 border-red-400 text-red-900 dark:text-red-200 opacity-75 animate-shake cursor-not-allowed'
                          : 'bg-[#FFF0F7] dark:bg-[#200b15] border-pink-200 dark:border-rose-900/60 text-rose-950 dark:text-rose-50 hover:border-pink-400'
                    }`}
                  >
                    <span>{opt.text}</span>
                    {isRight && (
                      <span className="inline-flex items-center gap-1 text-sm text-emerald-700 dark:text-emerald-300">
                        <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                        Benar
                      </span>
                    )}
                    {isWrong && (
                      <span className="inline-flex items-center gap-1 text-sm text-red-700 dark:text-red-300">
                        <XCircle className="w-5 h-5" aria-hidden="true" />
                        Coba lagi
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {modalSolved ? (
              <div className="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-sm font-medium text-emerald-900 dark:text-emerald-100">
                  {activeQuestion.explanation}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveBoxIdx(null)}
                  className="px-4 py-2.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shrink-0 cursor-pointer"
                >
                  Ambil Bintang ⭐
                </button>
              </div>
            ) : wrongAttempts.length > 0 ? (
              <p className="text-sm font-semibold text-amber-800 dark:text-amber-300 text-center">
                Belum tepat, ayo pilih jawaban lain!
              </p>
            ) : null}
          </div>
        </div>
      )}
    </div>
  );
}
