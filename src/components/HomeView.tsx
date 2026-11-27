import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Star } from 'lucide-react';
import type { KyaPose, ProgressStats, ViewId } from '../types';
import { playSound, speakText, stopSpeaking } from '../utils/sound';
import { KyaMascot, type KyaReaction } from './KyaMascot';
import {
  BacaanIllustration,
  DoaIllustration,
  KuisIllustration,
  PermainanIllustration,
  ZikirIllustration,
} from './RadialIllustrations';

interface HomeViewProps {
  stats: ProgressStats;
  muted: boolean;
  onOpenSection: (view: ViewId, initialScene?: number) => void;
}

interface RadialOption {
  id: Exclude<KyaReaction, 'none'>;
  label: string;
  angleDeg: number;
  targetView: ViewId;
  initialScene?: number;
  pose: KyaPose;
  caption: string;
  discStyle: string;
  illustration: React.ReactNode;
}

const RADIAL_OPTIONS: RadialOption[] = [
  {
    id: 'zikir',
    label: 'Zikir',
    angleDeg: -90,
    targetView: 'video',
    initialScene: 2,
    pose: 'zikir',
    caption: 'Yuk membaca zikir bersama Kya!',
    discStyle:
      'bg-gradient-to-b from-[#FAF5F0] to-[#EAE0D5] dark:from-[#3d2e35] dark:to-[#2b1e24] border-[#D7C4C8] dark:border-pink-400/60 ring-4 ring-[#EAE0D5]/70 dark:ring-rose-900/50',
    illustration: <ZikirIllustration className="w-11 h-11 sm:w-14 sm:h-14" />,
  },
  {
    id: 'doa',
    label: 'Doa',
    angleDeg: -18,
    targetView: 'video',
    initialScene: 3,
    pose: 'pray',
    caption: 'Ayo angkat tangan untuk berdoa!',
    discStyle:
      'bg-gradient-to-b from-[#F5E6CC] to-[#E2C8A0] dark:from-[#473322] dark:to-[#332316] border-[#9C7248] dark:border-amber-500/70 ring-4 ring-[#C8A173]/60 dark:ring-amber-900/40',
    illustration: <DoaIllustration className="w-11 h-11 sm:w-14 sm:h-14" />,
  },
  {
    id: 'bacaan',
    label: 'Belajar Bacaan',
    angleDeg: 54,
    targetView: 'video',
    initialScene: 0,
    pose: 'idle',
    caption: 'Mari belajar bacaan dan adabnya!',
    discStyle:
      'bg-gradient-to-b from-[#E6CEAC] to-[#CEAD82] dark:from-[#3e2b20] dark:to-[#2b1c14] border-[#6D4C3D] dark:border-amber-600/70 ring-4 ring-[#8D6E63]/40 dark:ring-amber-900/40',
    illustration: <BacaanIllustration className="w-10 h-10 sm:w-12 sm:h-12" />,
  },
  {
    id: 'kuis',
    label: 'Kuis',
    angleDeg: 126,
    targetView: 'quiz',
    pose: 'celebrate',
    caption: 'Siap menjawab kuis seru!',
    discStyle:
      'bg-gradient-to-b from-[#FFFFFF] to-[#EAEFF2] dark:from-[#2f2b36] dark:to-[#221f28] border-[#CFD8DC] dark:border-purple-400/60 ring-4 ring-[#CFD8DC]/60 dark:ring-purple-900/40',
    illustration: <KuisIllustration className="w-11 h-11 sm:w-14 sm:h-14" />,
  },
  {
    id: 'permainan',
    label: 'Permainan',
    angleDeg: 198,
    targetView: 'games',
    pose: 'celebrate',
    caption: 'Ayo bermain sambil belajar!',
    discStyle:
      'bg-gradient-to-b from-[#DFBD92] to-[#C29767] dark:from-[#432d1f] dark:to-[#2f1e14] border-[#8C5F38] dark:border-amber-500/70 ring-4 ring-[#B08358]/50 dark:ring-amber-900/40',
    illustration: <PermainanIllustration className="w-11 h-11 sm:w-14 sm:h-14" />,
  },
];

