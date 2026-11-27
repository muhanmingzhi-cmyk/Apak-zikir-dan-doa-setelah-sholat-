export function ZikirIllustration({ className = 'w-11 h-11 sm:w-14 sm:h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`${className} drop-shadow-[0_3px_4px_rgba(62,39,35,0.22)]`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="feltHeartGrad" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#F0738E" />
          <stop offset="65%" stopColor="#D84D6F" />
          <stop offset="100%" stopColor="#A9304E" />
        </radialGradient>
        <radialGradient id="feltStarGrad" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFE066" />
          <stop offset="70%" stopColor="#F4B936" />
          <stop offset="100%" stopColor="#D49118" />
        </radialGradient>
      </defs>
      {/* Plush Felt Heart */}
      <path
        d="M40 67 C40 67 12 49 12 30 C12 19 21 13 30 13 C35 13 38.5 16 40 20 C41.5 16 45 13 50 13 C59 13 68 19 68 30 C68 49 40 67 40 67 Z"
        fill="url(#feltHeartGrad)"
      />
      <path
        d="M40 63 C40 63 16 47 16 30 C16 22 23 17 30 17 C35 17 38 20 40 23 C42 20 45 17 50 17 C57 17 64 22 64 30 C64 47 40 63 40 63 Z"
        fill="none"
        stroke="#F9B4C4"
        strokeWidth="1.4"
        strokeDasharray="3 3"
        opacity="0.7"
      />
      {/* Cute Smiling Felt Star on Heart */}
      <path
        d="M40 24 L44 33 L54 34 L46.5 41 L48.5 51 L40 46 L31.5 51 L33.5 41 L26 34 L36 33 Z"
        fill="url(#feltStarGrad)"
      />
      <circle cx="37" cy="38" r="1.4" fill="#3E2723" />
      <circle cx="43" cy="38" r="1.4" fill="#3E2723" />
      <path d="M38 41.5 Q40 43.5 42 41.5" fill="none" stroke="#3E2723" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tiny corner sparkle */}
      <path d="M56 22 L57.5 25 L61 26 L58.5 28 L59 31.5 L56 29.8 L53 31.5 L53.5 28 L51 26 L54.5 25 Z" fill="#F4B936" />
    </svg>
  );
}

