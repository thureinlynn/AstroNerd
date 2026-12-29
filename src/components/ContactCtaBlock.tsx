import { ArrowUpRight } from 'lucide-react';
import { MY_UI_STRINGS } from '../data/myanmarData';
import { CONTACT_LINKS, Language } from '../data/siteData';
import { AliveIllustration } from './AliveIllustration';
import { Reveal } from './Reveal';

interface ContactCtaBlockProps {
  heading: string;
  language: Language;
}

export function ContactCtaBlock({ heading, language }: ContactCtaBlockProps) {
  const isMy = language === 'my';
  const contactLabel = isMy ? MY_UI_STRINGS.contactUs : 'Contact us';

  return (
    <Reveal className="w-full py-12 px-4">
      <div className="max-w-[1154px] mx-auto rounded-3xl bg-gradient-to-b from-[#f5f5fc] via-[#fafafe] to-white border border-[#332d75]/10 py-12 px-6 sm:px-10 shadow-[0_10px_36px_rgba(51,45,117,0.05)]">
        <h2
          className={`text-[24px] sm:text-[28px] font-semibold text-[#332d75] text-center leading-[1.4] text-balance max-w-[680px] mx-auto ${
            isMy ? 'font-myanmar leading-[1.55]' : ''
          }`}
        >
          {heading}
        </h2>

        <div className="group flex flex-col items-center mt-8">
          <AliveIllustration
            src={CONTACT_LINKS.contactIllustration}
            alt={contactLabel}
            variant="contact"
            className="w-[290px] sm:w-[340px] max-w-full h-[220px] sm:h-[250px]"
            delayOffsetSec={0.6}
          />
          <h3 className="text-[19px] font-semibold text-[#332d75] text-center mt-3">
            {contactLabel}
          </h3>
        </div>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
          <a
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-[244px] h-[50px] bg-[#332d75] text-[#f9f9f9] rounded-xl flex items-center justify-center gap-2 text-[15.5px] font-medium shadow-[0_8px_20px_rgba(51,45,117,0.22)] hover:bg-[#251f5a] hover:-translate-y-0.5 hover:shadow-[0_12px_26px_rgba(51,45,117,0.3)] active:scale-[0.98] transition-all duration-200"
          >
            <span>Whatsapp</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={CONTACT_LINKS.viber}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-[244px] h-[50px] bg-white border border-[#332d75]/80 text-[#332d75] rounded-xl flex items-center justify-center gap-2 text-[15.5px] font-medium hover:bg-[#332d75] hover:text-white hover:-translate-y-0.5 active:scale-[0.98] transition-all duration-200"
          >
            <span>Viber</span>
            <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </Reveal>
  );
}
