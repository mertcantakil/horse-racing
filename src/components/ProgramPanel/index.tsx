import { useRaceStore } from '../../store/useRaceStore';
import { useTranslation } from '../../i18n/useTranslation';
import { RoundCard } from './components/RoundCard';
import { RoundTable } from './components/RoundTable';
import { RACE_CONFIG } from '../../shared/constants/race';

export function ProgramPanel() {
  const { program } = useRaceStore();
  const { t } = useTranslation();

  return (
    <div className="bg-surface rounded-xl shadow-glow-surface border border-surface-highlight flex flex-col overflow-hidden h-[350px] lg:h-auto">
      <div className="p-3 bg-gradient-to-r from-blue-900/20 to-transparent border-b border-blue-900/30 flex items-center justify-center">
        <h2 className="font-bold text-blue-400 text-sm text-center tracking-wide uppercase text-[11px]">
          {t('PROGRAM.TITLE')}
        </h2>
      </div>
      <div className="overflow-y-auto flex-1 p-3 space-y-4">
        {program.length === 0 ? (
          <div className="text-center py-8 text-text-muted text-sm">{t('PROGRAM.EMPTY')}</div>
        ) : (
          program.map((round, idx) => {
            const isActive = idx === 0;
            const opacity = isActive ? '' : 'opacity-70';

            return (
              <RoundCard key={round.round} round={round} isActive={isActive}>
                <RoundTable horses={round.horses.slice(0, RACE_CONFIG.HORSES_PER_ROUND)} round={round.round} opacity={opacity} />
              </RoundCard>
            );
          })
        )}
      </div>
    </div>
  );
}

