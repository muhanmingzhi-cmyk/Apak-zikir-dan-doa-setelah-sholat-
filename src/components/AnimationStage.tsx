import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ChevronLeft, ChevronRight, Sparkles, Volume2 } from 'lucide-react';
import { ADAB_LIST, DOA_PENDEK, STORY_SCENES, ZIKIR_LIST } from '../data/learningData';
import type { KyaPose, ViewId } from '../types';
import { playSound, speakText, stopSpeaking } from '../utils/sound';
import { KyaMascot } from './KyaMascot';

interface AnimationStageProps {
  muted: boolean;
  initialSceneIndex?: number;
  onComplete: () => void;
  onNavigate: (view: ViewId) => void;
}

const ADAB_POSE_MAP: Record<string, KyaPose> = {
  tertib: 'sit',
  lembut: 'quiet',
  menadah: 'pray',
  khusyuk: 'khusyuk',
};

const POSE_LABELS: Record<KyaPose, string> = {
  idle: 'Kya menyapamu',
  pray: 'Kya mengangkat kedua tangan untuk berdoa',
  zikir: 'Kya berzikir dengan tenang',
  celebrate: 'Kya bangga padamu!',
  quiet: 'Kya bersuara lembut, tidak berteriak',
  khusyuk: 'Kya berdoa dengan hati yang khusyuk',
  sit: 'Kya duduk tertib dan rapi',
};

