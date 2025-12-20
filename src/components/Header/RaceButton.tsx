import { Button } from '../common/Button';
import { useTranslation } from '../../i18n/useTranslation';

interface RaceButtonProps {
  type: 'start' | 'pause' | 'resume' | 'reset';
  onClick: () => void;
  disabled?: boolean;
}

export function RaceButton({ type, onClick, disabled }: RaceButtonProps) {
  const { t } = useTranslation();

  const config = {
    start: {
      label: t('CONTROLS.START'),
      icon: <i className="fa-solid fa-play text-[10px] sm:text-xs"></i>,
      variant: 'success' as const,
      className: 'px-2 sm:px-3 md:px-5',
    },
    pause: {
      label: t('CONTROLS.PAUSE'),
      icon: null,
      variant: 'secondary' as const,
      className: 'px-2 sm:px-3 md:px-4',
    },
    resume: {
      label: t('CONTROLS.RESUME'),
      icon: <i className="fa-solid fa-play text-[10px] sm:text-xs"></i>,
      variant: 'success' as const,
      className: 'px-2 sm:px-3 md:px-5',
    },
    reset: {
      label: t('CONTROLS.RESET'),
      icon: null,
      variant: 'secondary' as const,
      className: 'px-2 sm:px-3 md:px-4',
    },
  };

  const { label, icon, variant, className } = config[type];

  return (
    <Button onClick={onClick} disabled={disabled} variant={variant} icon={icon} className={className}>
      {label}
    </Button>
  );
}

