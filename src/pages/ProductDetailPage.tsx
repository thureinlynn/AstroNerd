import { PRODUCT_DETAILS } from '../data/siteData';

type ProductSubRoute = keyof typeof PRODUCT_DETAILS;

interface ProductDetailPageProps {
  route: ProductSubRoute;
}

export function ProductDetailPage({ route }: ProductDetailPageProps) {
  const detail = PRODUCT_DETAILS[route];

  if (detail.type === 'link') {
    return (
      <div className="w-full bg-white pt-[56px] min-h-[calc(100vh-80px)] flex flex-col justify-center">
        <section className="w-full py-12 px-4">
          <div className="max-w-[1154px] mx-auto flex justify-center">
            <img
              src={detail.logo}
              alt={detail.name}
              className={`${detail.logoClass} max-w-full h-auto object-contain`}
              referrerPolicy="no-referrer"
            />
          </div>
        </section>

        <section className="w-full py-6 px-4">
          <div className="max-w-[1154px] mx-auto flex justify-center">
            <a
              href={detail.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-[365px] max-w-full h-[51px] bg-[#332d75] text-[#f9f9f9] rounded-[3px] flex items-center justify-center text-[16px] font-normal hover:bg-[#28235d] transition-colors"
            >
              {detail.buttonLabel}
            </a>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="w-full bg-white pt-[56px]">
      {/* Logo Header */}
      <section className="w-full py-12 px-4">
        <div className="max-w-[1154px] mx-auto flex justify-center">
          <img
            src={detail.logo}
            alt={detail.name}
            className={`${detail.logoClass} max-w-full h-auto object-contain`}
            referrerPolicy="no-referrer"
          />
        </div>
      </section>

      {/* 4 Showcase Sections */}
      {detail.sections.map((sec) => (
        <section key={sec.title} className="w-full py-6 px-4">
          <div className="max-w-[1154px] mx-auto">
            <h3 className="text-[18.67px] font-medium text-[#332d75] text-center mb-6">
              {sec.title}
            </h3>
            <img
              src={sec.image}
              alt={`${detail.name} - ${sec.title}`}
              className="w-full h-auto object-contain"
              referrerPolicy="no-referrer"
            />
          </div>
        </section>
      ))}
    </div>
  );
}
