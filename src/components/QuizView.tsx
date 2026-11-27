import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, Star, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/learningData';
import type { QuizQuestion, ViewId } from '../types';
import { playSound } from '../utils/sound';
import { KyaMascot } from './KyaMascot';

interface QuizViewProps {
  muted: boolean;
  onScoreUpdate: (score: number) => void;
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

interface PreparedQuestion {
  base: QuizQuestion;
  shuffledOptions: { text: string; isCorrect: boolean }[];
}

function prepareQuestions(): PreparedQuestion[] {
  return shuffleArray(QUIZ_QUESTIONS).map((q) => ({
    base: q,
    shuffledOptions: shuffleArray(
      q.options.map((text, idx) => ({
        text,
        isCorrect: idx === q.correctIndex,
      }))
    ),
  }));
}

export function QuizView({ muted, onScoreUpdate, onNavigate }: QuizViewProps) {
  const [questions, setQuestions] = useState<PreparedQuestion[]>(() => prepareQuestions());
  const [index, setIndex] = useState(0);
  const [stars, setStars] = useState(0);
  const [wrongIndices, setWrongIndices] = useState<number[]>([]);
  const [solved, setSolved] = useState(false);
  const [firstTryClean, setFirstTryClean] = useState(true);

  const isFinished = index >= questions.length;
  const current = !isFinished ? questions[index] : null;
  const optionLetters = useMemo(() => ['A', 'B', 'C'], []);

  useEffect(() => {
    onScoreUpdate(stars);
  }, [stars, onScoreUpdate]);

  const handleReset = () => {
    playSound('tap', muted);
    setQuestions(prepareQuestions());
    setIndex(0);
    setStars(0);
    setWrongIndices([]);
    setSolved(false);
    setFirstTryClean(true);
  };

  const handleAnswer = (optIdx: number, isCorrect: boolean) => {
    if (solved || wrongIndices.includes(optIdx)) return;

    if (isCorrect) {
      setSolved(true);
      const earnedStar = firstTryClean ? stars + 1 : stars;
      if (firstTryClean) {
        setStars(earnedStar);
      }
      playSound(index === questions.length - 1 ? 'celebrate' : 'success', muted);
    } else {
      setWrongIndices((prev) => [...prev, optIdx]);
      setFirstTryClean(false);
      playSound('error', muted);
    }
  };

  const handleNext = () => {
    playSound('tap', muted);
    setIndex((i) => i + 1);
    setWrongIndices([]);
    setSolved(false);
    setFirstTryClean(true);
  };

  if (isFinished) {
    return (
      <div className="max-w-2xl mx-auto bg-white dark:bg-[#2a101d] border border-rose-200/80 dark:border-rose-900/60 rounded-3xl p-8 sm:p-10 text-center space-y-6 shadow-sm animate-pop-in">
        <KyaMascot pose="celebrate" size="lg" />
        <div className="space-y-2">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-rose-950 dark:text-rose-50">
            Alhamdulillah, Kuis Selesai!
          </h1>
          <p className="text-lg text-rose-900/80 dark:text-rose-100/80">
            Bintang pertama kamu:{' '}
            <strong className="tabular-nums text-amber-600 dark:text-amber-300">
              {stars} dari {questions.length}
            </strong>
          </p>
        </div>

        <div className="flex justify-center gap-1.5" aria-label={`${stars} bintang diperoleh`}>
          {questions.map((_, i) => (
            <Star
              key={i}
              className={`w-7 h-7 ${
                i < stars
                  ? 'text-amber-500 fill-amber-400'
                  : 'text-rose-200 dark:text-rose-800'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 px-6 py-3.5 text-base font-bold text-white bg-rose-600 hover:bg-rose-700 rounded-2xl cursor-pointer transition-colors"
          >
            <RotateCcw className="w-5 h-5" aria-hidden="true" />
            <span>Main Lagi</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('match')}
            className="px-6 py-3.5 text-base font-bold text-rose-800 dark:text-rose-100 bg-rose-100 dark:bg-rose-900/60 hover:bg-rose-200 dark:hover:bg-rose-800/70 rounded-2xl cursor-pointer transition-colors"
          >
            Lanjut ke Cocokkan →
          </button>
        </div>
      </div>
    );
  }

  const progressPct = ((index + (solved ? 1 : 0)) / questions.length) * 100;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header status bar */}
      <div className="bg-white dark:bg-[#2a101d] border border-rose-200/80 dark:border-rose-900/60 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
          <span className="text-rose-900 dark:text-rose-100 tabular-nums">
            Soal {index + 1} dari {questions.length}
          </span>
          <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300 tabular-nums">
            <Star className="w-4 h-4 fill-amber-400 text-amber-500" aria-hidden="true" />
            Bintang: {stars}
          </span>
        </div>
        <div className="h-2.5 bg-rose-100 dark:bg-rose-950 rounded-full overflow-hidden">
          <div
            className="h-full bg-rose-600 dark:bg-rose-400 transition-all duration-300 rounded-full"
            style={{ width: `${progressPct}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      {current && (
        <div
          key={current.base.id}
          className="bg-white dark:bg-[#2a101d] border border-rose-200/80 dark:border-rose-900/60 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm animate-pop-in"
        >
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-rose-950 dark:text-rose-50 text-center [text-wrap:balance]">
            {current.base.prompt}
          </h1>

          <div className="grid grid-cols-1 gap-3.5">
            {current.shuffledOptions.map((opt, optIdx) => {
              const isWrong = wrongIndices.includes(optIdx);
              const isRight = solved && opt.isCorrect;

              return (
                <button
                  key={optIdx}
                  type="button"
                  disabled={solved || isWrong}
                  onClick={() => handleAnswer(optIdx, opt.isCorrect)}
                  className={`w-full text-left px-5 py-4 rounded-2xl border-2 font-semibold text-base sm:text-xl flex items-center justify-between gap-4 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 ${
                    isRight
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 border-emerald-500 text-emerald-900 dark:text-emerald-100'
                      : isWrong
                        ? 'bg-red-50 dark:bg-red-950/50 border-red-400 text-red-900 dark:text-red-200 opacity-75 animate-shake cursor-not-allowed'
                        : 'bg-rose-50/55 dark:bg-[#200b15] border-rose-200 dark:border-rose-900/60 text-rose-950 dark:text-rose-50 hover:border-rose-400 hover:bg-rose-100/70 dark:hover:bg-rose-950/60 disabled:cursor-default'
                  }`}
                >
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-extrabold shrink-0 ${
                        isRight
                          ? 'bg-emerald-600 text-white'
                          : isWrong
                            ? 'bg-red-600 text-white'
                            : 'bg-rose-200/80 dark:bg-rose-900 text-rose-900 dark:text-rose-100'
                      }`}
                    >
                      {optionLetters[optIdx]}
                    </span>
                    <span>{opt.text}</span>
                  </div>

                  {isRight && (
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-emerald-700 dark:text-emerald-300 shrink-0">
                      <CheckCircle2 className="w-5 h-5" aria-hidden="true" />
                      Benar
                    </span>
                  )}
                  {isWrong && (
                    <span className="inline-flex items-center gap-1 text-sm font-bold text-red-700 dark:text-red-300 shrink-0">
                      <XCircle className="w-5 h-5" aria-hidden="true" />
                      Coba lagi
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Feedback Area */}
          {solved ? (
            <div className="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-pop-in">
              <div className="space-y-1">
                <p className="font-display text-lg font-bold text-emerald-800 dark:text-emerald-200">
                  Benar! Hebat sekali!
                </p>
                <p className="text-sm text-emerald-900/85 dark:text-emerald-100/85">
                  {current.base.explanation}
                </p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="px-5 py-3 text-sm sm:text-base font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shrink-0 cursor-pointer transition-colors"
              >
                {index + 1 === questions.length ? 'Lihat Hasil →' : 'Soal Berikutnya →'}
              </button>
            </div>
          ) : wrongIndices.length > 0 ? (
            <div className="bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-2xl p-4 text-center text-sm sm:text-base font-semibold text-amber-900 dark:text-amber-200">
              Belum tepat, ayo pilih jawaban lainnya!
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
