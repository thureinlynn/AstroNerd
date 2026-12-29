import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Phone } from 'lucide-react';
import { AliveIllustration } from '../components/AliveIllustration';
import { Reveal } from '../components/Reveal';
import { MY_CONTACT_COPY } from '../data/myanmarData';
import { CONTACT_DATA, CONTACT_LINKS, Language } from '../data/siteData';

interface ContactPageProps {
  language: Language;
}

export function ContactPage({ language }: ContactPageProps) {
  const isMy = language === 'my';
  const copy = isMy ? MY_CONTACT_COPY : CONTACT_DATA;
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Ignore clipboard failures in restricted environments
    }
  };

  const renderRegionCard = (
    region: typeof copy.eastern,
    prefix: string,
    showButtons: boolean
  ) => (
    <Reveal className="max-w-[920px] mx-auto rounded-3xl border border-[#332d75]/10 bg-white shadow-[0_8px_28px_rgba(51,45,117,0.05)] p-7 sm:p-10">
      <p className="text-[22px] font-semibold text-[#332d75] text-center mb-8">
        {region.region}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-center md:text-left">
        <div className="space-y-2 md:pl-6">
          <p className="text-[18px] font-semibold text-[#332d75]">{region.name}</p>
          <p className="text-[14.5px] font-normal text-[#332d75]/75">{region.role}</p>
        </div>
        <div className="space-y-3">
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <Phone className="w-4 h-4 text-[#332d75]/65 shrink-0" />
            <a
              href={`tel:${region.phone.replace(/\s+/g, '')}`}
              className="text-[15.5px] text-[#332d75] hover:underline tabular-nums"
            >
              {region.phone}
            </a>
            <button
              type="button"
              aria-label={`Copy ${region.region} phone number`}
              onClick={() => handleCopy(region.phone, `${prefix}-phone`)}
              className="p-1.5 rounded-md text-[#332d75]/60 hover:text-[#332d75] hover:bg-[#332d75]/8 transition-colors cursor-pointer"
            >
              {copiedKey === `${prefix}-phone` ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          <div className="flex items-center justify-center md:justify-start gap-2.5">
            <Mail className="w-4 h-4 text-[#332d75]/65 shrink-0" />
            <a
              href={`mailto:${region.email}`}
              className="text-[15.5px] text-[#332d75] hover:underline break-all"
            >
              {region.email}
            </a>
            <button
              type="button"
              aria-label={`Copy ${region.region} email`}
              onClick={() => handleCopy(region.email, `${prefix}-email`)}
              className="p-1.5 rounded-md text-[#332d75]/60 hover:text-[#332d75] hover:bg-[#332d75]/8 transition-colors cursor-pointer shrink-0"
            >
              {copiedKey === `${prefix}-email` ? (
                <Check className="w-4 h-4 text-emerald-600" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>
          {copiedKey?.startsWith(prefix) && (
            <p className="text-[12.5px] text-emerald-700 font-medium animate-lang-swap">
              {isMy ? 'ကူးယူပြီးပါပြီ!' : 'Copied to clipboard!'}
            </p>
          )}
        </div>
      </div>

      {showButtons && (
        <div className="mt-8 pt-6 border-t border-[#332d75]/10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={CONTACT_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-[240px] h-[46px] bg-[#332d75] text-white rounded-xl flex items-center justify-center gap-2 text-[15px] font-medium hover:bg-[#251f5a] hover:-translate-y-0.5 transition-all duration-200"
          >
            <span>Whatsapp</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a
            href={CONTACT_LINKS.viber}
            target="_blank"
            rel="noopener noreferrer"
            className="group w-full sm:w-[240px] h-[46px] border border-[#332d75] rounded-xl bg-white text-[#332d75] flex items-center justify-center gap-2 text-[15px] font-medium hover:bg-[#332d75] hover:text-white hover:-translate-y-0.5 transition-all duration-200"
          >
            <span>Viber</span>
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      )}
    </Reveal>
  );

  return (
    <div className={`w-full bg-white pt-[60px] pb-16 ${isMy ? 'font-myanmar' : ''}`}>
      {/* Page Title */}
      <section className="w-full py-12 sm:py-16 flex items-center justify-center px-4">
        <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#332d75] text-center leading-tight">
          {copy.pageTitle}
        </h1>
      </section>

      {/* Alive Illustration */}
      <section className="w-full pb-10 px-4">
        <div className="group max-w-[1154px] mx-auto flex justify-center">
          <AliveIllustration
            src={CONTACT_DATA.image}
            alt={copy.pageTitle}
            variant="contact"
            className="w-[300px] sm:w-[350px] max-w-full h-[230px] sm:h-[260px]"
            delayOffsetSec={0.4}
          />
        </div>
      </section>

      <div className="px-4 space-y-6">
        {renderRegionCard(copy.eastern, 'east', true)}
        {renderRegionCard(copy.western, 'west', false)}
      </div>
    </div>
  );
}
