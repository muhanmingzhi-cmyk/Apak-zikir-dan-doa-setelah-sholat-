import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-pink-600 hover:bg-pink-700 text-white shadow-xs transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5" aria-hidden="true" />
        <span>Pasang Aplikasi</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl bg-white dark:bg-[#2a101d] border border-pink-200/80 dark:border-rose-900/60 text-pink-700 dark:text-pink-300 hover:border-pink-400 transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Pasang Aplikasi</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-3xl bg-white dark:bg-[#2a101d] border border-pink-200 dark:border-rose-800 p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between gap-2">
                <h3 id="ios-install-title" className="font-display text-lg font-extrabold text-rose-950 dark:text-rose-50">
                  Pasang di iPhone / iPad
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Tutup panduan pasang"
                  className="p-1.5 rounded-lg text-rose-700 dark:text-rose-200 hover:bg-pink-100 dark:hover:bg-rose-900/60 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <ol className="text-sm text-rose-950/80 dark:text-rose-100/85 space-y-2 list-decimal list-inside">
                <li>
                  Ketuk tombol <Share className="inline w-4 h-4 mx-0.5 text-pink-600" aria-hidden="true" />{' '}
                  <strong>Bagikan (Share)</strong> di Safari.
                </li>
                <li>
                  Gulir ke bawah lalu pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>.
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full rounded-xl bg-pink-600 hover:bg-pink-700 py-2.5 text-sm font-bold text-white cursor-pointer transition-colors"
              >
                Mengerti
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