export function DoaIllustration({ className = 'w-11 h-11 sm:w-14 sm:h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`${className} drop-shadow-[0_3px_4px_rgba(62,39,35,0.22)]`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="woodHandLeft" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DFBA8D" />
          <stop offset="60%" stopColor="#C49764" />
          <stop offset="100%" stopColor="#9A6D3E" />
        </linearGradient>
        <linearGradient id="woodHandRight" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DFBA8D" />
          <stop offset="60%" stopColor="#C49764" />
          <stop offset="100%" stopColor="#9A6D3E" />
        </linearGradient>
      </defs>
      {/* Warm Wood-Carved Praying Hands / Palms */}
      <path
        d="M17 50 C14 34 22 18 32 18 C36 18 38 25 38 38 L37 62 C26 62 19 57 17 50 Z"
        fill="url(#woodHandLeft)"
        stroke="#795548"
        strokeWidth="1.5"
      />
      <path
        d="M63 50 C66 34 58 18 48 18 C44 18 42 25 42 38 L43 62 C54 62 61 57 63 50 Z"
        fill="url(#woodHandRight)"
        stroke="#795548"
        strokeWidth="1.5"
      />
      {/* Carved Wood Palm Lines */}
      <path d="M23 30 Q29 29 33 34" fill="none" stroke="#6D4C41" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <path d="M57 30 Q51 29 47 34" fill="none" stroke="#6D4C41" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <path d="M22 44 Q28 45 34 42" fill="none" stroke="#6D4C41" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      <path d="M58 44 Q52 45 46 42" fill="none" stroke="#6D4C41" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

export function BacaanIllustration({ className = 'w-11 h-11 sm:w-14 sm:h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`${className} drop-shadow-[0_4px_5px_rgba(40,20,10,0.3)]`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="leatherCover" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6D4C41" />
          <stop offset="55%" stopColor="#4E342E" />
          <stop offset="100%" stopColor="#32201C" />
        </linearGradient>
      </defs>
      {/* Book Pages Edge */}
      <rect x="20" y="13" width="42" height="54" rx="4" fill="#EFE0C9" />
      {/* Spine */}
      <rect x="17" y="11" width="9" height="58" rx="3" fill="#3E2723" />
      {/* Embossed Leather Cover */}
      <rect x="23" y="11" width="38" height="58" rx="4" fill="url(#leatherCover)" stroke="#8D6E63" strokeWidth="1.2" />
      {/* Inner Ornate Border */}
      <rect x="28" y="17" width="28" height="46" rx="2" fill="none" stroke="#A1887F" strokeWidth="1.4" />
      {/* Diamond Center Medallion */}
      <path d="M42 29 L50 40 L42 51 L34 40 Z" fill="#5D4037" stroke="#D7CCC8" strokeWidth="1.2" />
      <circle cx="42" cy="40" r="3" fill="#D7A86E" />
    </svg>
  );
}

export function KuisIllustration({ className = 'w-11 h-11 sm:w-14 sm:h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`${className} drop-shadow-[0_3px_5px_rgba(62,39,35,0.2)]`}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="whiteFeltStar" cx="42%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#ECEFF1" />
          <stop offset="100%" stopColor="#CFD8DC" />
        </radialGradient>
      </defs>
      {/* Puffy White Felt Star */}
      <path
        d="M40 12 L48 29 L67 31 L53 44 L56 63 L40 54 L24 63 L27 44 L13 31 L32 29 Z"
        fill="url(#whiteFeltStar)"
        stroke="#B0BEC5"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Cute Happy Eyes & Smile */}
      <path d="M32 37 Q34.5 34 37 37" fill="none" stroke="#3E2723" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M43 37 Q45.5 34 48 37" fill="none" stroke="#3E2723" strokeWidth="2.2" strokeLinecap="round" />
      <ellipse cx="30" cy="41" rx="2.8" ry="1.6" fill="#F48FB1" opacity="0.65" />
      <ellipse cx="50" cy="41" rx="2.8" ry="1.6" fill="#F48FB1" opacity="0.65" />
      <path d="M37 43 Q40 46.5 43 43" fill="none" stroke="#3E2723" strokeWidth="2.1" strokeLinecap="round" />
    </svg>
  );
}

export function PermainanIllustration({ className = 'w-11 h-11 sm:w-14 sm:h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 80"
      className={`${className} drop-shadow-[0_3px_4px_rgba(62,39,35,0.24)]`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="woodGiftGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D7A876" />
          <stop offset="65%" stopColor="#B88352" />
          <stop offset="100%" stopColor="#8D5B32" />
        </linearGradient>
      </defs>
      {/* Carved Wooden Gift Box */}
      <rect x="19" y="34" width="42" height="32" rx="4" fill="url(#woodGiftGrad)" stroke="#5D4037" strokeWidth="2" />
      {/* Lid */}
      <rect x="15" y="25" width="50" height="11" rx="3" fill="#C99462" stroke="#5D4037" strokeWidth="2" />
      {/* Ribbon Strip */}
      <rect x="35" y="25" width="10" height="41" fill="#A16E42" stroke="#5D4037" strokeWidth="1.6" />
      {/* Carved Bow */}
      <path d="M40 25 C31 14 21 19 29 25 Z" fill="#C99462" stroke="#5D4037" strokeWidth="1.8" />
      <path d="M40 25 C49 14 59 19 51 25 Z" fill="#C99462" stroke="#5D4037" strokeWidth="1.8" />
      <circle cx="40" cy="25" r="3.5" fill="#8D5B32" stroke="#5D4037" strokeWidth="1.5" />
    </svg>
  );
}
