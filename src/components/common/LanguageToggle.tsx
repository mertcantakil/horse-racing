import { Button } from './Button';
import { useTranslation } from '../../i18n/useTranslation';

export function LanguageToggle() {
  const { t, toggleLocale, locale } = useTranslation();

  return (
    <Button onClick={toggleLocale} variant="secondary" className="px-3" title="Toggle language">
      {t('CONTROLS.LANG_TOGGLE')} ({locale.toUpperCase()})
    </Button>
  );
}

