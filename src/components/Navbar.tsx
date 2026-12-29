import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, Search, X } from 'lucide-react';
import { Language, NAV_ITEMS, RoutePath, SITE_BRAND } from '../data/siteData';
import { computeScrollProgress } from '../utils/interactive';
import { getHeaderMode, isRouteActive } from '../utils/siteSearch';
import { LanguageToggle } from './LanguageToggle';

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
  const [scrollProgress, setScrollProgress] = useState(0);
  const [productsOpen, setProductsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProductsExpanded, setMobileProductsExpanded] = useState(false);
  const dropdownTimerRef = useRef<number | null>(null);
  const hoverOpenedAtRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const y = window.scrollY;
      setIsScrolled(y > 40);
      setScrollProgress(
        computeScrollProgress(y, document.documentElement.scrollHeight, window.innerHeight)
      );
    };
    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };
    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [currentRoute]);

  useEffect(() => {
    setProductsOpen(false);
    setMobileMenuOpen(false);
  }, [currentRoute]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setProductsOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const mode = getHeaderMode(currentRoute, isScrolled);
  const isLightText = mode === 'hero-dark-bg' || mode === 'scrolled-indigo';

  const headerBgClass =
    mode === 'scrolled-indigo'
      ? 'bg-[#332d75]/95 backdrop-blur-md shadow-[0_8px_28px_rgba(20,16,60,0.22)]'
      : mode === 'solid-white'
        ? isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_4px_20px_rgba(51,45,117,0.08)] border-b border-[#332d75]/10'
          : 'bg-white border-b border-transparent'
        : 'bg-gradient-to-b from-[#071a42]/45 to-transparent';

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
        className={`fixed top-0 left-0 right-0 z-40 h-[60px] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${headerBgClass} ${textColorClass}`}
      >
        <div className="h-full w-full px-4 md:px-6 flex items-center justify-between gap-4">
          {/* Left: Hamburger (mobile) + Logo + Wordmark */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-current/10 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer"
            >
              <Menu className="w-6 h-6" />
            </button>
            <a
              href="/home"
              onClick={(e) => handleLinkClick(e, '/home')}
              className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current"
              aria-label="Site home AstroNerd"
            >
              <img
                src={SITE_BRAND.logoSrc}
                alt="Site home"
                className="h-[34px] w-[34px] object-contain transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:scale-108 group-hover:-rotate-6"
                referrerPolicy="no-referrer"
              />
              <span className="hidden sm:inline text-[21px] md:text-[23px] font-medium tracking-tight">
                {SITE_BRAND.name}
              </span>
            </a>
          </div>

          {/* Right: Desktop Navigation + Modern Language Toggle + Search Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 lg:gap-5">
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
                            data-active={active}
                            className={`nav-underline text-[15px] xl:text-[15.5px] whitespace-nowrap shrink-0 py-1 hover:opacity-90 transition-opacity ${
                              active ? 'font-semibold' : 'font-normal'
                            } ${language === 'my' ? 'font-myanmar' : ''}`}
                          >
                            {displayLabel}
                          </a>
                          <button
                            type="button"
                            aria-label="Toggle Products submenu"
                            aria-expanded={productsOpen}
                            onClick={handleToggleProducts}
                            className="p-0.5 rounded hover:bg-current/10 transition-colors cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                productsOpen ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {productsOpen && (
                          <div
                            onMouseEnter={openDropdown}
                            onMouseLeave={closeDropdownDelayed}
                            className="absolute left-0 top-full pt-2.5 z-50"
                          >
                            <div className="w-[228px] bg-[#2a2463]/95 backdrop-blur-md text-[#f9f9f9] rounded-xl shadow-[0_18px_40px_rgba(12,10,45,0.35)] border border-white/15 py-2 overflow-hidden animate-dropdown-reveal">
                              {item.children.map((sub) => {
                                const subActive = currentRoute === sub.path;
                                return (
                                  <a
                                    key={sub.path}
                                    href={sub.path}
                                    onClick={(e) => handleLinkClick(e, sub.path)}
                                    className={`flex items-center justify-between px-4 py-2.5 text-[14.5px] text-[#f9f9f9] hover:bg-white/12 transition-all duration-150 hover:pl-5 ${
                                      subActive ? 'font-semibold bg-white/10' : 'font-normal'
                                    }`}
                                  >
                                    <span>{sub.label}</span>
                                    <span className="text-white/50 text-xs" aria-hidden="true">
                                      →
                                    </span>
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
                        data-active={active}
                        className={`nav-underline text-[15px] xl:text-[15.5px] whitespace-nowrap shrink-0 py-1 hover:opacity-90 transition-opacity ${
                          active ? 'font-semibold' : 'font-normal'
                        } ${language === 'my' ? 'font-myanmar' : ''}`}
                      >
                        {displayLabel}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Modernized Sliding Language Toggle */}
            <LanguageToggle
              language={language}
              onChange={onChangeLanguage}
              variant={isLightText ? 'light-on-dark' : 'dark-on-light'}
              compact
            />

            <button
              type="button"
              aria-label="Open search bar"
              onClick={onOpenSearch}
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-current/12 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current cursor-pointer shrink-0"
            >
              <Search className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>

        {/* Reading / Scroll Progress Line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-[2px] origin-left pointer-events-none transition-opacity duration-200"
          style={{
            background: 'linear-gradient(90deg, #332d75 0%, #635bff 55%, #f43f5e 100%)',
            transform: `scaleX(${scrollProgress})`,
            opacity: scrollProgress > 0.01 ? 1 : 0,
          }}
        />
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-[#071333]/55 backdrop-blur-xs animate-backdrop-fade"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[280px] max-w-[82vw] h-full bg-gradient-to-b from-[#2b2566] to-[#1e1a4a] text-[#f9f9f9] flex flex-col shadow-2xl overflow-y-auto animate-drawer-slide">
            <div className="flex items-center justify-between px-4 h-[60px] border-b border-white/15">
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
                <span className="text-[18px] font-medium tracking-tight">{SITE_BRAND.name}</span>
              </a>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#f9f9f9] hover:bg-white/12 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav aria-label="Mobile navigation" className="py-3 flex-1">
              <ul className="list-none m-0 p-0 space-y-0.5 px-2">
                {NAV_ITEMS.map((item) => {
                  const active = isRouteActive(currentRoute, item.path);
                  const displayLabel = language === 'my' ? item.myLabel : item.label;

                  if (item.children) {
                    return (
                      <li key={item.path}>
                        <div
                          className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg transition-colors ${
                            active ? 'bg-white/12' : 'hover:bg-white/8'
                          }`}
                        >
                          <a
                            href={item.path}
                            onClick={(e) => handleLinkClick(e, item.path)}
                            className={`text-[16px] text-[#f9f9f9] flex-1 ${
                              active ? 'font-semibold' : 'font-normal'
                            } ${language === 'my' ? 'font-myanmar' : ''}`}
                          >
                            {displayLabel}
                          </a>
                          <button
                            type="button"
                            aria-label="Expand Products submenu"
                            aria-expanded={mobileProductsExpanded}
                            onClick={() => setMobileProductsExpanded((prev) => !prev)}
                            className="p-1.5 rounded-md text-[#f9f9f9] hover:bg-white/12 transition-colors cursor-pointer"
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-200 ${
                                mobileProductsExpanded ? 'rotate-180' : ''
                              }`}
                            />
                          </button>
                        </div>
                        {mobileProductsExpanded && (
                          <ul className="list-none m-0 p-1 mt-1 rounded-lg bg-black/20 space-y-0.5 animate-dropdown-reveal">
                            {item.children.map((sub) => (
                              <li key={sub.path}>
                                <a
                                  href={sub.path}
                                  onClick={(e) => handleLinkClick(e, sub.path)}
                                  className={`flex items-center justify-between pl-6 pr-4 py-2.5 rounded-md text-[14.5px] text-[#f9f9f9]/95 hover:bg-white/10 transition-colors ${
                                    currentRoute === sub.path ? 'font-semibold bg-white/12' : 'font-normal'
                                  }`}
                                >
                                  <span>{sub.label}</span>
                                  <span className="text-white/45 text-xs" aria-hidden="true">
                                    →
                                  </span>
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
                        className={`block px-3.5 py-2.5 rounded-lg text-[16px] text-[#f9f9f9] transition-colors ${
                          active ? 'font-semibold bg-white/14' : 'font-normal hover:bg-white/8'
                        } ${language === 'my' ? 'font-myanmar' : ''}`}
                      >
                        {displayLabel}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            {/* Modernized Drawer Language Footer */}
            <div className="px-4 py-4 border-t border-white/15 flex items-center justify-between gap-2 bg-black/15">
              <span className="flex items-center gap-2 text-[13px] text-[#f9f9f9]/90">
                <Globe className="w-4 h-4" />
                <span className={language === 'my' ? 'font-myanmar' : ''}>
                  {language === 'my' ? 'ဘာသာစကား' : 'Language'}
                </span>
              </span>
              <LanguageToggle
                language={language}
                onChange={onChangeLanguage}
                variant="light-on-dark"
                compact
              />
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
