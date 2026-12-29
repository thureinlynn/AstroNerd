import { Language, RoutePath } from '../data/siteData';

export function computeScrollProgress(scrollY: number, docHeight: number, viewportHeight: number): number {
  const maxScroll = docHeight - viewportHeight;
  if (maxScroll <= 0 || !Number.isFinite(maxScroll)) return 0;
  const raw = scrollY / maxScroll;
  return Math.max(0, Math.min(1, raw));
}

export function cycleIndex(current: number, delta: number, length: number): number {
  if (length <= 0) return 0;
  return ((current + delta) % length + length) % length;
}

export interface CapacitySpec {
  id: '500gb' | '1tb';
  label: string;
  enSummary: string;
  mySummary: string;
  enBestFor: string;
  myBestFor: string;
  photosApprox: string;
  videoHoursApprox: string;
  percentFill: number;
}

export const CAPACITY_SPECS: Record<'500gb' | '1tb', CapacitySpec> = {
  '500gb': {
    id: '500gb',
    label: '500 GB',
    enSummary: 'Refurbished, stress-tested laptop HDD in a compact external enclosure.',
    mySummary: 'သေချာစစ်ဆေးပြီးသား လက်ပ်တော့ HDD ကို ခိုင်ခံ့လှပသော အိတ်ဖြင့် ပြန်လည်ဖန်တီးထားပါသည်။',
    enBestFor: 'Everyday documents, school backups, and personal photo libraries',
    myBestFor: 'နေ့စဉ်စာရွက်စာတမ်းများ၊ ကျောင်းသင်ခန်းစာများနှင့် ဓာတ်ပုံများ သိမ်းဆည်းရန်',
    photosApprox: '~125,000',
    videoHoursApprox: '~100 hrs HD',
    percentFill: 50,
  },
  '1tb': {
    id: '1tb',
    label: '1 TB',
    enSummary: 'Double the recycled capacity for creators, teams, and full laptop backups.',
    mySummary: 'ဖန်တီးသူများ၊ အဖွဲ့အစည်းများနှင့် လက်ပ်တော့အပြည့်အစုံ အရန်သိမ်းရန် ပမာဏနှစ်ဆပါဝင်သည်။',
    enBestFor: 'Full system backups, design archives, and 1080p/4K video projects',
    myBestFor: 'စနစ်အပြည့်အစုံ အရန်သိမ်းရန်၊ ဒီဇိုင်းဖိုင်များနှင့် ဗီဒီယိုပရောဂျက်များအတွက်',
    photosApprox: '~250,000',
    videoHoursApprox: '~200 hrs HD',
    percentFill: 100,
  },
};

export interface QuickSuggestion {
  label: string;
  route: RoutePath;
}

export function getQuickSearchSuggestions(language: Language): QuickSuggestion[] {
  if (language === 'my') {
    return [
      { label: 'ဝန်ဆောင်မှုများ', route: '/services' },
      { label: 'Recycle', route: '/recycle' },
      { label: 'ထုတ်ကုန်များ', route: '/products' },
      { label: 'ဆက်သွယ်ရန်', route: '/contact' },
      { label: 'သတင်းများ', route: '/newsroom' },
    ];
  }
  return [
    { label: 'Services', route: '/services' },
    { label: 'Recycle', route: '/recycle' },
    { label: 'PackX', route: '/products/packx' },
    { label: 'Khint Power', route: '/products/khint-power' },
    { label: 'Newsroom', route: '/newsroom' },
  ];
}

export function estimateReadingMinutes(textChunks: string[], wordsPerMinute = 200): number {
  const joined = textChunks.join(' ').trim();
  if (!joined) return 1;
  const wordCount = joined.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / wordsPerMinute));
}

export function splitGraphemes(text: string, locale = 'en'): string[] {
  if (!text) return [];
  const IntlWithSegmenter = Intl as typeof Intl & {
    Segmenter?: new (
      locales?: string | string[],
      options?: { granularity?: 'grapheme' | 'word' | 'sentence' }
    ) => { segment(input: string): Iterable<{ segment: string }> };
  };
  if (typeof IntlWithSegmenter.Segmenter === 'function') {
    const segmenter = new IntlWithSegmenter.Segmenter(locale, { granularity: 'grapheme' });
    return Array.from(segmenter.segment(text), (s) => s.segment);
  }
  return Array.from(text);
}

