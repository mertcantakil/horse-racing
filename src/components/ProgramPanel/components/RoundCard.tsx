import { useTranslation } from '../../../i18n/useTranslation';
import type { Round } from '../../../shared/models/schemas';
import { getProgramRoundColor } from '../../../shared/constants/colors';

interface RoundCardProps {
  round: Round;
  isActive?: boolean;
  children: React.ReactNode;
}

export function RoundCard({ round, isActive = false, children }: RoundCardProps) {
  const { t } = useTranslation();
  const color = getProgramRoundColor(round.round);
  const opacity = isActive ? '' : 'opacity-70';

  return (
    <div className="relative">
      <div className={`absolute -left-3 top-2 w-1 h-8 ${color.bg} rounded-r ${opacity}`}></div>
      <div
        className={`bg-surface-highlight/30 border border-surface-highlight ${color.text} text-xs font-bold text-center py-1.5 mb-2 rounded ${opacity}`}
      >
        {t('RESULTS.LAP')} {round.round} <span className={`${color.textAccent} mx-1`}>•</span> {round.distance}
        {t('RACE.METERS')}
      </div>
      {children}
    </div>
  );
}

