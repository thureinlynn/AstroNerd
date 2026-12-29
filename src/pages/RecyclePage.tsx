import { MY_RECYCLE_COPY } from '../data/myanmarData';
import { Language, RECYCLE_DATA } from '../data/siteData';

interface RecyclePageProps {
  language: Language;
}

export function RecyclePage({ language }: RecyclePageProps) {
  const isMy = language === 'my';
  const copy = isMy ? MY_RECYCLE_COPY : RECYCLE_DATA;

  return (
    <div className={`w-full bg-white ${isMy ? 'font-myanmar' : ''}`}>
      {/* Recycle Hero Banner */}
      <section
        className="w-full h-[430px] bg-cover bg-center bg-no-repeat relative flex items-center"
        style={{ backgroundImage: `url("${RECYCLE_DATA.heroBg}")` }}
      >
        <div className="absolute inset-0 bg-white/25 pointer-events-none" aria-hidden="true" />
        <div className="relative z-10 max-w-[1154px] w-full mx-auto px-4 pt-12 grid grid-cols-1 md:grid-cols-12">
          <div className="md:col-span-5 md:col-start-8">
            <p className="text-[18px] sm:text-[19px] font-bold text-[#332d75] leading-[1.5] mb-5">
              {copy.heroQuote}
            </p>
            <p className="text-[15.5px] font-normal text-[#332d75] leading-[26px] text-justify max-w-[430px]">
              {copy.heroSub}
            </p>
          </div>
        </div>
      </section>

      {/* Spacer */}
      <div className="h-[88px]" />

      {/* Capacity Option Section */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-4 md:col-start-3 flex justify-center md:justify-start">
            <img
              src={RECYCLE_DATA.capacitySection.image}
              alt="AstroNerd External Hard Drive"
              className="w-[365px] max-w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-6 pt-2">
            <p className="text-[16px] font-bold text-[#332d75] leading-[24px] mb-4">
              {copy.capacitySection.label}
            </p>
            <p className="text-[16px] font-normal text-[#332d75] leading-[24px] whitespace-pre-wrap">
              {copy.capacitySection.options}
            </p>
          </div>
        </div>
      </section>

      {/* Spacer */}
      <div className="h-[88px]" />

      {/* What Your Company Does */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <h2 className="text-[24px] font-medium text-[#332d75] text-center mb-10 leading-[1.5]">
              {copy.whatWeDo.title}
            </h2>
            <p className="text-[16px] font-normal text-[#332d75] leading-[26px] text-justify mb-5">
              {copy.whatWeDo.intro}
            </p>
            <ol className="list-decimal pl-6 space-y-3 text-[16px] font-normal text-[#332d75] leading-[26px] text-justify">
              {copy.whatWeDo.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
          <div className="md:col-span-6 flex justify-center md:justify-end">
            <img
              src={RECYCLE_DATA.whatWeDo.image}
              alt={copy.whatWeDo.title}
              className="w-[464px] max-w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Environmental Focus */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6 flex justify-center md:justify-start order-2 md:order-1">
            <img
              src={RECYCLE_DATA.environmentalFocus.image}
              alt={copy.environmentalFocus.title}
              className="w-[464px] max-w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-6 order-1 md:order-2">
            <h2 className="text-[24px] font-medium text-[#332d75] text-center mb-10 leading-[1.5]">
              {copy.environmentalFocus.title}
            </h2>
            <p className="text-[16px] font-normal text-[#332d75] leading-[26px] text-justify">
              {copy.environmentalFocus.description}
            </p>
          </div>
        </div>
      </section>

      {/* Quality products */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-6">
            <h2 className="text-[24px] font-medium text-[#332d75] text-center mb-10 leading-[1.5]">
              {copy.qualityProducts.title}
            </h2>
            <p className="text-[16px] font-normal text-[#332d75] leading-[26px] text-justify">
              {copy.qualityProducts.description}
            </p>
          </div>
          <div className="md:col-span-6 flex justify-center md:justify-end">
            <img
              src={RECYCLE_DATA.qualityProducts.image}
              alt={copy.qualityProducts.title}
              className="w-[464px] max-w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>
      </section>

      {/* Bottom 2-column gallery */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-[30px]">
          {RECYCLE_DATA.gallery.map((imgSrc, i) => (
            <div key={imgSrc} className="w-full">
              <img
                src={imgSrc}
                alt={`AstroNerd Recycled Drive Showcase ${i + 1}`}
                className="w-full h-auto object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
