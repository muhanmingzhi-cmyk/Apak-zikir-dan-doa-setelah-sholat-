import { motion } from 'motion/react';
import type { KyaPose } from '../types';

export type KyaReaction = 'none' | 'zikir' | 'doa' | 'bacaan' | 'kuis' | 'permainan';

interface KyaMascotProps {
  pose?: KyaPose;
  reaction?: KyaReaction;
  isSpeaking?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function KyaMascot({
  pose = 'idle',
  reaction = 'none',
  isSpeaking = false,
  size = 'md',
  className = '',
}: KyaMascotProps) {
  const sizeClass =
    size === 'sm' ? 'w-24 h-28' : size === 'lg' ? 'w-44 h-52 sm:w-48 sm:h-56' : 'w-36 h-44';

  const isPraying = pose === 'pray';
  const isCelebrating = pose === 'celebrate';
  const isZikir = pose === 'zikir';
  const isQuiet = pose === 'quiet';
  const isKhusyuk = pose === 'khusyuk';
  const isSitting = pose === 'sit';

  const getBodyMotion = () => {
    if (reaction !== 'none') {
      switch (reaction) {
        case 'zikir':
          return {
            rotate: [0, -7, 7, -5, 5, 0],
            y: [0, -4, 0, -4, 0],
            scale: [1, 1.06, 1.06, 1],
          };
        case 'doa':
          return {
            y: [0, -10, -6, -10, 0],
            scale: [1, 1.08, 1.06, 1],
            rotate: 0,
          };
        case 'bacaan':
          return {
            rotate: [0, -8, 6, -4, 0],
            scale: [1, 1.08, 1.04, 1],
            y: [0, -6, 0],
          };
        case 'kuis':
          return {
            y: [0, -14, 0, -10, 0],
            scale: [1, 1.1, 0.96, 1.08, 1],
            rotate: [0, -4, 4, 0],
          };
        case 'permainan':
          return {
            rotate: [0, -12, 12, -8, 8, 0],
            y: [0, -12, 0, -8, 0],
            scale: [1, 1.12, 1, 1.08, 1],
          };
      }
    }

    if (isSpeaking) {
      return {
        y: [0, -4, 0, -3, 0],
        rotate: [-2, 2, -2],
        scale: 1.02,
      };
    }

    return {
      y: [0, -4, 0],
      rotate: 0,
      scale: 1,
    };
  };

  const isActiveReaction = reaction !== 'none';

  return (
    <motion.div
      key={reaction}
      animate={getBodyMotion()}
      transition={
        isActiveReaction
          ? { duration: 0.55, ease: 'easeInOut' }
          : isSpeaking
            ? { duration: 0.75, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 3, repeat: Infinity, ease: 'easeInOut' }
      }
      className={`relative inline-flex items-center justify-center select-none ${sizeClass} ${className}`}
    >
      <svg
        viewBox="0 0 180 210"
        className="w-full h-full overflow-visible drop-shadow-[0_10px_12px_rgba(62,39,35,0.22)]"
        role="img"
        aria-label={`Karakter Kya dalam posisi ${pose}${isSpeaking ? ', sedang berbicara' : ''}`}
      >
        <defs>
          {/* Felt & Plush Craft Gradients */}
          <radialGradient id="kyaFeltHijab" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#F8A5C2" />
            <stop offset="55%" stopColor="#E66793" />
            <stop offset="100%" stopColor="#C44569" />
          </radialGradient>
          <radialGradient id="kyaFeltScarf" cx="45%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#F58CA8" />
            <stop offset="65%" stopColor="#D65A7E" />
            <stop offset="100%" stopColor="#B53E62" />
          </radialGradient>
          <linearGradient id="kyaFeltDress" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F79BB5" />
            <stop offset="60%" stopColor="#DE6489" />
            <stop offset="100%" stopColor="#B84266" />
          </linearGradient>
          <radialGradient id="kyaDollFace" cx="42%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF0E1" />
            <stop offset="65%" stopColor="#FAD7BC" />
            <stop offset="100%" stopColor="#E7B390" />
          </radialGradient>
          <radialGradient id="kyaHandGrad" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#FFF0E1" />
            <stop offset="100%" stopColor="#E7B390" />
          </radialGradient>
        </defs>

        {/* Soft Drop Shadow Under Doll */}
        <ellipse cx="90" cy="189" rx="48" ry="9" fill="#5D4037" opacity="0.18" />

        {/* Speaking Sound Ripples */}
        {isSpeaking && !isQuiet && (
          <motion.g
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.95, 1.06, 0.95] }}
            transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '146px 76px' }}
          >
            <path d="M138 72 Q145 78 138 84" fill="none" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            <path d="M146 66 Q156 78 146 90" fill="none" stroke="#D65A7E" strokeWidth="3" strokeLinecap="round" />
          </motion.g>
        )}

        {/* Quiet Wave Indicator */}
        {isQuiet && (
          <motion.g
            animate={{ opacity: [0.4, 1, 0.4], y: [0, -4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="138" cy="70" r="4" fill="#C084FC" />
            <circle cx="148" cy="60" r="2.8" fill="#F472B6" />
          </motion.g>
        )}

        {/* Khusyuk Heart Aura */}
        {isKhusyuk && (
          <motion.path
            d="M142 68 C142 62, 134 62, 134 68 C134 74, 142 79, 142 79 C142 79, 150 74, 150 68 C150 62, 142 62, 142 68 Z"
            fill="#E66793"
            animate={{ y: [0, -6, 0], scale: [1, 1.15, 1] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '142px 70px' }}
          />
        )}

        {/* Celebratory Felt Stars */}
        {(isCelebrating || reaction === 'kuis' || reaction === 'permainan') && (
          <g fill="#F6C445">
            <path d="M28 46l3 7 7 1-5 5 1 7-6-4-6 4 1-7-5-5 7-1z" />
            <path d="M150 38l2.5 5.5 6 .8-4.5 4.2 1 5.8-5-3-5 3 1-5.8-4.5-4.2 6-.8z" />
          </g>
        )}

        {/* Plush Felt Tunic / Dress */}
        <path
          d="M54 182 C54 138, 63 118, 90 118 C117 118, 126 138, 126 182 Q90 189 54 182 Z"
          fill="url(#kyaFeltDress)"
        />
        {/* Subtle Felt Hem Stitch */}
        <path
          d="M60 176 Q90 182 120 176"
          fill="none"
          stroke="#FCE4EC"
          strokeWidth="1.8"
          strokeDasharray="4 4"
          opacity="0.7"
        />

        {/* Hijab Back & Outer Hood */}
        <path
          d="M42 94 C40 44, 62 25, 90 25 C118 25, 140 44, 138 94 C136 122, 118 138, 90 138 C62 138, 44 122, 42 94 Z"
          fill="url(#kyaFeltHijab)"
        />

        {/* Soft Inner Hijab Cap Band (Cream-Pink) */}
        <ellipse cx="90" cy="76" rx="34" ry="34" fill="#FCE4EC" />

        {/* Wooden-Doll / Felt Face */}
        <circle cx="90" cy="79" r="28" fill="url(#kyaDollFace)" />

        {/* Draped Felt Scarf Wrap Across Neck/Shoulders */}
        <path
          d="M46 108 Q84 128 133 102 Q132 126 95 135 Q56 135 46 108 Z"
          fill="url(#kyaFeltScarf)"
        />
        <path
          d="M52 124 Q88 140 126 121"
          fill="none"
          stroke="#B53E62"
          strokeWidth="2.5"
          opacity="0.35"
          strokeLinecap="round"
        />

        {/* Eyes */}
        {isCelebrating || isPraying || isKhusyuk ? (
          <g fill="none" stroke="#3E2723" strokeWidth="3.3" strokeLinecap="round">
            <path d="M72 78 Q77 71 83 78" />
            <path d="M97 78 Q103 71 108 78" />
          </g>
        ) : (
          <g className="animate-kya-blink">
            <ellipse cx="77" cy="77" rx="4.1" ry="5" fill="#3E2723" />
            <ellipse cx="103" cy="77" rx="4.1" ry="5" fill="#3E2723" />
            <circle cx="78.5" cy="75" r="1.5" fill="#FFFFFF" />
            <circle cx="104.5" cy="75" r="1.5" fill="#FFFFFF" />
          </g>
        )}

        {/* Warm Rosy Cheeks */}
        <ellipse cx="68" cy="87" rx="5.8" ry="3.4" fill="#F08A9D" opacity="0.55" />
        <ellipse cx="112" cy="87" rx="5.8" ry="3.4" fill="#F08A9D" opacity="0.55" />

        {/* Mouth (Animated when speaking) */}
        {isSpeaking ? (
          <motion.ellipse
            cx="90"
            cy="93"
            fill="#A93258"
            stroke="#3E2723"
            strokeWidth="1.6"
            animate={{
              ry: [2, 6, 2.5, 5.5, 2],
              rx: [5, 6.5, 4.5, 6, 5],
            }}
            transition={{
              duration: 0.38,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ) : isQuiet ? (
          <circle cx="90" cy="93" r="3" fill="#A93258" />
        ) : isCelebrating ? (
          <path d="M82 90 Q90 99 98 90 Z" fill="#A93258" />
        ) : (
          <path
            d="M82 90 Q90 97 98 90"
            fill="none"
            stroke="#3E2723"
            strokeWidth="3"
            strokeLinecap="round"
          />
        )}

        {/* Animated Plush Felt Arms + Hands per Pose */}
        {isPraying ? (
          <motion.g
            animate={{ y: isSpeaking ? [0, -7, -2, -7, 0] : [0, -4, 0] }}
            transition={{ duration: isSpeaking ? 0.9 : 1.6, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M58 136 Q54 114 73 108" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <path d="M122 136 Q126 114 107 108" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <ellipse cx="81" cy="107" rx="9" ry="7" transform="rotate(-14 81 107)" fill="url(#kyaHandGrad)" />
            <ellipse cx="99" cy="107" rx="9" ry="7" transform="rotate(14 99 107)" fill="url(#kyaHandGrad)" />
          </motion.g>
        ) : isQuiet ? (
          <g>
            <path d="M58 136 Q50 154 64 160" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <circle cx="66" cy="161" r="8.5" fill="url(#kyaHandGrad)" />
            <motion.g
              animate={{ y: [0, -3, 0], rotate: [-2, 2, -2] }}
              transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '120px 136px' }}
            >
              <path d="M122 136 Q128 110 98 100" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
              <circle cx="96" cy="101" r="7.5" fill="url(#kyaHandGrad)" />
              <rect x="92" y="86" width="5.5" height="14" rx="2.75" fill="url(#kyaHandGrad)" />
            </motion.g>
          </g>
        ) : isKhusyuk ? (
          <g>
            <path d="M58 136 Q52 154 68 160" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <circle cx="70" cy="161" r="8.5" fill="url(#kyaHandGrad)" />
            <motion.g
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '96px 142px' }}
            >
              <path d="M122 136 Q120 148 98 142" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
              <ellipse cx="94" cy="142" rx="9" ry="7.5" fill="url(#kyaHandGrad)" />
            </motion.g>
          </g>
        ) : isSitting ? (
          <motion.g
            animate={{ y: isSpeaking ? [0, -2, 0] : 0 }}
            transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M58 136 Q54 156 80 158" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <path d="M122 136 Q126 156 100 158" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <circle cx="82" cy="158" r="8.5" fill="url(#kyaHandGrad)" />
            <circle cx="98" cy="158" r="8.5" fill="url(#kyaHandGrad)" />
          </motion.g>
        ) : isZikir ? (
          <motion.g
            animate={{
              rotate: isSpeaking ? [-5, 5, -5] : [-2, 2, -2],
              y: isSpeaking ? [0, -3, 0] : 0,
            }}
            transition={{ duration: isSpeaking ? 0.65 : 1.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '90px 150px' }}
          >
            <path d="M58 136 Q52 152 74 152" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <path d="M122 136 Q128 152 106 152" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <circle cx="78" cy="152" r="8.5" fill="url(#kyaHandGrad)" />
            <circle cx="102" cy="152" r="8.5" fill="url(#kyaHandGrad)" />
            <g fill="#F59E0B" stroke="#D97706" strokeWidth="0.8">
              <circle cx="84" cy="157" r="3" />
              <circle cx="90" cy="161" r="3" />
              <circle cx="96" cy="157" r="3" />
              <circle cx="90" cy="168" r="2.6" fill="#EC4899" stroke="#BE185D" />
            </g>
          </motion.g>
        ) : isCelebrating ? (
          <motion.g
            animate={{ y: [0, -5, 0], rotate: [-3, 3, -3] }}
            transition={{ duration: 0.9, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '90px 130px' }}
          >
            <path d="M56 134 Q38 118 35 100" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <path d="M124 134 Q142 118 145 100" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <circle cx="34" cy="96" r="8.5" fill="url(#kyaHandGrad)" />
            <circle cx="146" cy="96" r="8.5" fill="url(#kyaHandGrad)" />
          </motion.g>
        ) : (
          <g>
            <path d="M58 136 Q46 154 44 166" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
            <circle cx="43" cy="168" r="8.5" fill="url(#kyaHandGrad)" />
            <motion.g
              animate={{ rotate: isSpeaking ? [-10, 12, -10] : [-6, 8, -6] }}
              transition={{ duration: isSpeaking ? 0.6 : 1.1, repeat: Infinity, ease: 'easeInOut' }}
              style={{ transformOrigin: '122px 136px' }}
            >
              <path d="M122 136 Q142 122 146 102" fill="none" stroke="url(#kyaFeltDress)" strokeWidth="15" strokeLinecap="round" />
              <circle cx="146" cy="98" r="8.5" fill="url(#kyaHandGrad)" />
            </motion.g>
          </g>
        )}
      </svg>
    </motion.div>
  );
}
