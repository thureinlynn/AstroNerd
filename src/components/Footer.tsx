import { SITE_BRAND } from '../data/siteData';

export function Footer() {
  return (
    <footer className="w-full h-[80px] flex items-center justify-center bg-white border-t border-[#332d75]/8">
      <p className="text-[12.5px] text-[#332d75]/80 text-center m-0">{SITE_BRAND.copyright}</p>
    </footer>
  );
}
