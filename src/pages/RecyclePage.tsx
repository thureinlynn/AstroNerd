import { useState } from 'react';
import { ZoomIn } from 'lucide-react';
import { AliveIllustration } from '../components/AliveIllustration';
import { ImageLightbox } from '../components/ImageLightbox';
import { Reveal } from '../components/Reveal';
import { MY_RECYCLE_COPY } from '../data/myanmarData';
import { Language, RECYCLE_DATA } from '../data/siteData';
import { CAPACITY_SPECS } from '../utils/interactive';

interface RecyclePageProps {
  language: Language;
}

export function RecyclePage({ language }: RecyclePageProps) {
  const isMy = language === 'my';
  const copy = isMy ? MY_RECYCLE_COPY : RECYCLE_DATA;
  const [selectedCapacity, setSelectedCapacity] = useState<'500gb' | '1tb'>('500gb');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const spec = CAPACITY_SPECS[selectedCapacity];
  const gallerySlides = RECYCLE_DATA.gallery.map((src, i) => ({
    src,
    alt: `AstroNerd Recycled Drive Showcase ${i + 1}`,
    caption: `${isMy ? 'Recycle Drive နမူနာ' : 'Recycled Drive Showcase'} ${i + 1}`,
  }));

  return (
    <div className={`w-full bg-white ${isMy ? 'font-myanmar' : ''}`}>
      {/* Recycle Hero Banner */}
      <section
        className="w-full min-h-[380px] md:h-[440px] bg-cover bg-center bg-no-repeat relative flex items-center overflow-hidden"
        style={{ backgroundImage: `url("${RECYCLE_DATA.heroBg}")` }}
      >
        <div
          className="absolute inset-0 bg-gradient-to-r from-white/35 via-white/45 to-white/70 pointer-events-none"
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-[1154px] w-full mx-auto px-4 pt-20 pb-12 grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-8 rounded-2xl bg-white/72 backdrop-blur-sm p-6 border border-white/60 shadow-sm">
            <p className="text-[20px] sm:text-[22px] font-bold text-[#332d75] leading-[1.4] mb-3">
              {copy.heroQuote}
            </p>
            <p
              className={`text-[15.5px] font-normal text-[#332d75] text-left ${
                isMy ? 'leading-[1.85]' : 'leading-[1.68]'
              }`}
            >
              {copy.heroSub}
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Capacity Selector Section */}
      <section className="w-full py-16 px-4">
        <Reveal className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-5 md:col-start-2 flex justify-center">
            <img
              src={RECYCLE_DATA.capacitySection.image}
              alt="AstroNerd External Hard Drive"
              className={`w-[320px] sm:w-[365px] max-w-full h-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                selectedCapacity === '1tb' ? 'scale-105' : 'scale-100'
              }`}
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-6">
            <p className="text-[18px] font-bold text-[#332d75] leading-[24px] mb-4">
              {copy.capacitySection.label}
            </p>

            {/* Sliding Segmented Capacity Control */}
            <div
              role="group"
              aria-label={copy.capacitySection.label}
              className="relative inline-grid grid-cols-2 p-1 rounded-xl bg-[#f1f0f9] border border-[#332d75]/12 mb-6"
            >
              <span
                aria-hidden="true"
                className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-lg bg-[#332d75] shadow-md transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
                  selectedCapacity === '1tb' ? 'translate-x-full' : 'translate-x-0'
                }`}
              />
              {(['500gb', '1tb'] as const).map((id) => (
                <button
                  key={id}
                  type="button"
                  aria-pressed={selectedCapacity === id}
                  onClick={() => setSelectedCapacity(id)}
                  className={`relative z-10 px-6 py-2 text-[14.5px] font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                    selectedCapacity === id ? 'text-white' : 'text-[#332d75]/80 hover:text-[#332d75]'
                  }`}
                >
                  {CAPACITY_SPECS[id].label}
                </button>
              ))}
            </div>

            <div key={spec.id} className="animate-lang-swap space-y-4">
              <p
                className={`text-[15.5px] text-[#332d75] text-left ${
                  isMy ? 'leading-[1.85]' : 'leading-[1.68]'
                }`}
              >
                {isMy ? spec.mySummary : spec.enSummary}
              </p>
              <div className="h-2.5 w-full max-w-[360px] rounded-full bg-[#332d75]/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#332d75] to-[#635bff] origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  style={{ transform: `scaleX(${spec.percentFill / 100})` }}
                />
              </div>
              <div className="grid grid-cols-2 gap-4 max-w-[360px] pt-1 text-[14px] text-[#332d75]">
                <div>
                  <span className="text-[#332d75]/65 block text-[12px]">
                    {isMy ? 'ဓာတ်ပုံခန့်မှန်း' : 'Approx. photos'}
                  </span>
                  <span className="font-semibold tabular-nums text-[16px]">{spec.photosApprox}</span>
                </div>
                <div>
                  <span className="text-[#332d75]/65 block text-[12px]">
                    {isMy ? 'HD ဗီဒီယိုခန့်မှန်း' : 'Approx. HD video'}
                  </span>
                  <span className="font-semibold tabular-nums text-[16px]">
                    {spec.videoHoursApprox}
                  </span>
                </div>
              </div>
              <p className="text-[13.5px] text-[#332d75]/75">
                {isMy ? spec.myBestFor : spec.enBestFor}
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* What Your Company Does */}
      <section className="w-full py-10 px-4">
        <Reveal className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-6">
            <h2 className="text-[24px] font-semibold text-[#332d75] text-center md:text-left mb-5 leading-[1.4]">
              {copy.whatWeDo.title}
            </h2>
            <p
              className={`text-[15.5px] font-normal text-[#332d75]/88 text-left mb-5 ${
                isMy ? 'leading-[1.85]' : 'leading-[1.7]'
              }`}
            >
              {copy.whatWeDo.intro}
            </p>
            <ol
              className={`list-decimal pl-6 space-y-3 text-[15.5px] font-normal text-[#332d75]/88 text-left ${
                isMy ? 'leading-[1.85]' : 'leading-[1.7]'
              }`}
            >
              {copy.whatWeDo.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="group md:col-span-6 flex justify-center md:justify-end">
            <AliveIllustration
              src={RECYCLE_DATA.whatWeDo.image}
              alt={copy.whatWeDo.title}
              variant="builder"
              className="w-[360px] sm:w-[440px] max-w-full h-[280px] sm:h-[320px]"
              delayOffsetSec={0.2}
            />
          </div>
        </Reveal>
      </section>

      {/* Environmental Focus */}
      <section className="w-full py-10 px-4">
        <Reveal className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="group md:col-span-6 flex justify-center md:justify-start order-2 md:order-1">
            <AliveIllustration
              src={RECYCLE_DATA.environmentalFocus.image}
              alt={copy.environmentalFocus.title}
              variant="eco"
              className="w-[360px] sm:w-[440px] max-w-full h-[280px] sm:h-[320px]"
              delayOffsetSec={1.1}
            />
          </div>
          <div className="md:col-span-6 order-1 md:order-2">
            <h2 className="text-[24px] font-semibold text-[#332d75] text-center md:text-left mb-5 leading-[1.4]">
              {copy.environmentalFocus.title}
            </h2>
            <p
              className={`text-[15.5px] font-normal text-[#332d75]/88 text-left ${
                isMy ? 'leading-[1.88]' : 'leading-[1.72]'
              }`}
            >
              {copy.environmentalFocus.description}
            </p>
          </div>
        </Reveal>
      </section>

      {/* Quality products */}
      <section className="w-full py-10 px-4">
        <Reveal className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-6">
            <h2 className="text-[24px] font-semibold text-[#332d75] text-center md:text-left mb-5 leading-[1.4]">
              {copy.qualityProducts.title}
            </h2>
            <p
              className={`text-[15.5px] font-normal text-[#332d75]/88 text-left ${
                isMy ? 'leading-[1.88]' : 'leading-[1.72]'
              }`}
            >
              {copy.qualityProducts.description}
            </p>
          </div>
          <div className="group md:col-span-6 flex justify-center md:justify-end">
            <AliveIllustration
              src={RECYCLE_DATA.qualityProducts.image}
              alt={copy.qualityProducts.title}
              variant="workspace"
              className="w-[360px] sm:w-[440px] max-w-full h-[280px] sm:h-[320px]"
              delayOffsetSec={2.0}
            />
          </div>
        </Reveal>
      </section>

      {/* Interactive Bottom 2-column gallery with Lightbox */}
      <section className="w-full py-12 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[28px]">
          {RECYCLE_DATA.gallery.map((imgSrc, i) => (
            <Reveal key={imgSrc} delayMs={i * 90}>
              <button
                type="button"
                onClick={() => setLightboxIdx(i)}
                aria-label={`View gallery image ${i + 1}`}
                className="group relative w-full rounded-2xl overflow-hidden shadow-[0_6px_22px_rgba(51,45,117,0.08)] cursor-pointer block focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332d75]"
              >
                <img
                  src={imgSrc}
                  alt={`AstroNerd Recycled Drive Showcase ${i + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-[#1a1647]/0 group-hover:bg-[#1a1647]/30 transition-colors duration-200 flex items-center justify-center">
                  <span className="w-11 h-11 rounded-full bg-white/90 text-[#332d75] flex items-center justify-center opacity-0 scale-90 group-hover:opacity-100 group-hover:scale-100 transition-all duration-200 shadow-lg">
                    <ZoomIn className="w-5 h-5" />
                  </span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      <ImageLightbox
        slides={gallerySlides}
        activeIndex={lightboxIdx}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}
