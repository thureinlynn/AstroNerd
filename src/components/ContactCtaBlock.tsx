import { MY_UI_STRINGS } from '../data/myanmarData';
import { CONTACT_LINKS, Language } from '../data/siteData';

interface ContactCtaBlockProps {
  heading: string;
  language: Language;
}

export function ContactCtaBlock({ heading, language }: ContactCtaBlockProps) {
  const contactLabel = language === 'my' ? MY_UI_STRINGS.contactUs : 'Contact us';

  return (
    <>
      {/* Heading Band */}
      <section className="w-full py-8 px-4">
        <div className="max-w-[1154px] mx-auto">
          <h2 className="text-[24px] font-medium text-[#332d75] text-center leading-[1.5]">
            {heading}
          </h2>
        </div>
      </section>

      {/* Illustration + Contact us label */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto flex flex-col items-center">
          <img
            src={CONTACT_LINKS.contactIllustration}
            alt={contactLabel}
            className="w-[365px] max-w-full h-auto object-contain"
            referrerPolicy="no-referrer"
          />
          <h3 className="text-[18.67px] font-medium text-[#332d75] text-center mt-4">
            {contactLabel}
          </h3>
        </div>
      </section>

      {/* Whatsapp / Viber Buttons */}
      <section className="w-full py-4 px-4">
        <div className="max-w-[1154px] mx-auto flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-8">
          <a
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="w-[264px] h-[51px] bg-[#332d75] text-[#f9f9f9] rounded-[3px] flex items-center justify-center text-[16px] font-normal hover:bg-[#28235d] transition-colors"
          >
            Whatsapp
          </a>
          <a
            href={CONTACT_LINKS.viber}
            target="_blank"
            rel="noopener noreferrer"
            className="w-[264px] h-[51px] bg-[#332d75] text-[#f9f9f9] rounded-[3px] flex items-center justify-center text-[16px] font-normal hover:bg-[#28235d] transition-colors"
          >
            Viber
          </a>
        </div>
      </section>
    </>
  );
}
