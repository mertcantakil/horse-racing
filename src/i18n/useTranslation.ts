import en from './en.json';
import tr from './tr.json';
import { useLocaleStore } from '../store/useLocaleStore';

const translations = {
  en,
  tr,
} as const;

// Nested keys support type definition
type NestedKeyOf<ObjectType extends object> = {
  [Key in keyof ObjectType & (string | number)]: ObjectType[Key] extends object
    ? `${Key}` | `${Key}.${NestedKeyOf<ObjectType[Key]>}`
    : `${Key}`;
}[keyof ObjectType & (string | number)];

export type TranslationKey = NestedKeyOf<typeof en>;

export function useTranslation() {
  const locale = useLocaleStore((state) => state.locale);
  const setLocale = useLocaleStore((state) => state.setLocale);
  const toggleLocale = useLocaleStore((state) => state.toggleLocale);

  const t = (key: TranslationKey): string => {
    const table = translations[locale] ?? translations.en;
    const keys = key.split('.') as Array<keyof typeof table>;
    
    let value: any = table;
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        return key;
      }
    }
    
    return typeof value === 'string' ? value : key;
  };

  return {
    t,
    locale,
    setLocale,
    toggleLocale,
  };
}
