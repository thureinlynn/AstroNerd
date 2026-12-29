import { ArrowRight } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { MY_PRODUCTS_COPY } from '../data/myanmarData';
import { Language, PRODUCTS_DATA, RoutePath } from '../data/siteData';

interface ProductsPageProps {
  language: Language;
  onNavigate: (route: RoutePath) => void;
}

export function ProductsPage({ language, onNavigate }: ProductsPageProps) {
  const isMy = language === 'my';
  const pageTitle = isMy ? MY_PRODUCTS_COPY.pageTitle : PRODUCTS_DATA.pageTitle;
  const enterpriseHeading = isMy
    ? MY_PRODUCTS_COPY.enterpriseHeading
    : PRODUCTS_DATA.enterpriseHeading;
  const otherHeading = isMy ? MY_PRODUCTS_COPY.otherHeading : PRODUCTS_DATA.otherHeading;

  const handleLink = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <div className={`w-full bg-white pt-[60px] ${isMy ? 'font-myanmar' : ''}`}>
      {/* Page Title */}
      <section className="w-full py-12 sm:py-16 flex items-center justify-center px-4">
        <h1 className="text-[34px] sm:text-[44px] font-semibold text-[#332d75] text-center leading-tight">
          {pageTitle}
        </h1>
      </section>

      {/* Enterprise Clients Heading */}
      <section className="w-full py-4 px-4">
        <div className="max-w-[1154px] mx-auto">
          <h2 className="text-[22px] sm:text-[24px] font-semibold text-[#332d75] text-center">
            {enterpriseHeading}
          </h2>
        </div>
      </section>

      {/* Enterprise Clients Interactive Showcase Rows */}
      <div className="max-w-[1154px] mx-auto px-4 space-y-6 py-6">
        {PRODUCTS_DATA.enterpriseClients.map((client, idx) => (
          <Reveal key={client.name} delayMs={Math.min(idx * 55, 220)}>
            <section className="group grid grid-cols-1 md:grid-cols-12 gap-8 items-center p-6 sm:p-8 rounded-2xl border border-[#332d75]/10 bg-white shadow-[0_4px_18px_rgba(51,45,117,0.04)] hover:border-[#332d75]/26 hover:shadow-[0_14px_34px_rgba(51,45,117,0.1)] hover:-translate-y-1 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
              <div className="md:col-span-6 flex flex-col items-center">
                {client.showTitle && (
                  <h2 className="text-[22px] font-semibold text-[#332d75] text-center mb-4">
                    <a
                      href={client.path}
                      onClick={(e) => handleLink(e, client.path)}
                      className="hover:text-[#f43f5e] transition-colors"
                    >
                      {client.name}
                    </a>
                  </h2>
                )}
                <a
                  href={client.path}
                  onClick={(e) => handleLink(e, client.path)}
                  aria-label={client.name}
                  className="block transition-transform duration-300 group-hover:scale-[1.03]"
                >
                  <img
                    src={client.image}
                    alt={client.name}
                    className={`${client.imageWidthClass} max-w-full h-auto object-contain`}
                    referrerPolicy="no-referrer"
                  />
                </a>
              </div>
              <div className="md:col-span-6 flex flex-col items-start md:pl-8">
                <ul className="list-[square] pl-6 space-y-2 text-[15.5px] leading-[26px] text-[#332d75]/90">
                  {client.deliverables.map((d) => (
                    <li key={d}>
                      <a
                        href={client.path}
                        onClick={(e) => handleLink(e, client.path)}
                        className="hover:text-[#332d75] hover:underline"
                      >
                        {d}
                      </a>
                    </li>
                  ))}
                </ul>
                <a
                  href={client.path}
                  onClick={(e) => handleLink(e, client.path)}
                  className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#332d75] group-hover:text-[#f43f5e] transition-colors"
                >
                  <span>{isMy ? 'ပရောဂျက်ကြည့်ရန်' : 'View project'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </a>
              </div>
            </section>
          </Reveal>
        ))}
      </div>

      {/* Other Clients Heading */}
      <section className="w-full pt-12 pb-4 px-4">
        <Reveal className="max-w-[1154px] mx-auto">
          <h2 className="text-[22px] sm:text-[24px] font-semibold text-[#332d75] text-center">
            {otherHeading}
          </h2>
        </Reveal>
      </section>

      {/* Other Clients 4-col Grid */}
      <section className="w-full py-8 px-4 pb-16">
        <div className="max-w-[1154px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {PRODUCTS_DATA.otherClients.map((client, idx) => (
            <Reveal key={client.name} delayMs={idx * 65}>
              <div className="group flex flex-col items-center p-6 rounded-2xl border border-[#332d75]/8 hover:border-[#332d75]/20 hover:shadow-[0_10px_24px_rgba(51,45,117,0.08)] hover:-translate-y-1 transition-all duration-300">
                <h2 className="text-[19px] font-semibold text-[#332d75] text-center mb-4">
                  {client.name}
                </h2>
                <div className="w-[148px] h-[148px] max-w-full flex items-center justify-center">
                  <img
                    src={client.image}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain transition-transform duration-300 group-hover:scale-106"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
