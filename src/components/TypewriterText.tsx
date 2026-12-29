import { useEffect, useMemo, useState } from 'react';
import { splitGraphemes } from '../utils/interactive';

interface TypewriterTextProps {
  text: string;
  locale: 'en' | 'my';
  typeSpeedMs?: number;
  eraseSpeedMs?: number;
  holdDurationMs?: number;
  pauseDurationMs?: number;
}

export function TypewriterText({
  text,
  locale,
  typeSpeedMs = 62,
  eraseSpeedMs = 34,
  holdDurationMs = 2200,
  pauseDurationMs = 450,
}: TypewriterTextProps) {
  const units = useMemo(() => splitGraphemes(text, locale), [text, locale]);
  const [visibleCount, setVisibleCount] = useState<number>(units.length);
  const [phase, setPhase] = useState<'typing' | 'holding' | 'erasing' | 'paused'>('holding');

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || units.length === 0) {
      setVisibleCount(units.length);
      return;
    }

    setVisibleCount(1);
    setPhase('typing');
  }, [text, locale, units.length]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || units.length === 0) return;

    let timer = 0;

    if (phase === 'typing') {
      if (visibleCount < units.length) {
        timer = window.setTimeout(() => setVisibleCount((c) => c + 1), typeSpeedMs);
      } else {
        setPhase('holding');
      }
    } else if (phase === 'holding') {
      timer = window.setTimeout(() => setPhase('erasing'), holdDurationMs);
    } else if (phase === 'erasing') {
      if (visibleCount > 0) {
        timer = window.setTimeout(() => setVisibleCount((c) => c - 1), eraseSpeedMs);
      } else {
        setPhase('paused');
      }
    } else if (phase === 'paused') {
      timer = window.setTimeout(() => {
        setVisibleCount(1);
        setPhase('typing');
      }, pauseDurationMs);
    }

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [phase, visibleCount, units.length, typeSpeedMs, eraseSpeedMs, holdDurationMs, pauseDurationMs]);

  return (
    <span className="inline-block relative" aria-label={text}>
      {/* Reserve layout dimensions so headline never jumps vertically while typing/erasing */}
      <span aria-hidden="true" className="opacity-0 select-none">
        {text}
      </span>
      <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
        <span>
          {units.slice(0, visibleCount).join('')}
          <span className="inline-block w-[2.5px] h-[0.9em] align-middle ml-1 bg-[#FDFF00] animate-caret-blink" />
        </span>
      </span>
    </span>
  );
}
