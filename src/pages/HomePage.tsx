import { ContactCtaBlock } from '../components/ContactCtaBlock';
import { MY_HOME_COPY } from '../data/myanmarData';
import { HOME_DATA, Language } from '../data/siteData';

interface HomePageProps {
  language: Language;
}

export function HomePage({ language }: HomePageProps) {
  const isMy = language === 'my';
  const headline = isMy ? MY_HOME_COPY.headline : HOME_DATA.headline;
  const solutionsRow1 = HOME_DATA.solutionsRow1.map((item, idx) => ({
    ...item,
    title: isMy ? MY_HOME_COPY.solutionsRow1[idx].title : item.title,
    description: isMy ? MY_HOME_COPY.solutionsRow1[idx].description : item.description,
  }));
  const solutionsRow2 = HOME_DATA.solutionsRow2.map((item, idx) => ({
    ...item,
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

  return (
    <div className={`w-full bg-white ${isMy ? 'font-myanmar' : ''}`}>
      {/* Hero Banner */}
      <section
        className="w-full h-[430px] bg-cover bg-center bg-no-repeat relative"
        style={{ backgroundImage: `url("${HOME_DATA.heroBg}")` }}
        aria-label="AstroNerd Hero Banner"
      />

      {/* Main Headline */}
      <section className="w-full py-10 px-4">
        <div className="max-w-[1154px] mx-auto">
          <h2 className="text-[24px] font-semibold text-[#332d75] text-center leading-[1.5]">
            {headline}
          </h2>
        </div>
      </section>

      {/* Services Grid Row 1: Website, Application, Online Store */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-x-[30px] gap-y-12">
          {solutionsRow1.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="w-full h-[260px] flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="text-[24px] font-medium text-[#332d75] text-center mt-3 mb-4 leading-[1.5]">
                {item.title}
              </h2>
              <p className="text-[16px] leading-[26px] text-[#332d75] text-justify font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Services Grid Row 2: POS, UI UX, Payment */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-x-[30px] gap-y-12">
          {solutionsRow2.map((item) => (
            <div key={item.title} className="flex flex-col items-center">
              <div className="w-full h-[246px] flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.title}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h2 className="text-[24px] font-medium text-[#332d75] text-center mt-3 mb-4 leading-[1.5]">
                {item.title}
              </h2>
              <p className="text-[16px] leading-[26px] text-[#332d75] text-justify font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Apps are in service heading */}
      <section className="w-full py-8 px-4">
        <div className="max-w-[1154px] mx-auto">
          <p className="text-[16px] leading-[24px] text-[#332d75] text-center font-semibold">
            {appsHeading}
          </p>
        </div>
      </section>

      {/* 6 Apps in Service Icons */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-[30px]">
          {HOME_DATA.appsInService.map((app) => (
            <div key={app.name} className="flex flex-col items-center">
              <a
                href={app.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={app.name}
                className="block w-[168px] max-w-full aspect-square flex items-center justify-center hover:opacity-85 transition-opacity"
              >
                <img
                  src={app.image}
                  alt={app.name}
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </a>
              <p className="text-[16px] leading-[24px] text-[#332d75] text-center mt-4 font-normal">
                {app.name}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Client Support Section */}
      <section className="w-full py-10 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5 flex justify-center">
            <img
              src={HOME_DATA.clientSupport.image}
              alt={clientSupportTitle}
              className="w-[266px] max-w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-7">
            <h2 className="text-[24px] font-medium text-[#332d75] text-center mb-5 leading-[1.5]">
              {clientSupportTitle}
            </h2>
            <p className="text-[16px] leading-[26px] text-[#332d75] text-justify font-normal">
              {clientSupportDesc}
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <ContactCtaBlock heading={ctaHeading} language={language} />
    </div>
  );
}
