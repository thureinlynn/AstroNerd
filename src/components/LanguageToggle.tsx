import { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import { Language } from '../data/siteData';

interface LanguageToggleProps {
  language: Language;
  onChange: (lang: Language) => void;
  variant?: 'light-on-dark' | 'dark-on-light';
  compact?: boolean;
}

export function LanguageToggle({
  language,
  onChange,
  variant = 'dark-on-light',
  compact = false,
}: LanguageToggleProps) {
  const [spinKey, setSpinKey] = useState(0);
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    setSpinKey((k) => k + 1);
  }, [language]);

  const isLightOnDark = variant === 'light-on-dark';

  const trackClass = isLightOnDark
    ? 'bg-white/16 border-white/30 backdrop-blur-md text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.22)]'
    : 'bg-[#332d75]/[0.07] border-[#332d75]/20 text-[#332d75] shadow-[inset_0_1px_2px_rgba(51,45,117,0.08)]';

  const thumbClass = isLightOnDark
    ? 'bg-white shadow-[0_3px_10px_rgba(0,0,0,0.28)]'
    : 'bg-[#332d75] shadow-[0_3px_10px_rgba(51,45,117,0.32)]';

  const activeTextClass = isLightOnDark
    ? 'text-[#282266] font-bold'
    : 'text-white font-semibold';
  const inactiveTextClass = isLightOnDark
    ? 'text-white/90 hover:text-white font-medium'
    : 'text-[#332d75]/80 hover:text-[#332d75] font-medium';

  const colWidth = compact ? 'w-[60px]' : 'w-[66px]';
  const heightClass = compact ? 'h-[31px]' : 'h-[34px]';

  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`relative inline-flex items-center border rounded-full p-[3px] shrink-0 transition-all duration-200 ${trackClass}`}
    >
      {/* Crisp rotating globe indicator */}
      <span
        className={`hidden sm:inline-flex items-center justify-center pl-2 pr-1 shrink-0 ${
          isLightOnDark ? 'text-white/90' : 'text-[#332d75]/85'
        }`}
        aria-hidden="true"
      >
        <Globe
          key={spinKey}
          className={`w-3.5 h-3.5 ${spinKey > 0 ? 'animate-globe-turn' : ''}`}
        />
      </span>

      {/* Sliding track with crisp fixed-width buttons + spring thumb */}
      <div className={`relative grid grid-cols-2 items-center ${heightClass}`}>
        <span
          aria-hidden="true"
          className={`absolute top-0 bottom-0 left-0 ${colWidth} rounded-full ${thumbClass} transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] will-change-transform ${
            language === 'my' ? 'translate-x-full' : 'translate-x-0'
          }`}
        />

        <button
          type="button"
          aria-label="Switch to English"
          aria-pressed={language === 'en'}
          onClick={() => onChange('en')}
          className={`relative z-10 ${colWidth} h-full rounded-full text-[12px] tracking-[0.04em] leading-none flex items-center justify-center cursor-pointer transition-colors duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current whitespace-nowrap ${
            language === 'en' ? activeTextClass : inactiveTextClass
          }`}
        >
          EN
        </button>

        <button
          type="button"
          aria-label="Switch to Myanmar"
          aria-pressed={language === 'my'}
          onClick={() => onChange('my')}
          className={`relative z-10 ${colWidth} h-full rounded-full text-[12px] font-myanmar leading-none flex items-center justify-center cursor-pointer transition-colors duration-200 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current whitespace-nowrap ${
            language === 'my' ? activeTextClass : inactiveTextClass
          }`}
        >
          မြန်မာ
        </button>
      </div>
    </div>
  );
}
