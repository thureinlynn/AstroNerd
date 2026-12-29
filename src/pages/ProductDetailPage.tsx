import { useState } from 'react';
import { ArrowLeft, ArrowUpRight, ZoomIn } from 'lucide-react';
import { ImageLightbox } from '../components/ImageLightbox';
import { Reveal } from '../components/Reveal';
import { Language, PRODUCT_DETAILS, RoutePath } from '../data/siteData';

type ProductSubRoute = keyof typeof PRODUCT_DETAILS;

interface ProductDetailPageProps {
  route: ProductSubRoute;
  language: Language;
  onNavigate: (route: RoutePath) => void;
}

export function ProductDetailPage({ route, language, onNavigate }: ProductDetailPageProps) {
  const detail = PRODUCT_DETAILS[route];
  const isMy = language === 'my';
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const backButton = (
    <div className="max-w-[1154px] mx-auto px-4 pt-6">
      <button
        type="button"
        onClick={() => onNavigate('/products')}
        className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[#332d75]/80 hover:text-[#332d75] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
        <span className={isMy ? 'font-myanmar' : ''}>
          {isMy ? 'ထုတ်ကုန်များသို့ ပြန်သွားရန်' : 'Back to Products'}
        </span>
      </button>
    </div>
  );

  if (detail.type === 'link') {
    return (
      <div className="w-full bg-white pt-[60px] min-h-[calc(100vh-80px)] flex flex-col">
        {backButton}
        <div className="flex-1 flex flex-col justify-center">
          <Reveal className="w-full py-12 px-4">
            <div className="max-w-[1154px] mx-auto flex justify-center">
              <img
                src={detail.logo}
                alt={detail.name}
                className={`${detail.logoClass} max-w-full h-auto object-contain animate-float-slow`}
                referrerPolicy="no-referrer"
              />
            </div>
          </Reveal>

          <Reveal className="w-full py-6 px-4" delayMs={80}>
            <div className="max-w-[1154px] mx-auto flex justify-center">
              <a
                href={detail.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-[365px] max-w-full h-[52px] bg-[#332d75] text-[#f9f9f9] rounded-lg flex items-center justify-center gap-2 text-[16px] font-medium shadow-[0_10px_24px_rgba(51,45,117,0.22)] hover:bg-[#251f5a] hover:-translate-y-0.5 transition-all duration-200"
              >
                <span>{detail.buttonLabel}</span>
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    );
  }

  const slides = detail.sections.map((s) => ({
    src: s.image,
    alt: `${detail.name} - ${s.title}`,
    caption: `${detail.name} · ${s.title}`,
  }));

  return (
    <div className="w-full bg-white pt-[60px] pb-12">
      {backButton}

      {/* Logo Header */}
      <section className="w-full py-10 px-4">
        <div className="max-w-[1154px] mx-auto flex justify-center">
          <img
            src={detail.logo}
            alt={detail.name}
            className={`${detail.logoClass} max-w-full h-auto object-contain`}
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 4 Interactive Showcase Sections with Lightbox */}
      {detail.sections.map((sec, idx) => (
        <Reveal key={sec.title} className="w-full py-6 px-4" delayMs={idx * 60}>
          <div className="max-w-[1154px] mx-auto">
            <h3 className="text-[20px] font-semibold text-[#332d75] text-center mb-5">
              {sec.title}
            </h3>
            <button
              type="button"
              onClick={() => setLightboxIdx(idx)}
              aria-label={`Zoom ${detail.name} ${sec.title}`}
              className="group relative w-full rounded-2xl overflow-hidden border border-[#332d75]/10 shadow-[0_6px_26px_rgba(51,45,117,0.06)] hover:shadow-[0_14px_38px_rgba(51,45,117,0.14)] transition-all duration-300 cursor-pointer block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332d75]"
            >
              <img
                src={sec.image}
                alt={`${detail.name} - ${sec.title}`}
                className="w-full h-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#332d75]/88 text-white text-[12.5px] font-medium opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 backdrop-blur-sm">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{isMy ? 'ချဲ့ကြည့်ရန်' : 'Preview'}</span>
              </span>
            </button>
          </div>
        </Reveal>
      ))}

      <ImageLightbox
        slides={slides}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