export function AnimationStage({
  muted,
  initialSceneIndex = 0,
  onComplete,
  onNavigate,
}: AnimationStageProps) {
  const [sceneIndex, setSceneIndex] = useState(initialSceneIndex);
  const [selectedZikirIndex, setSelectedZikirIndex] = useState<number>(0);
  const [selectedAdabId, setSelectedAdabId] = useState<string | null>(null);
  const [tasbihCounts, setTasbihCounts] = useState<Record<string, number>>({});
  const [poseOverride, setPoseOverride] = useState<KyaPose | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    setSceneIndex(initialSceneIndex);
    setPoseOverride(null);
    setSelectedAdabId(null);
  }, [initialSceneIndex]);

  const currentScene = STORY_SCENES[sceneIndex];
  const activePose: KyaPose = poseOverride ?? currentScene.pose;

  useEffect(() => {
    if (sceneIndex === STORY_SCENES.length - 1) {
      onComplete();
    }
  }, [sceneIndex, onComplete]);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const speakWithAnimation = (text: string, poseForSpeech?: KyaPose) => {
    if (poseForSpeech) {
      setPoseOverride(poseForSpeech);
    }
    speakText(text, muted, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  const goToScene = (nextIdx: number) => {
    stopSpeaking();
    setIsSpeaking(false);
    setPoseOverride(null);
    setSelectedAdabId(null);
    playSound('tap', muted);
    const bounded = Math.max(0, Math.min(STORY_SCENES.length - 1, nextIdx));
    setSceneIndex(bounded);
  };

  const handleSpeakScene = () => {
    playSound('tap', muted);
    setPoseOverride(currentScene.pose);
    speakWithAnimation(currentScene.narration, currentScene.pose);
  };

  const handleTapAdab = (adabId: string, title: string, detail: string) => {
    playSound('tap', muted);
    setSelectedAdabId(adabId);
    const targetPose = ADAB_POSE_MAP[adabId] ?? 'idle';
    speakWithAnimation(`${title}. ${detail}`, targetPose);
  };

  const handleTapZikir = (idx: number) => {
    const item = ZIKIR_LIST[idx];
    setSelectedZikirIndex(idx);
    playSound('success', muted);
    setTasbihCounts((prev) => ({
      ...prev,
      [item.id]: (prev[item.id] || 0) + 1,
    }));
    speakWithAnimation(item.ttsText, 'zikir');
  };

  const handleTapDoa = () => {
    playSound('tap', muted);
    speakWithAnimation(
      `${DOA_PENDEK.latin} Artinya: ${DOA_PENDEK.meaning}`,
      'pray'
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="max-w-5xl mx-auto space-y-5">
        {/* Segmented Step Navigator */}
        <nav
          aria-label="Tahapan materi"
          className="bg-white dark:bg-[#2a101d] border border-pink-200/80 dark:border-rose-900/60 rounded-2xl p-2 grid grid-cols-2 sm:grid-cols-5 gap-1.5"
        >
          {STORY_SCENES.map((s, idx) => {
            const active = idx === sceneIndex;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => goToScene(idx)}
                className={`px-3 py-2.5 text-xs sm:text-sm font-bold rounded-xl transition-colors whitespace-nowrap truncate cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                  active
                    ? 'bg-pink-600 text-white shadow-xs'
                    : 'text-rose-900/75 dark:text-rose-100/75 hover:bg-pink-50 dark:hover:bg-rose-900/40'
                }`}
              >
                <span className="tabular-nums mr-1">{idx + 1}.</span>
                {s.shortTitle}
              </button>
            );
          })}
        </nav>

        {/* Main Manual Storyboard Stage */}
        <div className="bg-white dark:bg-[#2a101d] border border-pink-200/80 dark:border-rose-900/60 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Panel: Mascot */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center bg-[#FFF0F7] dark:bg-[#200b15] rounded-2xl p-6 border border-pink-100 dark:border-rose-900/50 min-h-[260px]">
              <KyaMascot pose={activePose} isSpeaking={isSpeaking} size="lg" />
              <p className="mt-3 text-xs font-semibold text-rose-700/85 dark:text-rose-300/85 text-center">
                {isSpeaking ? `Sedang berbicara · ${POSE_LABELS[activePose]}` : POSE_LABELS[activePose]}
              </p>
            </div>

            {/* Right Panel: Slide Content */}
            <div key={currentScene.id} className="lg:col-span-8 flex flex-col justify-between gap-5 animate-pop-in">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-rose-950 dark:text-rose-50">
                    {currentScene.title}
                  </h1>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={handleSpeakScene}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-bold rounded-xl cursor-pointer transition-colors ${
                        isSpeaking
                          ? 'bg-amber-400 text-rose-950 shadow-xs'
                          : 'bg-[#FEF9C3] dark:bg-amber-900/40 text-amber-900 dark:text-amber-200 hover:bg-[#FEF08A] dark:hover:bg-amber-800/50'
                      }`}
                    >
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      <span>{isSpeaking ? 'Sedang Membaca...' : 'Bacakan Suara'}</span>
                    </button>
                    <span className="text-xs font-bold text-purple-700 dark:text-purple-300 tabular-nums">
                      Slide {sceneIndex + 1} / {STORY_SCENES.length}
                    </span>
                  </div>
                </div>

                {sceneIndex === 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() =>
                        speakWithAnimation(
                          'Zikir artinya selalu mengingat Allah Subhanahu wa taala dengan ucapan yang baik setelah salat.',
                          'zikir'
                        )
                      }
                      className="text-left bg-[#FFE4F0]/70 dark:bg-rose-950/40 hover:bg-[#FFE4F0] rounded-2xl p-5 border border-pink-200/70 dark:border-rose-900/50 space-y-1.5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-lg font-bold text-pink-700 dark:text-pink-300">
                          Arti Zikir
                        </h2>
                        <Volume2 className="w-4 h-4 text-pink-600" aria-hidden="true" />
                      </div>
                      <p className="text-sm sm:text-base text-rose-950/80 dark:text-rose-100/85 leading-relaxed">
                        Zikir artinya selalu <strong>mengingat Allah Swt.</strong> dengan ucapan yang baik setelah salat.
                      </p>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        speakWithAnimation(
                          'Doa artinya meminta kebaikan dan bersyukur kepada Allah Subhanahu wa taala.',
                          'pray'
                        )
                      }
                      className="text-left bg-[#FEF9C3]/80 dark:bg-amber-950/35 hover:bg-[#FEF9C3] rounded-2xl p-5 border border-amber-200/70 dark:border-amber-900/50 space-y-1.5 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <h2 className="font-display text-lg font-bold text-amber-800 dark:text-amber-300">
                          Arti Doa
                        </h2>
                        <Volume2 className="w-4 h-4 text-amber-700" aria-hidden="true" />
                      </div>
                      <p className="text-sm sm:text-base text-rose-950/80 dark:text-rose-100/85 leading-relaxed">
                        Doa artinya <strong>meminta kebaikan</strong> dan <strong>bersyukur</strong> kepada Allah Swt.
                      </p>
                    </button>
                  </div>
                )}

                {sceneIndex === 1 && (
                  <div className="space-y-2.5">
                    <p className="text-sm font-medium text-rose-800/80 dark:text-rose-200/80">
                      Ketuk kartu adab di bawah ini untuk melihat gerakan Kya:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {ADAB_LIST.map((adab, i) => {
                        const isSelected = selectedAdabId === adab.id;
                        return (
                          <button
                            key={adab.id}
                            type="button"
                            onClick={() => handleTapAdab(adab.id, adab.title, adab.detail)}
                            className={`text-left border-2 rounded-2xl p-4 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                              isSelected
                                ? 'bg-[#FEF9C3]/85 dark:bg-amber-950/35 border-amber-400'
                                : 'bg-[#F3E8FF]/65 dark:bg-[#200b15] hover:bg-[#F3E8FF] dark:hover:bg-rose-950/60 border-purple-200/80 dark:border-rose-900/50'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-display text-base font-bold text-purple-900 dark:text-purple-200">
                                {i + 1}. {adab.title}
                              </span>
                              <Volume2 className="w-4 h-4 text-purple-500 shrink-0" aria-hidden="true" />
                            </div>
                            <p className="text-sm text-rose-950/75 dark:text-rose-100/75 mt-1 leading-snug">
                              {adab.detail}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {sceneIndex === 2 && (
                  <div className="space-y-3">
                    <p className="text-sm font-medium text-rose-800/80 dark:text-rose-200/80">
                      Ketuk kartu bacaan untuk mendengarkan suara dan melihat Kya berzikir:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {ZIKIR_LIST.map((z, idx) => {
                        const isSelected = idx === selectedZikirIndex;
                        const count = tasbihCounts[z.id] || 0;
                        return (
                          <button
                            key={z.id}
                            type="button"
                            onClick={() => handleTapZikir(idx)}
                            className={`text-left rounded-2xl p-4 border-2 transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500 ${
                              isSelected
                                ? 'bg-[#FEF9C3]/85 dark:bg-amber-950/35 border-amber-400'
                                : 'bg-[#F3E8FF]/45 dark:bg-[#200b15] border-purple-200/70 dark:border-rose-900/50 hover:border-pink-400'
                            }`}
                          >
                            <div className="flex items-center justify-between text-xs font-semibold text-purple-800/80 dark:text-purple-300/80">
                              <span>{z.category}</span>
                              <span className="tabular-nums">
                                {count > 0 ? `Dibaca ${count}×` : 'Ketuk untuk baca'}
                              </span>
                            </div>
                            <p className="font-arabic text-3xl text-pink-700 dark:text-pink-300 py-1.5 text-right">
                              {z.arabic}
                            </p>
                            <p className="font-display text-base font-bold text-rose-950 dark:text-rose-50">
                              {z.latin}
                            </p>
                            <p className="text-xs sm:text-sm text-rose-950/75 dark:text-rose-100/75">
                              {z.meaning}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {sceneIndex === 3 && (
                  <button
                    type="button"
                    onClick={handleTapDoa}
                    className="w-full text-center bg-[#FFE4F0]/55 dark:bg-[#200b15] hover:bg-[#FFE4F0]/85 border-2 border-pink-200/80 dark:border-rose-900/50 hover:border-pink-400 rounded-2xl p-6 space-y-4 cursor-pointer transition-colors"
                  >
                    <div className="flex items-center justify-center gap-2 text-xs font-bold text-pink-700 dark:text-pink-300">
                      <Volume2 className="w-4 h-4" aria-hidden="true" />
                      <span>Ketuk untuk dengarkan bacaan doa bersama Kya</span>
                    </div>
                    <p className="font-arabic text-2xl sm:text-4xl text-pink-700 dark:text-pink-300 leading-loose text-center">
                      {DOA_PENDEK.arabic}
                    </p>
                    <div className="space-y-1.5 text-center border-t border-pink-200/60 dark:border-rose-900/50 pt-4">
                      <p className="font-semibold text-sm sm:text-base text-rose-900 dark:text-rose-100 italic">
                        "{DOA_PENDEK.latin}"
                      </p>
                      <p className="text-sm text-rose-950/80 dark:text-rose-100/80">
                        <strong>Artinya:</strong> {DOA_PENDEK.meaning}
                      </p>
                    </div>
                  </button>
                )}

                {sceneIndex === 4 && (
                  <div className="space-y-4">
                    <div className="bg-[#F3E8FF]/75 dark:bg-purple-950/35 border border-purple-200 dark:border-purple-900/60 rounded-2xl p-5 space-y-2">
                      <p className="font-display text-lg font-bold text-purple-900 dark:text-purple-200">
                        Hebat! Kamu sudah menyelesaikan materi bersama Kya.
                      </p>
                      <ul className="text-sm sm:text-base text-rose-950/80 dark:text-rose-100/85 space-y-1 list-disc list-inside">
                        <li>Biasakan berzikir dan berdoa setiap selesai salat fardu.</li>
                        <li>Ucapkan rasa syukur dan harapan baik kepada Allah Swt.</li>
                        <li>Sekarang, ayo uji pemahamanmu melalui kuis dan permainan!</li>
                      </ul>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          playSound('tap', muted);
                          onNavigate('quiz');
                        }}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-bold text-white bg-pink-600 hover:bg-pink-700 rounded-xl cursor-pointer transition-colors"
                      >
                        <Sparkles className="w-4 h-4" aria-hidden="true" />
                        <span>Main Kuis</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          playSound('tap', muted);
                          onNavigate('games');
                        }}
                        className="inline-flex items-center gap-2 px-5 py-3 text-sm sm:text-base font-bold text-purple-900 dark:text-purple-100 bg-[#F3E8FF] dark:bg-purple-900/60 hover:bg-[#E9D5FF] dark:hover:bg-purple-800/70 rounded-xl cursor-pointer transition-colors"
                      >
                        <span>Main Permainan</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Narration Box */}
              <div className="bg-[#FEF9C3]/65 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/40 rounded-2xl px-4 py-3 text-sm text-rose-950/85 dark:text-rose-100/90 leading-relaxed">
                {currentScene.narration}
              </div>
            </div>
          </div>

          {/* Manual Slide Controls Footer */}
          <div className="pt-4 border-t border-pink-100 dark:border-rose-900/50 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => goToScene(sceneIndex - 1)}
              disabled={sceneIndex === 0}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-bold rounded-xl bg-pink-100 dark:bg-rose-900/50 text-rose-900 dark:text-rose-100 hover:bg-pink-200 dark:hover:bg-rose-800/60 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Sebelumnya</span>
            </button>

            <button
              type="button"
              onClick={() => goToScene(sceneIndex + 1)}
              disabled={sceneIndex === STORY_SCENES.length - 1}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-bold rounded-xl bg-pink-600 hover:bg-pink-700 text-white disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </MotionConfig>
  );
}
