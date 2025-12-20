import { Button } from '../common/Button';
import { useTranslation } from '../../i18n/useTranslation';

interface GenerateButtonProps {
  onClick: () => void;
  disabled: boolean;
  loading: boolean;
  hasHorses: boolean;
}

export function GenerateButton({ onClick, disabled, loading, hasHorses }: GenerateButtonProps) {
  const { t } = useTranslation();

  const title = disabled
    ? 'Please wait...'
    : !hasHorses
      ? 'Will fetch horses automatically'
      : t('CONTROLS.GENERATE');

  return (
    <Button
      onClick={onClick}
      disabled={disabled}
      variant="secondary"
      title={title}
      className="px-2 sm:px-3 md:px-4"
    >
      <span className="hidden sm:inline">{loading ? t('CONTROLS.GENERATE') + '...' : t('CONTROLS.GENERATE')}</span>
      <span className="sm:hidden">{loading ? '...' : t('CONTROLS.GENERATE').charAt(0)}</span>
    </Button>
  );
}

