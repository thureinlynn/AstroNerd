import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { cycleIndex } from '../utils/interactive';

export interface LightboxSlide {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onChangeIndex: (idx: number | null) => void;
}

export function ImageLightbox({ slides, activeIndex, onChangeIndex }: ImageLightboxProps) {
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onChangeIndex(null);
      if (slides.length > 1) {
        if (e.key === 'ArrowRight') onChangeIndex(cycleIndex(activeIndex, 1, slides.length));
        if (e.key === 'ArrowLeft') onChangeIndex(cycleIndex(activeIndex, -1, slides.length));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, slides.length, onChangeIndex]);

  if (activeIndex === null || !slides[activeIndex] || typeof document === 'undefined') return null;
  const slide = slides[activeIndex];

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={slide.caption || slide.alt}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
    >
      <div
        className="fixed inset-0 bg-[#0d1024]/88 backdrop-blur-sm animate-backdrop-fade"
        onClick={() => onChangeIndex(null)}
        aria-hidden="true"
      />

      <button
        type="button"
        aria-label="Close image preview"
        onClick={() => onChangeIndex(null)}
        className="fixed top-4 right-4 z-20 w-10 h-10 rounded-full bg-white/18 text-white hover:bg-white/28 transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
      >
        <X className="w-5 h-5" />
      </button>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            aria-label="Previous image"
            onClick={() => onChangeIndex(cycleIndex(activeIndex, -1, slides.length))}
            className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/18 text-white hover:bg-white/28 transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            onClick={() => onChangeIndex(cycleIndex(activeIndex, 1, slides.length))}
            className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/18 text-white hover:bg-white/28 transition-colors flex items-center justify-center cursor-pointer focus-visible:outline-2 focus-visible:outline-white"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div className="relative z-10 max-w-5xl w-full flex flex-col items-center animate-modal-in">
        <img
          src={slide.src}
          alt={slide.alt}
          className="max-h-[78vh] w-auto max-w-full rounded-xl shadow-2xl object-contain bg-white"
          referrerPolicy="no-referrer"
        />
        {(slide.caption || slides.length > 1) && (
          <div className="mt-4 flex items-center gap-3 text-sm text-white/90">
            {slide.caption && <span>{slide.caption}</span>}
            {slides.length > 1 && (
              <>
                {slide.caption && <span aria-hidden="true">·</span>}
                <span className="tabular-nums text-white/75">
                  {activeIndex + 1} / {slides.length}
                </span>
              </>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
