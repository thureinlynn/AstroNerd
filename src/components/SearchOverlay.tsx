import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Search, X } from 'lucide-react';
import { MY_UI_STRINGS } from '../data/myanmarData';
import { Language, RoutePath } from '../data/siteData';
import { cycleIndex, getQuickSearchSuggestions } from '../utils/interactive';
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
  const [selectedIndex, setSelectedIndex] = useState(0);

  const results = searchSiteContent(query, language);
  const suggestions = getQuickSearchSuggestions(language);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (query.trim().length > 0 && results.length > 0) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((idx) => cycleIndex(idx, 1, results.length));
        } else if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((idx) => cycleIndex(idx, -1, results.length));
        } else if (e.key === 'Enter' && results[selectedIndex]) {
          e.preventDefault();
          onNavigate(results[selectedIndex].route);
          onClose();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, onNavigate, query, results, selectedIndex]);

  if (!isOpen) return null;

  const placeholder = language === 'my' ? MY_UI_STRINGS.searchPlaceholder : 'Search this site';
  const ariaLabel = language === 'my' ? MY_UI_STRINGS.searchAriaLabel : 'Search this site';

  return (
    <div className="fixed inset-0 z-50 flex flex-col" role="dialog" aria-label={ariaLabel}>
      {/* Blurred dimmed backdrop */}
      <div
        className="fixed inset-0 bg-[#0d1024]/50 backdrop-blur-xs animate-backdrop-fade"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Animated Search Bar Header */}
      <div className="relative z-10 w-full bg-white/95 backdrop-blur-md border-b border-[#332d75]/12 shadow-lg px-3 sm:px-6 py-3 animate-search-bar">
        <div className="max-w-[1440px] mx-auto flex items-center gap-3">
          <button
            type="button"
            aria-label="Close search bar"
            onClick={onClose}
            className="p-2 text-[#332d75]/75 hover:text-[#332d75] hover:bg-[#332d75]/8 rounded-full transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>

          <div className="flex-1 max-w-[720px] mx-auto">
            <div className="flex items-center bg-[#f6f6fb] border border-[#332d75]/18 rounded-xl px-4 h-[46px] transition-all focus-within:bg-white focus-within:border-[#332d75] focus-within:shadow-[0_0_0_3px_rgba(51,45,117,0.12)]">
              <Search className="w-[18px] h-[18px] text-[#332d75]/65 shrink-0 mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={placeholder}
                aria-label={ariaLabel}
                autoFocus
                className={`w-full bg-transparent text-[15px] text-[#332d75] placeholder:text-[#332d75]/50 focus:outline-none ${
                  language === 'my' ? 'font-myanmar' : ''
                }`}
              />
              {query && (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => setQuery('')}
                  className="p-1.5 text-[#332d75]/60 hover:text-[#332d75] hover:bg-[#332d75]/8 rounded-full transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div className="w-9 shrink-0 hidden sm:block" aria-hidden="true" />
        </div>
      </div>

      {/* Empty Query Quick Links or Live Results */}
      <div className="relative z-10 w-full max-w-[720px] mx-auto mt-3 px-3 sm:px-0 animate-modal-in">
        {query.trim().length === 0 ? (
          <div className="bg-white rounded-xl shadow-xl border border-[#332d75]/10 p-5">
            <p
              className={`text-[12.5px] font-medium text-[#332d75]/65 mb-3 ${
                language === 'my' ? 'font-myanmar' : ''
              }`}
            >
              {language === 'my' ? 'အမြန်သွားရန်' : 'Quick navigation'}
            </p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((item) => (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => {
                    onNavigate(item.route);
                    onClose();
                  }}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-[13.5px] text-[#332d75] bg-[#f4f4fa] hover:bg-[#332d75] hover:text-white transition-all duration-150 cursor-pointer ${
                    language === 'my' ? 'font-myanmar' : ''
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-2xl border border-[#332d75]/12 max-h-[65vh] overflow-y-auto divide-y divide-[#332d75]/8">
            {results.length === 0 ? (
              <div
                className={`px-5 py-8 text-center text-[14.5px] text-[#332d75]/65 ${
                  language === 'my' ? 'font-myanmar' : ''
                }`}
              >
                {language === 'my'
                  ? `${MY_UI_STRINGS.noResultsPrefix}"${query}"`
                  : `No results found for "${query}".`}
              </div>
            ) : (
              results.map((item, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onMouseEnter={() => setSelectedIndex(idx)}
                    onClick={() => {
                      onNavigate(item.route);
                      onClose();
                    }}
                    className={`w-full text-left px-5 py-4 transition-colors cursor-pointer flex items-center justify-between gap-4 ${
                      isSelected ? 'bg-[#f2f1fa]' : 'hover:bg-[#f8f8fc]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[15px] font-semibold text-[#332d75]">{item.title}</div>
                      <div className="text-[13.5px] text-[#332d75]/70 mt-0.5 line-clamp-2">
                        {item.snippet}
                      </div>
                    </div>
                    <ArrowUpRight
                      className={`w-4 h-4 shrink-0 text-[#332d75] transition-transform duration-150 ${
                        isSelected ? 'opacity-100 translate-x-0.5 -translate-y-0.5' : 'opacity-30'
                      }`}
                    />
                  </button>
                );
              })
            )}
          </div>
        )}
      </div>
    </div>
  );
}