const PEARL_BEADS = [
  { x: -168, y: -115, r: 4, fill: '#E8B4B8' },
  { x: -186, y: -96, r: 3, fill: '#F5E6CC' },
  { x: -150, y: -132, r: 3.5, fill: '#D4A574' },
  { x: 162, y: -118, r: 4, fill: '#F5E6CC' },
  { x: 184, y: -100, r: 3.5, fill: '#E8B4B8' },
  { x: 145, y: -135, r: 3, fill: '#D4A574' },
  { x: -42, y: 174, r: 3.5, fill: '#E8B4B8' },
  { x: -24, y: 184, r: 3, fill: '#FFFFFF' },
  { x: -8, y: 178, r: 3.5, fill: '#D4A574' },
  { x: -175, y: 40, r: 3.5, fill: '#F5E6CC' },
  { x: 175, y: 50, r: 3.5, fill: '#E8B4B8' },
];

export function HomeView({ stats, muted, onOpenSection }: HomeViewProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [hoveredId, setHoveredId] = useState<Exclude<KyaReaction, 'none'> | null>(null);
  const [clickedOption, setClickedOption] = useState<RadialOption | null>(null);
  const navTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 639px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => {
      mq.removeEventListener('change', update);
      if (navTimerRef.current) {
        window.clearTimeout(navTimerRef.current);
      }
      stopSpeaking();
    };
  }, []);

  const totalStars =
    stats.quizBest + stats.matchBestCount + stats.boxOpenedCount + (stats.videoCompleted ? 2 : 0);

  const radius = isMobile ? 124 : 196;

  const activeHoverOption = hoveredId
    ? RADIAL_OPTIONS.find((o) => o.id === hoveredId) ?? null
    : null;

  const currentPose: KyaPose = clickedOption
    ? clickedOption.pose
    : activeHoverOption
      ? activeHoverOption.pose
      : isOpen
        ? 'idle'
        : 'pray';

  const currentReaction: KyaReaction = clickedOption
    ? clickedOption.id
    : activeHoverOption
      ? activeHoverOption.id
      : 'none';

  const currentPrompt = clickedOption
    ? clickedOption.caption
    : activeHoverOption
      ? activeHoverOption.caption
      : isOpen
        ? 'Pilih menu di sekeliling Kya untuk belajar atau bermain!'
        : 'Ketuk Kya di tengah untuk membuka menu!';

  const handleToggleCenter = () => {
    if (clickedOption) return;
    const nextOpen = !isOpen;
    setIsOpen(nextOpen);
    setHoveredId(null);
    playSound(nextOpen ? 'success' : 'tap', muted);
    if (nextOpen) {
      speakText('Halo! Ayo pilih menu belajarmu bersama Kya!', muted, {
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
      });
    } else {
      setIsSpeaking(false);
    }
  };

  const handleSelectOption = (option: RadialOption) => {
    if (clickedOption) return;
    setClickedOption(option);
    playSound('success', muted);

    if (navTimerRef.current) {
      window.clearTimeout(navTimerRef.current);
    }
    navTimerRef.current = window.setTimeout(() => {
      onOpenSection(option.targetView, option.initialScene);
    }, 580);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#D5DDD8] via-[#E3E8E4] to-[#CFD8D2] dark:from-[#212623] dark:via-[#262b28] dark:to-[#1b1f1d] border-4 border-[#EFE5D8] dark:border-stone-700 shadow-lg flex flex-col justify-between">
        {/* Top Fluffy Cotton Clouds with Warm Fairy Lights */}
        <svg
          viewBox="0 0 800 180"
          preserveAspectRatio="none"
          className="pointer-events-none absolute top-0 left-0 w-full h-28 sm:h-40 z-0"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="cloudGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#FFF7C2" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#FDE68A" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#FDE68A" stopOpacity="0" />
            </radialGradient>
            <filter id="cloudShadow" x="-10%" y="-10%" width="120%" height="130%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor="#6E7872" floodOpacity="0.25" />
            </filter>
          </defs>
          {/* Left Fluffy Cloud */}
          <g filter="url(#cloudShadow)" fill="#F9F7F4">
            <circle cx="45" cy="20" r="56" />
            <circle cx="115" cy="24" r="46" />
            <circle cx="165" cy="46" r="34" />
            <circle cx="85" cy="52" r="42" />
            <circle cx="20" cy="58" r="38" />
          </g>
          {/* Right Fluffy Cloud */}
          <g filter="url(#cloudShadow)" fill="#F9F7F4">
            <circle cx="755" cy="22" r="56" />
            <circle cx="685" cy="26" r="46" />
            <circle cx="630" cy="52" r="34" />
            <circle cx="715" cy="56" r="40" />
            <circle cx="785" cy="62" r="36" />
          </g>
          {/* Warm Fairy Light Glows Inside Clouds */}
          <circle cx="52" cy="48" r="22" fill="url(#cloudGlow)" />
          <circle cx="122" cy="36" r="18" fill="url(#cloudGlow)" />
          <circle cx="155" cy="54" r="14" fill="url(#cloudGlow)" />
          <circle cx="678" cy="42" r="20" fill="url(#cloudGlow)" />
          <circle cx="745" cy="56" r="22" fill="url(#cloudGlow)" />
          <circle cx="645" cy="58" r="14" fill="url(#cloudGlow)" />
        </svg>

        {/* Main Center Diorama Content */}
        <div className="relative z-10 flex flex-col items-center text-center px-3 sm:px-8 pt-6 pb-20 sm:pb-24">
          {/* Quiet Metadata */}
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-bold text-[#4E342E]/85 dark:text-stone-200/85 bg-white/65 dark:bg-black/25 backdrop-blur-xs px-4 py-1.5 rounded-full border border-white/70 dark:border-stone-600/50">
            <span>Zikir & Doa · Kelas 2 SD</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300 tabular-nums">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-500" aria-hidden="true" />
              Bintang: {totalStars}
            </span>
          </div>

          {/* Interactive Radial Diorama Wheel */}
          <div className="relative flex items-center justify-center w-full max-w-[360px] sm:max-w-[640px] h-[380px] sm:h-[520px] mt-1 select-none">
            {/* Outer Cord Ring + Spokes + Pearl Beads */}
            <AnimatePresence>
              {isOpen && (
                <motion.svg
                  initial={{ opacity: 0, scale: 0.78 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.78 }}
                  transition={{ duration: 0.3 }}
                  viewBox="-250 -250 500 500"
                  className="pointer-events-none absolute w-[340px] h-[340px] sm:w-[500px] sm:h-[500px]"
                  aria-hidden="true"
                >
                  {/* Outer connecting cord circle */}
                  <circle
                    cx="0"
                    cy="0"
                    r="195"
                    fill="none"
                    stroke="#D6A9A5"
                    strokeWidth="5"
                    opacity="0.9"
                  />
                  <circle
                    cx="0"
                    cy="0"
                    r="195"
                    fill="none"
                    stroke="#A1726D"
                    strokeWidth="1.5"
                    strokeDasharray="6 6"
                    opacity="0.45"
                  />

                  {/* Connecting cord spokes from center to each medallion */}
                  {RADIAL_OPTIONS.map((opt) => {
                    const rad = (opt.angleDeg * Math.PI) / 180;
                    const x2 = Math.cos(rad) * 195;
                    const y2 = Math.sin(rad) * 195;
                    const isHighlighted = clickedOption?.id === opt.id || hoveredId === opt.id;
                    return (
                      <line
                        key={opt.id}
                        x1="0"
                        y1="0"
                        x2={x2}
                        y2={y2}
                        stroke={isHighlighted ? '#D65A7E' : '#D6A9A5'}
                        strokeWidth={isHighlighted ? '6' : '4.5'}
                        strokeLinecap="round"
                      />
                    );
                  })}

                  {/* Scattered Tiny Pearl & Wood Beads */}
                  {PEARL_BEADS.map((b, i) => (
                    <circle
                      key={i}
                      cx={b.x}
                      cy={b.y}
                      r={b.r}
                      fill={b.fill}
                      stroke="#8D6E63"
                      strokeWidth="0.6"
                      opacity="0.9"
                    />
                  ))}
                </motion.svg>
              )}
            </AnimatePresence>

            {/* 5 Tactile Felt/Wood Medallion Buttons */}
            <AnimatePresence>
              {isOpen &&
                RADIAL_OPTIONS.map((opt, idx) => {
                  const rad = (opt.angleDeg * Math.PI) / 180;
                  const x = Math.cos(rad) * radius;
                  const y = Math.sin(rad) * radius;
                  const isPressed = clickedOption?.id === opt.id;

                  return (
                    <motion.div
                      key={opt.id}
                      initial={{ x: 0, y: 0, scale: 0.25, opacity: 0 }}
                      animate={{
                        x,
                        y,
                        scale: isPressed ? 1.15 : 1,
                        opacity: clickedOption && !isPressed ? 0.55 : 1,
                      }}
                      exit={{ x: 0, y: 0, scale: 0.25, opacity: 0 }}
                      transition={{
                        type: 'spring',
                        stiffness: 250,
                        damping: 20,
                        delay: clickedOption ? 0 : idx * 0.055,
                      }}
                      className="absolute z-20"
                    >
                      <motion.button
                        type="button"
                        onClick={() => handleSelectOption(opt)}
                        onMouseEnter={() => !clickedOption && setHoveredId(opt.id)}
                        onMouseLeave={() => !clickedOption && setHoveredId(null)}
                        onFocus={() => !clickedOption && setHoveredId(opt.id)}
                        onBlur={() => !clickedOption && setHoveredId(null)}
                        animate={
                          isPressed
                            ? { rotate: [0, -7, 7, 0], scale: [1, 1.08, 1] }
                            : { rotate: [-2.2, 2.2, -2.2], y: [-2.5, 2.5, -2.5] }
                        }
                        transition={
                          isPressed
                            ? { duration: 0.4 }
                            : {
                                duration: 3.6 + idx * 0.35,
                                repeat: Infinity,
                                ease: 'easeInOut',
                              }
                        }
                        whileHover={{ scale: 1.08, rotate: 0 }}
                        whileTap={{ scale: 0.94 }}
                        className={`w-[92px] h-[92px] sm:w-[130px] sm:h-[130px] rounded-full border-[3px] ${opt.discStyle} shadow-[0_10px_20px_rgba(62,39,35,0.22)] flex flex-col items-center justify-center p-1.5 sm:p-2 cursor-pointer focus-visible:outline-4 focus-visible:outline-amber-400`}
                      >
                        {opt.illustration}
                        <span className="mt-0.5 font-display text-[11px] sm:text-[13px] font-extrabold text-[#3E2723] dark:text-stone-100 leading-[1.08] text-center px-1">
                          {opt.label}
                        </span>
                      </motion.button>
                    </motion.div>
                  );
                })}
            </AnimatePresence>

            {/* Center Braided Rope Frame + Kya Character */}
            <div className="relative z-30 flex items-center justify-center">
              {/* Outer Braided Rope Circle SVG */}
              <svg
                viewBox="0 0 240 240"
                className="pointer-events-none absolute w-[176px] h-[176px] sm:w-[244px] sm:h-[244px] drop-shadow-[0_10px_18px_rgba(62,39,35,0.24)]"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ropeGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#EAD4BA" />
                    <stop offset="50%" stopColor="#CFAF8B" />
                    <stop offset="100%" stopColor="#AC8762" />
                  </linearGradient>
                </defs>
                {/* Rope Outer Ring */}
                <circle
                  cx="120"
                  cy="120"
                  r="110"
                  fill="none"
                  stroke="url(#ropeGrad)"
                  strokeWidth="12"
                />
                {/* Twisted Rope Strand Texture */}
                <circle
                  cx="120"
                  cy="120"
                  r="110"
                  fill="none"
                  stroke="#7D5A3C"
                  strokeWidth="9"
                  strokeDasharray="6 9"
                  strokeLinecap="round"
                  opacity="0.38"
                />
              </svg>

              {!isOpen && (
                <span
                  className="pointer-events-none absolute -inset-4 rounded-full border-4 border-amber-300/80 animate-pulse-ring"
                  aria-hidden="true"
                />
              )}

              <motion.button
                type="button"
                onClick={handleToggleCenter}
                aria-expanded={isOpen}
                aria-label={isOpen ? 'Tutup menu melingkar Kya' : 'Buka menu melingkar bersama Kya'}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.96 }}
                animate={{
                  scale: clickedOption ? 1.07 : 1,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 20 }}
                className="relative w-[156px] h-[156px] sm:w-[216px] sm:h-[216px] rounded-full bg-gradient-to-b from-[#E5EBE7] to-[#CFD8D2] dark:from-[#2d3330] dark:to-[#1f2421] shadow-inner flex flex-col items-center justify-center cursor-pointer focus-visible:outline-4 focus-visible:outline-amber-400"
              >
                <KyaMascot
                  pose={currentPose}
                  reaction={currentReaction}
                  isSpeaking={isSpeaking}
                  size={isMobile ? 'sm' : 'md'}
                  className={isMobile ? 'scale-95' : 'scale-105'}
                />
              </motion.button>
            </div>
          </div>

          {/* Caption Banner */}
          <div className="relative z-20 mt-1">
            <p className="inline-block bg-white/85 dark:bg-stone-800/90 border border-[#D7C4B4] dark:border-stone-600 rounded-2xl px-5 py-2 text-xs sm:text-sm font-bold text-[#4E342E] dark:text-stone-100 shadow-xs">
              {currentPrompt}
            </p>
          </div>
        </div>

        {/* Bottom Cut-Paper Meadow Flowers + Warm Wood Shelf Edge */}
        <div className="pointer-events-none absolute bottom-0 left-0 w-full z-10" aria-hidden="true">
          <svg viewBox="0 0 800 110" preserveAspectRatio="none" className="w-full h-16 sm:h-24 block">
            {/* Soft Rolling Sage Grass */}
            <path d="M0 78 Q120 48 240 72 Q380 94 520 68 Q660 44 800 72 L800 96 L0 96 Z" fill="#9BB07C" opacity="0.85" />
            <path d="M0 86 Q180 62 340 82 Q520 96 680 74 Q740 66 800 78 L800 96 L0 96 Z" fill="#829963" />

            {/* Left Paper Flowers */}
            <g transform="translate(55, 58)">
              <path d="M0 35 L0 8" stroke="#5E7843" strokeWidth="3" />
              <ellipse cx="-8" cy="24" rx="7" ry="3.5" transform="rotate(-25 -8 24)" fill="#708C52" />
              <ellipse cx="8" cy="26" rx="7" ry="3.5" transform="rotate(25 8 26)" fill="#708C52" />
              <circle cx="0" cy="-10" r="8" fill="#F8D2CA" />
              <circle cx="10" cy="-3" r="8" fill="#F8D2CA" />
              <circle cx="6" cy="8" r="8" fill="#F8D2CA" />
              <circle cx="-6" cy="8" r="8" fill="#F8D2CA" />
              <circle cx="-10" cy="-3" r="8" fill="#F8D2CA" />
              <circle cx="0" cy="0" r="6" fill="#E8AE58" />
            </g>

            <g transform="translate(128, 66) scale(0.8)">
              <path d="M0 34 L0 8" stroke="#5E7843" strokeWidth="3" />
              <circle cx="0" cy="-9" r="7" fill="#FFF8EE" />
              <circle cx="9" cy="-2" r="7" fill="#FFF8EE" />
              <circle cx="5" cy="7" r="7" fill="#FFF8EE" />
              <circle cx="-5" cy="7" r="7" fill="#FFF8EE" />
              <circle cx="-9" cy="-2" r="7" fill="#FFF8EE" />
              <circle cx="0" cy="0" r="5" fill="#E69A8D" />
            </g>

            {/* Yellow Tulip */}
            <g transform="translate(210, 68) scale(0.9)">
              <path d="M0 32 L0 6" stroke="#5E7843" strokeWidth="3" />
              <ellipse cx="-7" cy="20" rx="7" ry="3" transform="rotate(-35 -7 20)" fill="#708C52" />
              <path d="M-11 6 C-12 -10 -4 -12 0 -4 C4 -12 12 -10 11 6 Z" fill="#EAC165" />
            </g>

            {/* Right Paper Flowers */}
            <g transform="translate(565, 65) scale(0.85)">
              <path d="M0 35 L0 8" stroke="#5E7843" strokeWidth="3" />
              <circle cx="0" cy="-9" r="7.5" fill="#FFF8EE" />
              <circle cx="9" cy="-2" r="7.5" fill="#FFF8EE" />
              <circle cx="5" cy="7" r="7.5" fill="#FFF8EE" />
              <circle cx="-5" cy="7" r="7.5" fill="#FFF8EE" />
              <circle cx="-9" cy="-2" r="7.5" fill="#FFF8EE" />
              <circle cx="0" cy="0" r="5.5" fill="#E8AE58" />
            </g>

            <g transform="translate(650, 60) scale(0.75)">
              <path d="M0 38 L0 8" stroke="#5E7843" strokeWidth="3" />
              <circle cx="0" cy="-9" r="7" fill="#F8D2CA" />
              <circle cx="9" cy="-2" r="7" fill="#F8D2CA" />
              <circle cx="5" cy="7" r="7" fill="#F8D2CA" />
              <circle cx="-5" cy="7" r="7" fill="#F8D2CA" />
              <circle cx="-9" cy="-2" r="7" fill="#F8D2CA" />
              <circle cx="0" cy="0" r="5" fill="#E8AE58" />
            </g>

            <g transform="translate(740, 56)">
              <path d="M0 38 L0 8" stroke="#5E7843" strokeWidth="3" />
              <ellipse cx="-8" cy="24" rx="7" ry="3.5" transform="rotate(-25 -8 24)" fill="#708C52" />
              <ellipse cx="8" cy="26" rx="7" ry="3.5" transform="rotate(25 8 26)" fill="#708C52" />
              <circle cx="0" cy="-10" r="8" fill="#F2B8A2" />
              <circle cx="10" cy="-3" r="8" fill="#F2B8A2" />
              <circle cx="6" cy="8" r="8" fill="#F2B8A2" />
              <circle cx="-6" cy="8" r="8" fill="#F2B8A2" />
              <circle cx="-10" cy="-3" r="8" fill="#F2B8A2" />
              <circle cx="0" cy="0" r="6" fill="#E8AE58" />
            </g>

            {/* Dark Frame Shadow Bar + Warm Oak Tabletop Strip */}
            <rect x="0" y="92" width="800" height="4" fill="#3E2723" opacity="0.7" />
            <rect x="0" y="96" width="800" height="14" fill="#DFBE92" />
          </svg>
        </div>
      </div>
    </MotionConfig>
  );
}
