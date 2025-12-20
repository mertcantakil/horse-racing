import { useMemo } from 'react';
import { useRaceStore } from '../../store/useRaceStore';
import { useTranslation } from '../../i18n/useTranslation';
import { HorseIcon } from './components/HorseIcon';
import { FinishLine } from './components/FinishLine';
import { RaceInfo } from './components/RaceInfo';

export function RacePanel() {
  const { program, currentRoundIndex, positions, results, countdown } = useRaceStore();
  const { t } = useTranslation();

  const currentRound = currentRoundIndex >= 0 ? program[currentRoundIndex] : null;

  // Create a stable horse map by ID to prevent color/name changes
  // Use currentRoundIndex to ensure we only recreate when round actually changes
  const horseMap = useMemo(() => {
    if (!currentRound) return new Map();
    const map = new Map();
    currentRound.horses.forEach((horse) => {
      map.set(horse.id, horse);
    });
    return map;
  }, [currentRoundIndex, currentRound?.round]); // Recreate only when round changes

  // Each horse gets a position flag when it finishes (1, 2, 3...)
  const horsesWithData = useMemo(() => {
    if (!currentRound) {
      return [];
    }

    const roundResults = results[currentRound.round] || [];
    const resultsMap = new Map(roundResults.map((r) => [r.horseId, r]));

    // Return horses in program order with their data
    return currentRound.horses.map((horse) => {
      const stableHorse = horseMap.get(horse.id) || horse;
      const finishResult = resultsMap.get(horse.id);
      const isFinished = !!finishResult;
      const progress = isFinished ? 1.0 : positions[horse.id] || 0;
      const finishPosition = finishResult?.position;

      return {
        horse: stableHorse,
        progress,
        isFinished,
        finishPosition,
      };
    });
  }, [currentRound, positions, results, horseMap]);

  if (!currentRound) {
    return (
      <section className="col-span-12 lg:col-span-5 flex flex-col bg-[#0a0a0a] rounded-xl overflow-hidden border border-surface-highlight shadow-glow-surface relative h-[350px] lg:h-auto">
        <div className="flex-1 flex items-center justify-center text-text-muted">
          <p>{t('RACE.NO_ACTIVE')}</p>
        </div>
      </section>
    );
  }

  return (
    <section className="col-span-12 lg:col-span-5 flex flex-col bg-[#0a0a0a] rounded-xl overflow-hidden border border-surface-highlight shadow-glow-surface relative h-[350px] lg:h-auto">
      <FinishLine />
      <div className="flex-1 flex flex-col justify-center py-6 relative bg-gradient-to-r from-[#0a0a0a] via-[#111] to-[#0a0a0a]">
        {/* Countdown overlay */}
        {countdown !== null && (
          <div className="absolute inset-0 flex items-center justify-center z-50 bg-[#0a0a0a]/90 backdrop-blur-sm">
            <div className="text-center">
              <div className="text-9xl font-black text-primary mb-4 animate-pulse drop-shadow-[0_0_30px_rgba(99,102,241,0.8)]">
                {countdown}
              </div>
              <div className="text-xl text-text-muted uppercase tracking-wider font-bold">
                {t('RACE.NEXT_ROUND')}
              </div>
            </div>
          </div>
        )}
        {horsesWithData.map((item, idx) => {
          const { horse, progress, isFinished, finishPosition } = item;
          const displayPosition = finishPosition || idx + 1;

          return (
            <HorseIcon
              key={horse.id}
              horse={horse}
              progress={progress}
              isFinished={isFinished}
              position={displayPosition}
            />
          );
        })}
      </div>
      <RaceInfo round={currentRound} />
    </section>
  );
}

