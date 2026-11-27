export function AppLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <img
        src={`${import.meta.env.BASE_URL}icon.svg`}
        alt="Logo Zikir dan Doa bersama Kya"
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-xs shrink-0"
      />
      {!compact && (
        <div className="leading-tight">
          <span className="block font-display text-base sm:text-lg font-extrabold text-[#4E342E] dark:text-rose-100 whitespace-nowrap">
            Zikir &amp; Doa Kya
          </span>
          <span className="block text-[11px] font-semibold text-pink-700/80 dark:text-pink-300/80 whitespace-nowrap">
            Akidah Akhlak Kelas 2 SD
          </span>
        </div>
      )}
    </div>
  );
}
