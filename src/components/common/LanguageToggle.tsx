import { Button } from './Button';
import { useTranslation } from '../../i18n/useTranslation';

export function LanguageToggle() {
  const { t, toggleLocale, locale } = useTranslation();

  return (
    <Button onClick={toggleLocale} variant="secondary" className="px-2 sm:px-3" title="Toggle language">
      <span className="hidden sm:inline">{t('CONTROLS.LANG_TOGGLE')} </span>
      <span>({locale.toUpperCase()})</span>
    </Button>
  );
}

