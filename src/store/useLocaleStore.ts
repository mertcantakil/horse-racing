import { create } from 'zustand';

export type Locale = 'en' | 'tr';

interface LocaleState {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  locale: 'en',
  setLocale: (locale) => set({ locale }),
  toggleLocale: () => {
    const next = get().locale === 'en' ? 'tr' : 'en';
    set({ locale: next });
  },
}));
