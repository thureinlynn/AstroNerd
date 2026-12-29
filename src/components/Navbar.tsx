import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import { Language, NAV_ITEMS, RoutePath, SITE_BRAND } from '../data/siteData';
import { getHeaderMode, isRouteActive } from '../utils/siteSearch';

interface NavbarProps {
  currentRoute: RoutePath;
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onNavigate: (route: RoutePath) => void;
  onOpenSearch: () => void;
}

export function Navbar({
  currentRoute,
  language,
  onChangeLanguage,
  onNavigate,
  onOpenSearch,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const dropdownTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setProductsOpen(false);
    setMobileMenuOpen(false);
  }, [currentRoute]);

  const mode = getHeaderMode(currentRoute, isScrolled);
  const isLightText = mode === 'hero-dark-bg' || mode === 'scrolled-indigo';

  const headerBgClass =
    mode === 'scrolled-indigo'
      ? 'bg-[#332d75] shadow-sm'
      : mode === 'solid-white'
        ? isScrolled
          ? 'bg-white shadow-sm'
          : 'bg-white'
        : 'bg-transparent';

  const textColorClass = isLightText ? 'text-[#f9f9f9]' : 'text-[#1c1c1c]';

  const openDropdown = () => {
    if (dropdownTimerRef.current) {
      window.clearTimeout(dropdownTimerRef.current);
      dropdownTimerRef.current = null;
    }
    if (!productsOpen) {
      hoverOpenedAtRef.current = Date.now();
    }
    setProductsOpen(true);
  };

  const closeDropdownDelayed = () => {
    dropdownTimerRef.current = window.setTimeout(() => {
      setProductsOpen(false);
    }, 150);
  };

  const handleToggleProducts = () => {
    setProductsOpen((prev) => {
      if (prev && Date.now() - hoverOpenedAtRef.current < 500) {
        return true;
      }
      return !prev;
    });
  };

  const handleLinkClick = (e: React.MouseEvent, route: RoutePath) => {
    e.preventDefault();
    onNavigate(route);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 h-[56px] transition-colors duration-200 ${headerBgClass} ${textColorClass}`}
      >
        <div className="h-full w-full px-4 md:px-5 flex items-center justify-between">
          {/* Left: Hamburger (mobile) + Logo + Wordmark */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-md hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
            <a
              href="/home"
              onClick={(e) => handleLinkClick(e, '/home')}
              className="flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              aria-label="Site home AstroNerd"
            >
              <img
                src={SITE_BRAND.logoSrc}
                alt="Site home"
                className="h-[36px] w-[36px] object-contain"
                referrerPolicy="no-referrer"
              />
              <span className="hidden sm:inline text-[22px] md:text-[25px] font-normal tracking-normal">
                {SITE_BRAND.name}
              </span>
            </a>
          </div>

          {/* Right: Desktop Navigation + Language Switcher + Search Button */}
          <div className="flex items-center gap-3 lg:gap-5">
            <nav aria-label="Main navigation" className="hidden lg:block">
              <ul className="flex items-center gap-5 xl:gap-6 list-none m-0 p-0">
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(currentRoute, item.path);
                  const displayLabel = language === 'my' ? item.myLabel : item.label;

                  if (item.children) {
                    return (
                      <li
                        key={item.path}
                        className="relative"
                        onMouseEnter={openDropdown}
                        onMouseLeave={closeDropdownDelayed}
                      >
                        <div className="flex items-center gap-1">
                          <a
                            href={item.path}
                            onClick={(e) => handleLinkClick(e, item.path)}
                            className={`text-[15px] xl:text-[16px] whitespace-nowrap shrink-0 py-1 hover:opacity-80 transition-opacity ${
                              active ? 'font-bold' : 'font-normal'
                            } ${language === 'my' ? 'font-myanmar' : ''}`}
                          >
                            {displayLabel}
                          </a>
                          <button
                            type="button"
                            aria-label="Toggle Products submenu"
                            aria-expanded={productsOpen}
                            onClick={handleToggleProducts}
                            className="p-0.5 hover:opacity-80 cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-150 ${
                                productsOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {productsOpen && (
                          <div
                            onMouseEnter={openDropdown}
                            onMouseLeave={closeDropdownDelayed}
                            className="absolute left-0 top-full pt-2 z-50"
                          >
                            <div className="w-[210px] bg-[#332d75] text-[#f9f9f9] shadow-lg py-2">
                              {item.children.map((sub) => {
                                const subActive = currentRoute === sub.path;
                                return (
                                  <a
                                    key={sub.path}
                                    href={sub.path}
                                    onClick={(e) => handleLinkClick(e, sub.path)}
                                    className={`block px-5 py-2.5 text-[15px] text-[#f9f9f9] hover:bg-white/10 transition-colors ${
                                      subActive ? 'font-bold' : 'font-normal'
                                    }`}
                                  >
                                    {sub.label}
                                  </a>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.path}>
                      <a
                        href={item.path}
                        onClick={(e) => handleLinkClick(e, item.path)}
                        className={`text-[15px] xl:text-[16px] whitespace-nowrap shrink-0 py-1 hover:opacity-80 transition-opacity ${
                          active ? 'font-bold' : 'font-normal'
                        } ${language === 'my' ? 'font-myanmar' : ''}`}
                      >
                        {displayLabel}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Compact Language Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="flex items-center border border-current/30 rounded-[4px] overflow-hidden shrink-0"
            >
              <button
                type="button"
                aria-label="Switch to English"
                aria-pressed={language === 'en'}
                onClick={() => onChangeLanguage('en')}
                className={`px-2 py-1 text-[12px] leading-none transition-colors cursor-pointer ${
                  language === 'en'
                    ? isLightText
                      ? 'bg-[#f9f9f9] text-[#332d75] font-semibold'
                      : 'bg-[#332d75] text-[#f9f9f9] font-semibold'
                    : 'hover:opacity-80 font-normal'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                aria-label="Switch to Myanmar"
                aria-pressed={language === 'my'}
                onClick={() => onChangeLanguage('my')}
                className={`px-2 py-1 text-[12px] leading-none font-myanmar transition-colors cursor-pointer ${
                  language === 'my'
                    ? isLightText
                      ? 'bg-[#f9f9f9] text-[#332d75] font-semibold'
                      : 'bg-[#332d75] text-[#f9f9f9] font-semibold'
                    : 'hover:opacity-80 font-normal'
                }`}
              >
                မြန်မာ
              </button>
            </div>

            <button
              type="button"
              aria-label="Open search bar"
              onClick={onOpenSearch}
              className="p-2 rounded-full hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[265px] max-w-[80vw] h-full bg-[#332d75] text-[#f9f9f9] flex flex-col shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between px-4 h-[56px] border-b border-white/15">
              <a
                href="/home"
                onClick={(e) => handleLinkClick(e, '/home')}
                className="flex items-center gap-2.5 text-[#f9f9f9]"
              >
                <img
                  src={SITE_BRAND.logoSrc}
                  alt="AstroNerd"
                  className="h-8 w-8 object-contain"
                />
                <span className="text-[18px] font-medium">{SITE_BRAND.name}</span>
              </a>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1.5 text-[#f9f9f9] hover:bg-white/10 rounded cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="py-3 flex-1">
              <ul className="list-none m-0 p-0">
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(currentRoute, item.path);
                  const displayLabel = language === 'my' ? item.myLabel : item.label;

                  if (item.children) {
                    return (
                      <li key={item.path}>
                        <div className="flex items-center justify-between px-5 py-3">
                          <a
                            href={item.path}
                            onClick={(e) => handleLinkClick(e, item.path)}
                            className={`text-[16px] text-[#f9f9f9] ${active ? 'font-bold' : 'font-normal'} ${
                              language === 'my' ? 'font-myanmar' : ''
                            }`}
                          >
                            {displayLabel}
                          </a>
                          <button
                            type="button"
                            aria-label="Expand Products submenu"
                            aria-expanded={mobileProductsExpanded}
                            onClick={() => setMobileProductsExpanded((prev) => !prev)}
                            className="p-1 text-[#f9f9f9] cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform ${
                                mobileProductsExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                        {mobileProductsExpanded && (
                          <ul className="list-none m-0 p-0 bg-black/15">
                            {item.children.map((sub) => (
                              <li key={sub.path}>
                                <a
                                  href={sub.path}
                                  onClick={(e) => handleLinkClick(e, sub.path)}
                                  className={`block pl-9 pr-5 py-2.5 text-[15px] text-[#f9f9f9] hover:bg-white/10 ${
                                    currentRoute === sub.path ? 'font-bold' : 'font-normal'
                                  }`}
                                >
                                  {sub.label}
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.path}>
                      <a
                        href={item.path}
                        onClick={(e) => handleLinkClick(e, item.path)}
                        className={`block px-5 py-3 text-[16px] text-[#f9f9f9] hover:bg-white/10 ${
                          active ? 'font-bold' : 'font-normal'
                        } ${language === 'my' ? 'font-myanmar' : ''}`}
                      >
                        {displayLabel}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Drawer Language Footer */}
            <div className="px-5 py-4 border-t border-white/15 flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-[13px] text-[#f9f9f9]/85">
                <Globe className="w-4 h-4" />
                {language === 'my' ? 'ဘာသာစကား' : 'Language'}
              </span>
              <div className="flex items-center border border-white/30 rounded-[4px] overflow-hidden">
                <button
                  type="button"
                  onClick={() => onChangeLanguage('en')}
                  className={`px-2.5 py-1 text-[12px] cursor-pointer ${
                    language === 'en' ? 'bg-white text-[#332d75] font-semibold' : 'text-[#f9f9f9]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onChangeLanguage('my')}
                  className={`px-2.5 py-1 text-[12px] font-myanmar cursor-pointer ${
                    language === 'my' ? 'bg-white text-[#332d75] font-semibold' : 'text-[#f9f9f9]'
                  }`}
                >
                  မြန်မာ
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
