import { useTranslation } from '../../../i18n/useTranslation';
import { formatRoundNumber } from '../../../shared/utils/formatters';
import type { Round } from '../../../shared/models/schemas';

interface RaceInfoProps {
  round: Round;
}

export function RaceInfo({ round }: RaceInfoProps) {
  const { t } = useTranslation();

  return (
    <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-surface/90 backdrop-blur-md px-8 py-3 rounded-2xl shadow-glow-surface border border-surface-highlight flex items-center gap-4">
      <div className="flex flex-col items-center">
        <span className="text-[10px] uppercase text-text-muted font-bold tracking-wider">
          {t('RACE.CURRENT_LAP')}
        </span>
        <span className="text-white font-black text-xl tracking-tight">
          {round.round}
          <span className="text-primary text-base align-top">{formatRoundNumber(round.round)}</span>
        </span>
      </div>
      <div className="h-8 w-px bg-surface-highlight"></div>
      <div className="flex flex-col items-center">
        <span className="text-[10px] uppercase text-text-muted font-bold tracking-wider">
          {t('RACE.DISTANCE')}
        </span>
        <span className="text-warning font-black text-xl tracking-tight">
          {round.distance}
          <span className="text-xs text-text-muted ml-0.5 align-middle font-normal">
            {t('RACE.METERS')}
          </span>
        </span>
      </div>
    </div>
  );
}

