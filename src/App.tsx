import { useCallback, useEffect, useState } from 'react';
import { BackToTop } from './components/BackToTop';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SearchOverlay } from './components/SearchOverlay';
import { Language, PRODUCT_DETAILS, RoutePath } from './data/siteData';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NewsroomPage } from './pages/NewsroomPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { RecyclePage } from './pages/RecyclePage';
import { ServicesPage } from './pages/ServicesPage';
import { getPageTitle, normalizeLanguage, normalizeRoute } from './utils/siteSearch';

const LANG_STORAGE_KEY = 'astronerd_lang';

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  try {
    const params = new URLSearchParams(window.location.search);
    const paramLang = params.get('lang');
    if (paramLang) {
      return normalizeLanguage(paramLang);
    }
    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    return normalizeLanguage(stored);
  } catch {
    return 'en';
  }
}

export default function App() {
  const [route, setRoute] = useState<RoutePath>(() =>
    normalizeRoute(typeof window !== 'undefined' ? window.location.pathname : '/home')
  );
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [searchOpen, setSearchOpen] = useState(false);

  const navigate = useCallback((nextRoute: RoutePath) => {
    setRoute(nextRoute);
    if (window.location.pathname !== nextRoute) {
      window.history.pushState({}, '', nextRoute);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleChangeLanguage = useCallback((nextLang: Language) => {
    setLanguage(nextLang);
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage failures
    }
  }, []);

  useEffect(() => {
    document.title = getPageTitle(route, language);
    document.documentElement.lang = language;
  }, [route, language]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizeRoute(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const renderPage = () => {
    if (route === '/recycle') return <RecyclePage language={language} />;
    if (route === '/services') return <ServicesPage language={language} />;
    if (route === '/contact') return <ContactPage language={language} />;
    if (route === '/products') return <ProductsPage language={language} onNavigate={navigate} />;
    if (route === '/newsroom') return <NewsroomPage language={language} />;
    if (route in PRODUCT_DETAILS) {
      return (
        <ProductDetailPage
          route={route as keyof typeof PRODUCT_DETAILS}
          language={language}
          onNavigate={navigate}
        />
      );
    }
    return <HomePage language={language} onNavigate={navigate} />;
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#332d75]">
      <Navbar
        currentRoute={route}
        language={language}
        onChangeLanguage={handleChangeLanguage}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
      />
      <main key={route} className="flex-1 w-full animate-page-enter">
        <div key={language} className="w-full animate-lang-swap">
          {renderPage()}
        </div>
      </main>
      <Footer />
      <BackToTop />
      <SearchOverlay
        isOpen={searchOpen}
        language={language}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
