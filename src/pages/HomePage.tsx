import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowRight, ArrowUpRight, ChevronDown, X } from 'lucide-react';
import { AliveIllustration, IllustrationVariant } from '../components/AliveIllustration';
import { ContactCtaBlock } from '../components/ContactCtaBlock';
import { Reveal } from '../components/Reveal';
import { MY_HOME_COPY } from '../data/myanmarData';
import { CONTACT_LINKS, HOME_DATA, Language, RoutePath } from '../data/siteData';

interface HomePageProps {
  language: Language;
  onNavigate: (route: RoutePath) => void;
}

interface SolutionItem {
  indexLabel: string;
  title: string;
  image: string;
  description: string;
  variant: IllustrationVariant;
}

const ROW1_VARIANTS: IllustrationVariant[] = ['workspace', 'builder', 'commerce'];
const ROW2_VARIANTS: IllustrationVariant[] = ['checkout', 'design', 'payment'];

export function HomePage({ language, onNavigate }: HomePageProps) {
  const isMy = language === 'my';
  const heroRef = useRef<HTMLElement | null>(null);
  const [parallaxY, setParallaxY] = useState(0);
  const [activeSolution, setActiveSolution] = useState<SolutionItem | null>(null);

  const headline = isMy ? MY_HOME_COPY.headline : HOME_DATA.headline;
  const solutionsRow1: SolutionItem[] = HOME_DATA.solutionsRow1.map((item, idx) => ({
    ...item,
    indexLabel: `0${idx + 1}`,
    variant: ROW1_VARIANTS[idx],
    title: isMy ? MY_HOME_COPY.solutionsRow1[idx].title : item.title,
    description: isMy ? MY_HOME_COPY.solutionsRow1[idx].description : item.description,
  }));
  const solutionsRow2: SolutionItem[] = HOME_DATA.solutionsRow2.map((item, idx) => ({
    ...item,
    indexLabel: `0${idx + 4}`,
    variant: ROW2_VARIANTS[idx],
    title: isMy ? MY_HOME_COPY.solutionsRow2[idx].title : item.title,
    description: isMy ? MY_HOME_COPY.solutionsRow2[idx].description : item.description,
  }));
  const appsHeading = isMy ? MY_HOME_COPY.appsHeading : HOME_DATA.appsHeading;
  const clientSupportTitle = isMy
    ? MY_HOME_COPY.clientSupport.title
    : HOME_DATA.clientSupport.title;
  const clientSupportDesc = isMy
    ? MY_HOME_COPY.clientSupport.description
    : HOME_DATA.clientSupport.description;
  const ctaHeading = isMy ? MY_HOME_COPY.ctaHeading : HOME_DATA.ctaHeading;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        const clamped = Math.min(window.scrollY, 540);
        setParallaxY(clamped * 0.16);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    if (!activeSolution) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveSolution(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeSolution]);

  const handleHeroPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    heroRef.current.style.setProperty('--spot-x', `${x.toFixed(1)}%`);
    heroRef.current.style.setProperty('--spot-y', `${y.toFixed(1)}%`);
    heroRef.current.style.setProperty('--spot-o', '1');
  };

  const handleHeroPointerLeave = () => {
    heroRef.current?.style.setProperty('--spot-o', '0');
  };

  const scrollToSolutions = () => {
    const target = document.getElementById('solutions');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSolutionCard = (item: SolutionItem, index: number, delayBase: number) => (
    <Reveal key={item.title} delayMs={index * 70}>
      <button
        type="button"
        onClick={() => setActiveSolution(item)}
        className="group relative w-full h-full flex flex-col text-left p-6 sm:p-7 rounded-3xl bg-white border border-[#332d75]/10 shadow-[0_6px_24px_rgba(51,45,117,0.04)] hover:border-[#332d75]/28 hover:shadow-[0_18px_42px_rgba(51,45,117,0.12)] hover:-translate-y-1.5 active:scale-[0.99] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#332d75]"
      >
        <div className="w-full h-[215px] flex items-center justify-center">
          <AliveIllustration
            src={item.image}
            alt={item.title}
            variant={item.variant}
            delayOffsetSec={delayBase + index * 0.85}
            className="w-full h-full"
            imgClassName="max-w-[92%] max-h-[92%] object-contain"
          />
        </div>

        <div className="mt-4 flex items-baseline justify-between gap-3 w-full">
          <h2
            className={`text-[21px] sm:text-[22px] font-semibold text-[#332d75] leading-[1.35] ${
              isMy ? 'font-myanmar' : ''
            }`}
          >
            {item.title}
          </h2>
          <span
            aria-hidden="true"
            className="text-[12.5px] font-medium tabular-nums text-[#332d75]/40 shrink-0"
          >
            {item.indexLabel}
          </span>
        </div>

        <p
          className={`mt-3 text-[15px] text-[#332d75]/82 font-normal text-left line-clamp-4 flex-1 ${
            isMy ? 'font-myanmar leading-[1.85]' : 'leading-[1.68]'
          }`}
        >
          {item.description}
        </p>

        <div className="mt-5 pt-4 border-t border-[#332d75]/8 w-full flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#332d75] group-hover:text-[#f43f5e] transition-colors">
            <span>{isMy ? 'အသေးစိတ်ကြည့်ရန်' : 'Explore details'}</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </span>
        </div>
      </button>
    </Reveal>
  );

  return (
    <div className={`w-full bg-white ${isMy ? 'font-myanmar' : ''}`}>
      {/* Hero Banner — Creative Responsive Cover (Full Uncropped Art on Mobile + Parallax Spotlight on Desktop) */}
      <section
        ref={heroRef}
        onPointerMove={handleHeroPointerMove}
        onPointerLeave={handleHeroPointerLeave}
        aria-label="AstroNerd Hero Banner"
        className="relative w-full overflow-hidden bg-gradient-to-br from-[#061c47] via-[#1b2b6b] to-[#332d75]"
        style={
          {
            '--spot-x': '50%',
            '--spot-y': '50%',
            '--spot-o': '0',
          } as React.CSSProperties
        }
      >
        {/* Subtle decorative ambient orbital geometry inspired by the AstroNerd HUD artwork */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -top-28 -right-24 w-[380px] h-[380px] md:w-[560px] md:h-[560px] text-white/[0.07] animate-orbit-slow"
          fill="none"
        >
          <circle cx="300" cy="300" r="240" stroke="currentColor" strokeWidth="1" strokeDasharray="8 14" />
          <circle cx="300" cy="300" r="185" stroke="currentColor" strokeWidth="1" strokeDasharray="24 10" />
          <circle cx="300" cy="300" r="130" stroke="currentColor" strokeWidth="0.75" />
        </svg>

        {/* Desktop Panoramic Cover with Smooth Parallax + Pointer Spotlight */}
        <div className="hidden md:block relative w-full h-[500px] lg:h-[550px]">
          <div
            className="absolute inset-0 bg-cover bg-[center_58%] bg-no-repeat will-change-transform"
            style={{
              backgroundImage: `url("${HOME_DATA.heroBg}")`,
              transform: `translate3d(0, ${parallaxY}px, 0) scale(1.03)`,
            }}
          />
          {/* Pointer-reactive subtle radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{
              opacity: 'var(--spot-o)',
              background:
                'radial-gradient(460px circle at var(--spot-x) var(--spot-y), rgba(244, 63, 94, 0.14), rgba(99, 102, 241, 0.08) 42%, transparent 72%)',
            }}
          />
          {/* Gentle depth vignette */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1840]/42 via-transparent to-[#071a42]/24"
          />

          {/* Clean Scroll-Down Cue */}
          <button
            type="button"
            onClick={scrollToSolutions}
            aria-label={isMy ? 'ဝန်ဆောင်မှုများသို့ ဆင်းရန်' : 'Scroll to solutions'}
            className="absolute bottom-11 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/14 hover:bg-white/24 border border-white/25 backdrop-blur-md text-white text-[13px] font-medium transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span>{isMy ? 'လေ့လာရန်' : 'Explore solutions'}</span>
            <ChevronDown className="w-4 h-4 animate-cue-bounce" />
          </button>
        </div>

        {/* Mobile Creative Cover Showcase — Full Uncropped 16:9 Framed Artwork + Value Prop + Wave */}
        <div className="md:hidden relative z-10 pt-[78px] pb-14 px-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[300px] h-[180px] rounded-full blur-3xl opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(244,63,94,0.38) 0%, rgba(79,70,229,0.28) 55%, transparent 100%)',
            }}
          />

          {/* Elevated uncropped artwork frame */}
          <div className="relative max-w-[440px] mx-auto animate-float-slow">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_22px_50px_rgba(3,10,32,0.62)] ring-1 ring-white/20 bg-[#0b2355]">
              <img
                src={HOME_DATA.heroBg}
                alt="AstroNerd"
                className="w-full aspect-[16/9] object-cover object-center block"
                referrerPolicy="no-referrer"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.04] to-white/[0.12]"
              />
            </div>

            <svg
              aria-hidden="true"
              viewBox="0 0 80 80"
              className="pointer-events-none absolute -bottom-5 -right-3 w-16 h-16 text-[#f43f5e]/55 animate-orbit-reverse"
              fill="none"
            >
              <circle cx="40" cy="40" r="30" stroke="currentColor" strokeWidth="1.5" strokeDasharray="10 8" />
              <circle cx="40" cy="40" r="21" stroke="white" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="6 6" />
            </svg>
          </div>

          <div className="relative mt-7 max-w-[360px] mx-auto text-center">
            <h1
              className={`text-[22px] sm:text-[25px] font-semibold text-white text-balance tracking-tight ${
                isMy ? 'leading-[1.55]' : 'leading-[1.35]'
              }`}
            >
              {headline}
            </h1>
            <div className="mt-5 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('/services')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-white text-[#332d75] text-[14px] font-semibold shadow-[0_8px_22px_rgba(3,10,32,0.35)] active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
              >
                <span>{isMy ? 'ဝန်ဆောင်မှုများ' : 'Explore Services'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="inline-flex items-center gap-1 px-4 py-2.5 rounded-full border border-white/30 bg-white/10 backdrop-blur-sm text-white text-[14px] font-medium active:scale-95 transition-transform cursor-pointer whitespace-nowrap"
              >
                <span>{isMy ? 'ဆက်သွယ်ရန်' : 'Contact'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Organic Wave Transition to White Content Canvas */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 56"
          preserveAspectRatio="none"
          className="block w-full h-[30px] md:h-[42px] relative z-10 -mb-px"
        >
          <path
            d="M0,26 C240,56 480,0 720,24 C960,48 1200,4 1440,26 L1440,56 L0,56 Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      {/* Main Headline (Desktop; mobile headline is integrated into the hero showcase above) */}
      <section id="solutions" className="hidden md:block w-full pt-12 pb-8 px-4 scroll-mt-[72px]">
        <Reveal className="max-w-[780px] mx-auto">
          <h1
            className={`text-[30px] lg:text-[36px] font-semibold text-[#332d75] text-center text-balance tracking-tight ${
              isMy ? 'leading-[1.55]' : 'leading-[1.28]'
            }`}
          >
            {headline}
          </h1>
        </Reveal>
      </section>

      {/* Services Grid Row 1: Website, Application, Online Store */}
      <section className="w-full py-5 px-4 scroll-mt-[72px]">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[28px]">
          {solutionsRow1.map((item, idx) => renderSolutionCard(item, idx, 0))}
        </div>
      </section>

      {/* Services Grid Row 2: POS, UI UX, Payment */}
      <section className="w-full py-5 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-[28px]">
          {solutionsRow2.map((item, idx) => renderSolutionCard(item, idx, 1.3))}
        </div>
      </section>

      {/* Apps are in service heading */}
      <section className="w-full pt-14 pb-4 px-4">
        <Reveal className="max-w-[1154px] mx-auto">
          <h2 className="text-[22px] sm:text-[24px] leading-[1.4] text-[#332d75] text-center font-semibold">
            {appsHeading}
          </h2>
        </Reveal>
      </section>

      {/* 6 Apps in Service Interactive Dock */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
          {HOME_DATA.appsInService.map((app, idx) => (
            <Reveal key={app.name} delayMs={idx * 55}>
              <a
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={app.name}
                className="group flex flex-col items-center p-4 rounded-2xl border border-transparent hover:border-[#332d75]/12 hover:bg-[#f7f7fc] hover:-translate-y-1.5 hover:shadow-[0_12px_28px_rgba(51,45,117,0.1)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              >
                <div className="w-[120px] sm:w-[136px] max-w-full aspect-square flex items-center justify-center">
                  <img
                    src={app.image}
                    alt={app.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-106"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-[14.5px] leading-[22px] text-[#332d75] font-medium text-center">
                  <span>{app.name}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-80 group-hover:translate-x-0" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Client Support Section with Living Character Motion */}
      <section className="w-full py-12 px-4">
        <Reveal className="max-w-[1154px] mx-auto rounded-3xl border border-[#332d75]/10 bg-white p-7 sm:p-11 shadow-[0_8px_32px_rgba(51,45,117,0.05)] grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="group md:col-span-5 flex justify-center">
            <AliveIllustration
              src={HOME_DATA.clientSupport.image}
              alt={clientSupportTitle}
              variant="support"
              className="w-[240px] sm:w-[280px] max-w-full h-[220px] sm:h-[240px]"
              delayOffsetSec={0.9}
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="text-[24px] sm:text-[28px] font-semibold text-[#332d75] text-center md:text-left mb-4 leading-[1.35]">
              {clientSupportTitle}
            </h2>
            <p
              className={`text-[15.5px] text-[#332d75]/86 text-left font-normal max-w-[62ch] mx-auto md:mx-0 ${
                isMy ? 'font-myanmar leading-[1.88]' : 'leading-[1.72]'
              }`}
            >
              {clientSupportDesc}
            </p>
            <div className="mt-6 flex justify-center md:justify-start">
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="group inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#332d75] hover:text-[#f43f5e] transition-colors cursor-pointer"
              >
                <span>{isMy ? 'ဆက်သွယ်ရန် စာမျက်နှာသို့' : 'Go to Contact page'}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact CTA */}
      <ContactCtaBlock heading={ctaHeading} language={language} />

      {/* Solution Detail Quick-View Modal — Portaled to document.body so ALWAYS centered in mobile & desktop viewports */}
      {activeSolution &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={activeSolution.title}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          >
            <div
              className="fixed inset-0 bg-[#0d1024]/58 backdrop-blur-xs animate-backdrop-fade"
              onClick={() => setActiveSolution(null)}
              aria-hidden="true"
            />
            <div className="relative z-10 w-full max-w-[560px] bg-white rounded-3xl shadow-2xl border border-[#332d75]/12 p-6 sm:p-8 animate-modal-in max-h-[88dvh] overflow-y-auto my-auto">
              <button
                type="button"
                aria-label="Close details"
                onClick={() => setActiveSolution(null)}
                className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full flex items-center justify-center bg-[#f4f4fa] text-[#332d75]/80 hover:text-[#332d75] hover:bg-[#332d75]/12 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex flex-col items-center text-center">
                <div className="w-full max-w-[260px] h-[185px] flex items-center justify-center">
                  <AliveIllustration
                    src={activeSolution.image}
                    alt={activeSolution.title}
                    variant={activeSolution.variant}
                    className="w-full h-full"
                    imgClassName="max-w-[92%] max-h-[92%] object-contain"
                  />
                </div>

                <h3
                  className={`text-[23px] sm:text-[25px] font-semibold text-[#332d75] mt-3 leading-[1.35] ${
                    isMy ? 'font-myanmar' : ''
                  }`}
                >
                  {activeSolution.title}
                </h3>

                <p
                  className={`text-[15px] sm:text-[15.5px] text-[#332d75]/88 text-left mt-4 ${
                    isMy ? 'font-myanmar leading-[1.88]' : 'leading-[1.72]'
                  }`}
                >
                  {activeSolution.description}
                </p>

                <div className="mt-7 w-full flex flex-col sm:flex-row gap-3 justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveSolution(null);
                      onNavigate('/services');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 h-[48px] rounded-xl bg-[#332d75] text-white text-[14.5px] font-semibold hover:bg-[#251f5a] active:scale-[0.98] transition-all cursor-pointer"
                  >
                    <span>{isMy ? 'ဝန်ဆောင်မှု ရွေးချယ်ရန်' : 'View Service Options'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href={CONTACT_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 h-[48px] rounded-xl border border-[#332d75]/30 text-[#332d75] text-[14.5px] font-semibold hover:bg-[#f4f4fa] active:scale-[0.98] transition-all"
                  >
                    <span>{isMy ? 'Whatsapp ဖြင့်မေးမြန်းရန်' : 'Ask on Whatsapp'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
