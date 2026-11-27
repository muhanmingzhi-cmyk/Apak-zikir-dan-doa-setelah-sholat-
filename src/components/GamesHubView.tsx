import { CheckCircle2 } from 'lucide-react';
import type { ProgressStats, ViewId } from '../types';
import { playSound } from '../utils/sound';
import { KyaMascot } from './KyaMascot';
import { PermainanIllustration, ZikirIllustration } from './RadialIllustrations';

interface GamesHubViewProps {
  stats: ProgressStats;
  muted: boolean;
  onNavigate: (view: ViewId) => void;
}

export function GamesHubView({ stats, muted, onNavigate }: GamesHubViewProps) {
  const games = [
    {
      id: 'match' as ViewId,
      title: 'Cocokkan Bacaan',
      desc: 'Pasangkan nama zikir dengan bacaan Arab, Latin, dan arti yang tepat.',
      status: stats.matchBestCount > 0 ? `Terbaik: ${stats.matchBestCount}/6 pasang` : '6 pasangan kata',
      done: stats.matchBestCount === 6,
      bg: 'bg-[#F3E8FF] dark:bg-purple-950/50 border-purple-200 dark:border-purple-800/70',
      illustration: <ZikirIllustration className="w-16 h-16" />,
    },
    {
      id: 'box' as ViewId,
      title: 'Buka Kotak Kejutan',
      desc: 'Pilih nomor kotak favoritmu dari 1 sampai 8 lalu jawab pertanyaannya!',
      status: stats.boxOpenedCount > 0 ? `${stats.boxOpenedCount}/8 kotak terbuka` : '8 kotak kejutan',
      done: stats.boxOpenedCount === 8,
      bg: 'bg-[#FEF9C3] dark:bg-amber-950/40 border-amber-200 dark:border-amber-800/70',
      illustration: <PermainanIllustration className="w-16 h-16" />,
    },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white dark:bg-[#2a101d] border border-pink-200/80 dark:border-rose-900/60 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col sm:flex-row items-center gap-6">
        <KyaMascot pose="celebrate" size="sm" />
        <div className="text-center sm:text-left space-y-1">
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-rose-950 dark:text-rose-50">
            Pilih Permainan Seru!
          </h1>
          <p className="text-sm sm:text-base text-rose-900/75 dark:text-rose-100/80">
            Mainkan kedua permainan ini untuk melatih ingatanmu tentang zikir dan doa setelah salat.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 items-stretch">
        {games.map((game) => (
          <button
            key={game.id}
            type="button"
            onClick={() => {
              playSound('tap', muted);
              onNavigate(game.id);
            }}
            className="group h-full text-left bg-white dark:bg-[#2a101d] border-2 border-pink-200/80 dark:border-rose-900/60 hover:border-pink-400 dark:hover:border-pink-500 rounded-3xl p-6 flex flex-col justify-between gap-5 transition-all hover:-translate-y-1 shadow-sm cursor-pointer focus-visible:outline-2 focus-visible:outline-amber-500"
          >
            <div className="space-y-4">
              <div className={`w-20 h-20 rounded-2xl border flex items-center justify-center ${game.bg}`}>
                {game.illustration}
              </div>
              <div className="space-y-1.5">
                <h2 className="font-display text-2xl font-extrabold text-rose-950 dark:text-rose-50 group-hover:text-pink-700 dark:group-hover:text-pink-300 transition-colors">
                  {game.title}
                </h2>
                <p className="text-sm sm:text-base text-rose-950/75 dark:text-rose-100/80 leading-relaxed">
                  {game.desc}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-pink-100 dark:border-rose-900/50 flex items-center justify-between text-sm font-bold">
              <span
                className={
                  game.done
                    ? 'text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5'
                    : 'text-purple-700 dark:text-purple-300 tabular-nums'
                }
              >
                {game.done && <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />}
                {game.status}
              </span>
              <span className="text-pink-600 dark:text-pink-300 group-hover:translate-x-1 transition-transform">
                Mainkan →
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
