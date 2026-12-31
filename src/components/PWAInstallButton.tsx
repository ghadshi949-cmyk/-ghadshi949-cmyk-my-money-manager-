import React, { useState } from 'react';
import { Download, X, CheckCircle2, Smartphone, MoreVertical, Share } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { useApp } from '../context/AppContext';

interface PWAInstallButtonProps {
  variant?: 'primary' | 'compact' | 'card';
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ variant = 'primary' }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const { t, language } = useApp();
  const [showGuide, setShowGuide] = useState(false);

  if (isInstalled) {
    if (variant === 'card') {
      return (
        <div className="flex items-center gap-2 text-sm font-medium text-emerald-700 dark:text-emerald-400">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{t.settings.alreadyInstalled}</span>
        </div>
      );
    }
    return null;
  }

  const handleClick = async () => {
    if (isInstallable) {
      const ok = await install();
      if (!ok) return;
      return;
    }
    setShowGuide(true);
  };

  const guideTitle =
    language === 'mr'
      ? 'फोनवर अॅप इन्स्टॉल कसे करावे'
      : language === 'hi'
      ? 'फ़ोन पर ऐप कैसे इंस्टॉल करें'
      : 'How to Install App';

  const androidSteps =
    language === 'mr'
      ? [
          'हे अॅप Google Chrome ब्राउझरमध्ये उघडा (AI Studio preview च्या आत नाही).',
          'Chrome च्या वर उजव्या कोपऱ्यातील ⋮ (तीन टिंबे) मेनूवर टॅप करा.',
          '"Install app" किंवा "Add to Home screen" निवडा आणि Install वर टॅप करा.',
        ]
      : language === 'hi'
      ? [
          'इस ऐप को Google Chrome ब्राउज़र में खोलें (AI Studio preview के अंदर नहीं)।',
          'Chrome में ऊपर दाईं ओर ⋮ (तीन बिंदु) मेनू पर टैप करें।',
          '"Install app" या "Add to Home screen" चुनें और Install पर टैप करें।',
        ]
      : [
          'Open this app link directly in Google Chrome (not inside an in-app preview).',
          'Tap the ⋮ (three dots) menu in the top-right corner of Chrome.',
          'Select "Install app" or "Add to Home screen" and confirm Install.',
        ];

  const iosSteps =
    language === 'mr'
      ? [
          'Safari मध्ये खालच्या Share (↑) बटणावर टॅप करा.',
          'खाली स्क्रोल करा आणि "Add to Home Screen" निवडा.',
          'वरच्या "Add" बटणावर टॅप करा.',
        ]
      : language === 'hi'
      ? [
          'Safari में नीचे Share (↑) बटन पर टैप करें।',
          'नीचे स्क्रॉल करें और "Add to Home Screen" चुनें।',
          'ऊपर दाईं ओर "Add" पर टैप करें।',
        ]
      : [
          'Tap the Share (↑) button in Safari toolbar.',
          'Scroll down and tap "Add to Home Screen".',
          'Tap "Add" to place MY MONEY MANAGER on your home screen.',
        ];

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={
          variant === 'compact'
            ? 'flex min-h-[38px] w-full items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0'
            : variant === 'card'
            ? 'flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap sm:w-auto'
            : 'flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 whitespace-nowrap shrink-0'
        }
      >
        <Download className="h-4 w-4 shrink-0" />
        <span>{t.common.installApp}</span>
      </button>

      {showGuide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          onClick={() => setShowGuide(false)}
        >
          <div
            className="w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-[#1F2F28] dark:bg-[#121C18]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                  <Smartphone className="h-5 w-5" />
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {guideTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowGuide(false)}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                aria-label={t.common.close}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {!isIOS ? (
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-[#1F2F28] dark:bg-[#0F1814]">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <MoreVertical className="h-3.5 w-3.5" />
                    <span>Android / Google Chrome</span>
                  </p>
                  <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {androidSteps.map((step, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 dark:border-[#1F2F28] dark:bg-[#0F1814]">
                  <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    <Share className="h-3.5 w-3.5" />
                    <span>iPhone / iPad Safari</span>
                  </p>
                  <ol className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    {iosSteps.map((step, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="font-bold text-emerald-700 dark:text-emerald-400">
                          {i + 1}.
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {!isIOS && (
                <div className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                  {language === 'mr'
                    ? 'टीप: AI Studio मधल्या प्रिव्ह्यू बॉक्समध्ये "Install" दिसणार नाही — वरची लिंक वेगळ्या Chrome टॅब किंवा फोनवर उघडून पहा.'
                    : language === 'hi'
                    ? 'नोट: AI Studio के प्रीव्यू बॉक्स में "Install" नहीं दिखता — लिंक को सीधे Chrome टैब या फ़ोन पर खोलें।'
                    : 'Note: Install prompts are blocked inside preview iframes. Open the app URL directly in Chrome on your phone or in a standalone tab.'}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowGuide(false)}
              className="mt-5 min-h-[44px] w-full rounded-xl bg-emerald-600 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
            >
              {t.common.close}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
