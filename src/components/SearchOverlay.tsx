import { useEffect, useState } from 'react';
import { ArrowLeft, Search, X } from 'lucide-react';
import { MY_UI_STRINGS } from '../data/myanmarData';
import { Language, RoutePath } from '../data/siteData';
import { searchSiteContent } from '../utils/siteSearch';

interface SearchOverlayProps {
  isOpen: boolean;
  language: Language;
  onClose: () => void;
  onNavigate: (route: RoutePath) => void;
}

export function SearchOverlay({
  isOpen,
  language,
  onClose,
  onNavigate,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const results = searchSiteContent(query, language);
  const placeholder = language === 'my' ? MY_UI_STRINGS.searchPlaceholder : 'Search this site';
  const ariaLabel = language === 'my' ? MY_UI_STRINGS.searchAriaLabel : 'Search this site';

  return (
    <div className="fixed inset-0 z-50 flex flex-col" role="dialog" aria-label={ariaLabel}>
      {/* Dimmed backdrop */}
      <div
        className="fixed inset-0 bg-black/45"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Top Google Sites style search bar */}
      <div className="relative z-10 w-full bg-[#f1f3f4] border-b border-[#dadce0] shadow-md px-3 sm:px-6 py-2">
        <div className="max-w-[1440px] mx-auto flex items-center gap-3">
          <button
            type="button"
            aria-label="Close search bar"
            onClick={onClose}
            className="p-2 text-[#5f6368] hover:text-[#202124] hover:bg-black/5 rounded-full cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 max-w-[720px] mx-auto">
            <div className="flex items-center bg-white border border-[#dadce0] rounded-[4px] shadow-xs px-3.5 h-[44px] focus-within:border-[#332d75]">
              <Search className="w-[18px] h-[18px] text-[#5f6368] shrink-0 mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel}
                autoFocus
                className="w-full bg-transparent text-[15px] text-[#202124] placeholder:text-[#5f6368] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => setQuery('')}
                  className="p-1 text-[#5f6368] hover:text-[#202124] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="w-9 shrink-0" aria-hidden="true" />
        </div>
      </div>

      {/* Results panel */}
      {query.trim().length > 0 && (
        <div className="relative z-10 w-full max-w-[720px] mx-auto mt-2 px-3 sm:px-0">
          <div className="bg-white rounded-[4px] shadow-xl border border-[#dadce0] max-h-[65vh] overflow-y-auto divide-y divide-gray-100">
            {results.length === 0 ? (
              <div className="px-5 py-6 text-center text-[14px] text-[#5f6368]">
                {language === 'my'
                  ? `${MY_UI_STRINGS.noResultsPrefix}"${query}"`
                  : `No results found for "${query}".`}
              </div>
            ) : (
              results.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => {
                    onNavigate(item.route);
                    onClose();
                  }}
                  className="w-full text-left px-5 py-3.5 hover:bg-[#f8f9fa] transition-colors cursor-pointer block"
                >
                  <div className="text-[15px] font-medium text-[#332d75]">{item.title}</div>
                  <div className="text-[13px] text-[#5f6368] mt-0.5 line-clamp-2">
                    {item.snippet}
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
