import { ContactCtaBlock } from '../components/ContactCtaBlock';
import { MY_SERVICES_COPY } from '../data/myanmarData';
import { Language, SERVICES_DATA } from '../data/siteData';

interface ServicesPageProps {
  language: Language;
}

export function ServicesPage({ language }: ServicesPageProps) {
  const isMy = language === 'my';
  const pageTitle = isMy ? MY_SERVICES_COPY.pageTitle : SERVICES_DATA.pageTitle;
  const categories = SERVICES_DATA.categories.map((cat, idx) => ({
    ...cat,
    title: isMy ? MY_SERVICES_COPY.categories[idx].title : cat.title,
    subtitle: isMy ? MY_SERVICES_COPY.categories[idx].subtitle : cat.subtitle,
    columns: isMy ? MY_SERVICES_COPY.categories[idx].columns : cat.columns,
  }));
  const agreements = isMy ? MY_SERVICES_COPY.agreements : SERVICES_DATA.agreements;
  const ctaHeading = isMy ? MY_SERVICES_COPY.ctaHeading : SERVICES_DATA.ctaHeading;

  return (
    <div className={`w-full bg-white pt-[56px] ${isMy ? 'font-myanmar' : ''}`}>
      {/* Page Title */}
      <section className="w-full h-[183px] flex items-center justify-center px-4">
        <h1 className="text-[36px] sm:text-[45.33px] font-medium text-[#332d75] text-center leading-tight">
          {pageTitle}
        </h1>
      </section>

      {/* Service Categories */}
      {categories.map((cat) => (
        <div key={cat.title}>
          {/* Top Summary Row */}
          <section className="w-full py-6 px-4">
            <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-4 md:col-start-2 flex justify-center">
                <img
                  src={cat.image}
                  alt={cat.title}
                  className="w-[168px] h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="md:col-span-6">
                <p className="text-[16px] font-bold text-[#332d75] leading-[24px] mb-2">
                  {cat.title}
                </p>
                <p className="text-[16px] font-normal text-[#332d75] leading-[26px] pl-6 text-justify">
                  {cat.subtitle}
                </p>
              </div>
            </div>
          </section>

          {/* Columns Row */}
          <section className="w-full py-6 px-4">
            <div
              className={`max-w-[1154px] mx-auto grid grid-cols-1 sm:grid-cols-2 ${
                cat.columns.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
              } gap-8`}
            >
              {cat.columns.map((col) => (
                <div key={col.heading}>
                  <p className="text-[16px] font-bold text-[#332d75] text-center mb-4">
                    {col.heading}
                  </p>
                  <ul className="list-[square] pl-5 space-y-2.5 text-[14px] leading-[24px] text-[#332d75] font-normal">
                    {col.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Divider */}
          <div className="max-w-[1154px] mx-auto px-4 py-2">
            <hr className="border-t border-[#d9d9d9]" />
          </div>
        </div>
      ))}

      {/* Project implementation and agreements */}
      <section className="w-full py-8 px-4">
        <div className="max-w-[1154px] mx-auto">
          <p className="text-[18px] font-bold text-[#332d75] text-center">
            {agreements.heading}
          </p>
        </div>
      </section>

      <section className="w-full py-4 px-4">
        <div className="max-w-[1154px] mx-auto flex justify-center">
          <img
            src={SERVICES_DATA.agreements.image}
            alt={agreements.heading}
            className="w-[266px] max-w-full h-auto object-contain"
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* Agreements Clauses */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[880px] mx-auto space-y-6 text-[14px] sm:text-[15px] leading-[26px] text-[#332d75]">
          <div>
            <p className="font-bold mb-2">{agreements.purposeHeading}</p>
            <p className="pl-6 text-justify">{agreements.purposeText}</p>
          </div>

          <div>
            <p className="font-bold mb-2">{agreements.developerHeading}</p>
            <div className="pl-6 space-y-2 text-justify">
              {agreements.developerItems.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
          </div>

          <div>
            <p className="font-bold mb-2">{agreements.timelineHeading}</p>
            <p className="pl-6 text-justify mb-4">{agreements.timelineText}</p>
            <p className="underline mb-1">{agreements.feesHeading}</p>
            <p className="text-justify">{agreements.feesText}</p>
          </div>

          <div>
            <p className="font-bold mb-3">{agreements.noteHeading}</p>
            {isMy ? (
              <div className="pl-6 space-y-3 text-justify">
                {agreements.notes.map((note) => (
                  <p key={note}>{note}</p>
                ))}
              </div>
            ) : (
              <ol className="list-decimal pl-10 space-y-3">
                {agreements.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ol>
            )}
          </div>

          <div>
            <p className="font-bold mb-3">{agreements.maintenanceHeading}</p>
            <div className="space-y-4 text-justify">
              {agreements.maintenanceParagraphs.map((p) => (
                <p key={p} className="indent-8">
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactCtaBlock heading={ctaHeading} language={language} />
    </div>
  );
}
