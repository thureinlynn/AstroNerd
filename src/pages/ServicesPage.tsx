import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AliveIllustration, IllustrationVariant } from '../components/AliveIllustration';
import { ContactCtaBlock } from '../components/ContactCtaBlock';
import { Reveal } from '../components/Reveal';
import { MY_SERVICES_COPY } from '../data/myanmarData';
import { Language, SERVICES_DATA } from '../data/siteData';

interface ServicesPageProps {
  language: Language;
}

type FilterKey = 'all' | 0 | 1 | 2;
const CATEGORY_VARIANTS: IllustrationVariant[] = ['workspace', 'builder', 'commerce'];

export function ServicesPage({ language }: ServicesPageProps) {
  const isMy = language === 'my';
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [openClause, setOpenClause] = useState<number>(0);

  const pageTitle = isMy ? MY_SERVICES_COPY.pageTitle : SERVICES_DATA.pageTitle;
  const categories = SERVICES_DATA.categories.map((cat, idx) => ({
    ...cat,
    idx,
    variant: CATEGORY_VARIANTS[idx],
    title: isMy ? MY_SERVICES_COPY.categories[idx].title : cat.title,
    subtitle: isMy ? MY_SERVICES_COPY.categories[idx].subtitle : cat.subtitle,
    columns: isMy ? MY_SERVICES_COPY.categories[idx].columns : cat.columns,
  }));
  const visibleCategories =
    activeFilter === 'all' ? categories : categories.filter((c) => c.idx === activeFilter);

  const agreements = isMy ? MY_SERVICES_COPY.agreements : SERVICES_DATA.agreements;
  const ctaHeading = isMy ? MY_SERVICES_COPY.ctaHeading : SERVICES_DATA.ctaHeading;

  const filterTabs: Array<{ key: FilterKey; label: string }> = isMy
    ? [
        { key: 'all', label: 'အားလုံး' },
        { key: 0, label: 'Website' },
        { key: 1, label: 'App' },
        { key: 2, label: 'Online Store' },
      ]
    : [
        { key: 'all', label: 'All Services' },
        { key: 0, label: 'Website' },
        { key: 1, label: 'Application' },
        { key: 2, label: 'Online Store' },
      ];

  const proseClass = isMy ? 'text-left leading-[1.88]' : 'text-left leading-[1.72]';

  const clauses = [
    {
      heading: agreements.purposeHeading,
      content: <p className={proseClass}>{agreements.purposeText}</p>,
    },
    {
      heading: agreements.developerHeading,
      content: (
        <div className={`space-y-2.5 ${proseClass}`}>
          {agreements.developerItems.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>
      ),
    },
    {
      heading: agreements.timelineHeading,
      content: (
        <div className={`space-y-3 ${proseClass}`}>
          <p>{agreements.timelineText}</p>
          <p className="font-semibold underline pt-1">{agreements.feesHeading}</p>
          <p>{agreements.feesText}</p>
        </div>
      ),
    },
    {
      heading: agreements.noteHeading,
      content: isMy ? (
        <div className={`space-y-3 ${proseClass}`}>
          {agreements.notes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </div>
      ) : (
        <ol className={`list-decimal pl-6 space-y-3 ${proseClass}`}>
          {agreements.notes.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ol>
      ),
    },
    {
      heading: agreements.maintenanceHeading,
      content: (
        <div className={`space-y-3 ${proseClass}`}>
          {agreements.maintenanceParagraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div className={`w-full bg-white pt-[60px] ${isMy ? 'font-myanmar' : ''}`}>
      {/* Page Title */}
      <section className="w-full py-12 sm:py-16 flex flex-col items-center justify-center px-4 gap-6">
        <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#332d75] text-center leading-tight text-balance">
          {pageTitle}
        </h1>

        {/* Interactive Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter service categories"
          className="inline-flex flex-wrap justify-center gap-1 p-1 rounded-xl bg-[#f3f2fa] border border-[#332d75]/10"
        >
          {filterTabs.map((tab) => {
            const active = activeFilter === tab.key;
            return (
              <button
                key={String(tab.key)}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(tab.key)}
                className={`px-4 py-2 text-[13.5px] font-medium rounded-lg transition-all duration-200 cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#332d75] text-white shadow-sm'
                    : 'text-[#332d75]/80 hover:text-[#332d75] hover:bg-white/60'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Service Categories */}
      <div key={String(activeFilter)} className="animate-lang-swap">
        {visibleCategories.map((cat) => (
          <Reveal key={cat.title} className="max-w-[1154px] mx-auto px-4 mb-10">
            <div className="group rounded-3xl border border-[#332d75]/10 bg-white shadow-[0_6px_24px_rgba(51,45,117,0.04)] p-6 sm:p-10">
              {/* Top Summary Row */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center mb-8">
                <div className="md:col-span-4 flex justify-center">
                  <AliveIllustration
                    src={cat.image}
                    alt={cat.title}
                    variant={cat.variant}
                    className="w-[190px] h-[165px]"
                    delayOffsetSec={cat.idx * 0.9}
                  />
                </div>
                <div className="md:col-span-8">
                  <h2 className="text-[20px] sm:text-[23px] font-semibold text-[#332d75] leading-[1.4] mb-2.5 text-center md:text-left">
                    {cat.title}
                  </h2>
                  <p className={`text-[15.5px] font-normal text-[#332d75]/85 ${proseClass}`}>
                    {cat.subtitle}
                  </p>
                </div>
              </div>

              {/* Columns Row */}
              <div
                className={`grid grid-cols-1 sm:grid-cols-2 ${
                  cat.columns.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
                } gap-5`}
              >
                {cat.columns.map((col) => (
                  <div
                    key={col.heading}
                    className="p-5 rounded-2xl bg-[#f7f7fc] border border-[#332d75]/8 hover:border-[#332d75]/22 transition-colors"
                  >
                    <p className="text-[15.5px] font-semibold text-[#332d75] text-center mb-3.5">
                      {col.heading}
                    </p>
                    <ul
                      className={`list-[square] pl-5 space-y-2.5 text-[14px] text-[#332d75]/90 font-normal ${
                        isMy ? 'leading-[1.78]' : 'leading-[1.6]'
                      }`}
                    >
                      {col.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Project implementation and agreements — Interactive Accordion */}
      <section className="w-full py-10 px-4">
        <Reveal className="max-w-[920px] mx-auto">
          <h2 className="text-[22px] sm:text-[25px] font-semibold text-[#332d75] text-center mb-6">
            {agreements.heading}
          </h2>

          <div className="group flex justify-center mb-8">
            <AliveIllustration
              src={SERVICES_DATA.agreements.image}
              alt={agreements.heading}
              variant="payment"
              className="w-[260px] h-[200px]"
              delayOffsetSec={0.5}
            />
          </div>

          <div className="divide-y divide-[#332d75]/12 border-y border-[#332d75]/12">
            {clauses.map((clause, idx) => {
              const isOpen = openClause === idx;
              return (
                <div key={clause.heading}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenClause(isOpen ? -1 : idx)}
                    className="w-full py-5 px-2 flex items-center justify-between gap-4 text-left text-[15.5px] sm:text-[16.5px] font-semibold text-[#332d75] hover:text-[#241f5a] transition-colors cursor-pointer"
                  >
                    <span>{clause.heading}</span>
                    <ChevronDown
                      className={`w-5 h-5 shrink-0 text-[#332d75]/70 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden px-2 text-[14.5px] sm:text-[15px] text-[#332d75]/90">
                      {clause.content}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      </section>

      {/* Contact CTA */}
      <ContactCtaBlock heading={ctaHeading} language={language} />
    </div>
  );
}
