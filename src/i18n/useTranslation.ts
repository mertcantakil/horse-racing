import en from './en.json';
import tr from './tr.json';
import { useLocaleStore, type Locale } from '../store/useLocaleStore';

const translations: Record<Locale, Record<string, string>> = {
  en,
  tr,
};

export type TranslationKey = keyof typeof en;

export function useTranslation() {
  const locale = useLocaleStore((state) => state.locale);
  const setLocale = useLocaleStore((state) => state.setLocale);
  const toggleLocale = useLocaleStore((state) => state.toggleLocale);

  const t = (key: TranslationKey): string => {
    const table = translations[locale] ?? translations.en;
    return table[key] ?? key;
  };

  return {
    t,
    locale,
    setLocale,
    toggleLocale,
  };
}
