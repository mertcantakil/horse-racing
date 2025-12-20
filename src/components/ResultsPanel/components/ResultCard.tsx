import { useTranslation } from '../../../i18n/useTranslation';
import { getResultsColor } from '../../../shared/constants/colors';
import type { Round, FinishOrder } from '../../../shared/models/schemas';

interface ResultCardProps {
  round: Round;
  results: FinishOrder[] | undefined;
  children: React.ReactNode;
}

export function ResultCard({ round, results, children }: ResultCardProps) {
  const { t } = useTranslation();
  const color = getResultsColor();
  const hasResults = !!results && results.length > 0;
  const opacity = hasResults ? '' : 'opacity-50';

  return (
    <div className="relative">
      {hasResults && <div className={`absolute -left-3 top-2 w-1 h-8 ${color.bg} rounded-r`}></div>}
      <div
        className={`${
          hasResults
            ? `${color.bgLight} border ${color.border} ${color.text} shadow-[0_0_10px_rgba(16,185,129,0.1)]`
            : 'bg-surface-highlight/30 border border-surface-highlight text-gray-400'
        } text-xs font-bold text-center py-1.5 mb-2 rounded ${opacity}`}
      >
        {t('RESULTS.LAP')} {round.round}{' '}
        <span className={`${hasResults ? color.textAccent : 'text-gray-500'} mx-1`}>•</span> {round.distance}
        {t('RACE.METERS')}
      </div>
      {children}
    </div>
  );
}

