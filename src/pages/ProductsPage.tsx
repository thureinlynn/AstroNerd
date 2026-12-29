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
    <div className={`w-full bg-white pt-[56px] ${isMy ? 'font-myanmar' : ''}`}>
      {/* Page Title */}
      <section className="w-full h-[183px] flex items-center justify-center px-4">
        <h1 className="text-[36px] sm:text-[45.33px] font-medium text-[#332d75] text-center leading-tight">
          {pageTitle}
        </h1>
      </section>

      {/* Enterprise Clients Heading */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto">
          <h2 className="text-[24px] font-medium text-[#332d75] text-center">
            {enterpriseHeading}
          </h2>
        </div>
      </section>

      {/* Enterprise Clients Rows */}
      <div className="max-w-[1154px] mx-auto px-4 space-y-12 py-4">
        {PRODUCTS_DATA.enterpriseClients.map((client) => (
          <section
            key={client.name}
            className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center py-4"
          >
            <div className="md:col-span-5 md:col-start-2 flex flex-col items-center">
              {client.showTitle && (
                <h2 className="text-[24px] font-medium text-[#332d75] text-center mb-4">
                  <a
                    href={client.path}
                    onClick={(e) => handleLink(e, client.path)}
                    className="hover:underline"
                  >
                    {client.name}
                  </a>
                </h2>
              )}
              <a
                href={client.path}
                onClick={(e) => handleLink(e, client.path)}
                aria-label={client.name}
                className="block hover:opacity-90 transition-opacity"
              >
                <img
                  src={client.image}
                  alt={client.name}
                  className={`${client.imageWidthClass} max-w-full h-auto object-contain`}
                  referrerPolicy="no-referrer"
                />
              </a>
            </div>
            <div className="md:col-span-5 flex justify-start md:pl-8">
              <ul className="list-[square] pl-6 space-y-2 text-[16px] leading-[26px] text-[#332d75]">
                {client.deliverables.map((d) => (
                  <li key={d}>
                    <a
                      href={client.path}
                      onClick={(e) => handleLink(e, client.path)}
                      className="hover:underline"
                    >
                      {d}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>

      {/* Other Clients Heading */}
      <section className="w-full py-10 px-4 mt-4">
        <div className="max-w-[1154px] mx-auto">
          <h2 className="text-[24px] font-medium text-[#332d75] text-center">
            {otherHeading}
          </h2>
        </div>
      </section>

      {/* Other Clients 4-col Grid */}
      <section className="w-full py-6 px-4">
        <div className="max-w-[1154px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {PRODUCTS_DATA.otherClients.map((client) => (
            <div key={client.name} className="flex flex-col items-center">
              <h2 className="text-[24px] font-medium text-[#332d75] text-center mb-4">
                {client.name}
              </h2>
              <div className="w-[168px] h-[168px] flex items-center justify-center">
                <img
                  src={client.image}
                  alt={client.name}
                  className="max-w-full max-h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
