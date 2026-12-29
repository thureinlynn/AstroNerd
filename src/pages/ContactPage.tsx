import { MY_CONTACT_COPY } from '../data/myanmarData';
import { CONTACT_DATA, CONTACT_LINKS, Language } from '../data/siteData';

interface ContactPageProps {
  language: Language;
}

export function ContactPage({ language }: ContactPageProps) {
  const isMy = language === 'my';
  const copy = isMy ? MY_CONTACT_COPY : CONTACT_DATA;

  return (
    <div className={`w-full bg-white pt-[56px] ${isMy ? 'font-myanmar' : ''}`}>
      {/* Page Title */}
      <section className="w-full h-[183px] flex items-center justify-center px-4">
        <h1 className="text-[36px] sm:text-[45.33px] font-medium text-[#332d75] text-center leading-tight">
          {copy.pageTitle}
        </h1>
      </section>

      {/* Illustration */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto flex justify-center">
          <img
            src={CONTACT_DATA.image}
            alt={copy.pageTitle}
            className="w-[365px] max-w-full h-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Eastern Region */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto">
          <p className="text-[22px] font-bold text-[#332d75] text-center mb-10">
            {copy.eastern.region}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-center">
            <div className="space-y-4">
              <p className="text-[16px] font-bold text-[#332d75]">{copy.eastern.name}</p>
              <p className="text-[14px] font-normal text-[#332d75]">{copy.eastern.role}</p>
            </div>
            <div className="space-y-4">
              <p className="text-[16px] font-normal text-[#332d75]">
                <a
                  href={`tel:${copy.eastern.phone.replace(/\s+/g, '')}`}
                  className="hover:underline"
                >
                  {copy.eastern.phone}
                </a>
              </p>
              <p className="text-[16px] font-normal text-[#332d75]">
                <a href={`mailto:${copy.eastern.email}`} className="hover:underline">
                  {copy.eastern.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Outlined Whatsapp / Viber Buttons */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
          <a
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-[266px] h-[36px] border border-[#332d75] rounded-[4px] bg-transparent text-[#332d75] flex items-center justify-center text-[15px] font-normal hover:bg-[#332d75] hover:text-[#f9f9f9] transition-colors"
          >
            Whatsapp
          </a>
          <a
            href={CONTACT_LINKS.viber}
            target="_blank"
            rel="noopener noreferrer"
            className="w-[266px] h-[36px] border border-[#332d75] rounded-[4px] bg-transparent text-[#332d75] flex items-center justify-center text-[15px] font-normal hover:bg-[#332d75] hover:text-[#f9f9f9] transition-colors"
          >
            Viber
          </a>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-[1154px] mx-auto px-4 py-2">
        <hr className="border-t border-[#d9d9d9]" />
      </div>

      {/* Western Region */}
      <section className="w-full py-8 px-4">
        <div className="max-w-[1154px] mx-auto">
          <p className="text-[22px] font-bold text-[#332d75] text-center mb-10">
            {copy.western.region}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-center">
            <div className="space-y-4">
              <p className="text-[16px] font-bold text-[#332d75]">{copy.western.name}</p>
              <p className="text-[14px] font-normal text-[#332d75]">{copy.western.role}</p>
            </div>
            <div className="space-y-4">
              <p className="text-[16px] font-normal text-[#332d75]">
                <a
                  href={`tel:${copy.western.phone.replace(/\s+/g, '')}`}
                  className="hover:underline"
                >
                  {copy.western.phone}
                </a>
              </p>
              <p className="text-[16px] font-normal text-[#332d75]">
                <a href={`mailto:${copy.western.email}`} className="hover:underline">
                  {copy.western.email}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
