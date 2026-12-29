import { SITE_BRAND } from '../data/siteData';

export function Footer() {
  return (
    <footer className="w-full h-[80px] flex items-center justify-center bg-white">
      <p className="text-[12px] text-[#332d75] text-center m-0">{SITE_BRAND.copyright}</p>
    </footer>
  );
}
