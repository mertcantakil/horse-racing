import { useMemo } from 'react';
import { useRaceStore } from '../store/useRaceStore';
import { useTranslation } from '../i18n/useTranslation';

export function RaceTrack() {
  const { program, currentRoundIndex, positions, results } = useRaceStore();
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

  // Stable sorted horses: finished horses maintain their finish order, unfinished sorted by progress
  const sortedHorses = useMemo(() => {
    if (!currentRound) return [];

    const roundResults = results[currentRound.round] || [];
    const finishedHorseIds = new Set(roundResults.map((r) => r.horseId));

    // Separate finished and unfinished horses
    // Use horseMap to get stable horse references
    const finishedHorses: Array<{ horseId: number; position: number }> = [];
    const unfinishedHorses: Array<{ horseId: number; progress: number }> = [];

    currentRound.horses.forEach((horse) => {
      if (finishedHorseIds.has(horse.id)) {
        const finishResult = roundResults.find((r) => r.horseId === horse.id);
        if (finishResult) {
          finishedHorses.push({ horseId: horse.id, position: finishResult.position });
        }
      } else {
        unfinishedHorses.push({
          horseId: horse.id,
          progress: positions[horse.id] || 0,
        });
      }
    });

    // Sort finished horses by finish position (stable, never changes)
    finishedHorses.sort((a, b) => a.position - b.position);

    // Sort unfinished horses by progress (changes during race)
    unfinishedHorses.sort((a, b) => b.progress - a.progress);

    // Combine: finished first (in finish order), then unfinished (by progress)
    // Get stable horse objects from horseMap
    return [
      ...finishedHorses.map((f) => horseMap.get(f.horseId)!),
      ...unfinishedHorses.map((u) => horseMap.get(u.horseId)!),
    ].filter(Boolean);
  }, [currentRound, positions, results, horseMap]);

  if (!currentRound) {
    return (
      <section className="col-span-12 lg:col-span-5 flex flex-col h-full bg-[#0a0a0a] rounded-xl overflow-hidden border border-surface-highlight shadow-glow-surface relative">
        <div className="flex-1 flex items-center justify-center text-text-muted">
          <p>{t('RACE.NO_ACTIVE')}</p>
        </div>
      </section>
    );
  }

  const roundResults = results[currentRound.round] || [];
  const finishedHorseIds = new Set(roundResults.map((r) => r.horseId));

  return (
    <section className="col-span-12 lg:col-span-5 flex flex-col h-full bg-[#0a0a0a] rounded-xl overflow-hidden border border-surface-highlight shadow-glow-surface relative">
      <div className="absolute right-12 top-0 bottom-0 w-1 bg-red-600 z-10 shadow-[0_0_20px_rgba(220,38,38,0.8)]"></div>
      <div
        className="absolute right-3 bottom-2 text-red-500 font-black text-[10px] tracking-[0.3em] z-20 opacity-80"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        {t('RACE.FINISH_LINE')}
      </div>
      <div className="flex-1 flex flex-col justify-center py-6 relative bg-gradient-to-r from-[#0a0a0a] via-[#111] to-[#0a0a0a]">
        {sortedHorses.map((horse, idx) => {
          // Get stable horse object from map to prevent color/name changes
          const stableHorse = horseMap.get(horse.id) || horse;
          const isFinished = finishedHorseIds.has(stableHorse.id);
          const finishPosition = roundResults.find((r) => r.horseId === stableHorse.id)?.position;

          // For finished horses, use 100% progress (at finish line)
          // For unfinished horses, use current progress
          const progress = isFinished ? 1.0 : positions[stableHorse.id] || 0;

          return (
            <div
              key={stableHorse.id}
              className="flex-1 border-b border-dashed border-gray-800 flex items-center relative group"
            >
              <div className="w-8 h-full bg-surface-highlight text-gray-400 flex items-center justify-center font-bold text-xs z-20 border-r border-gray-700">
                {finishPosition || idx + 1}
              </div>
              <div
                className={`absolute transition-all duration-100 ease-linear z-10 ${
                  isFinished ? '' : 'horse-run-animation'
                }`}
                style={{
                  left: `${Math.min(95, progress * 100)}%`,
                }}
              >
                <div className="text-[10px] text-gray-300 text-center mb-0.5 leading-tight drop-shadow-[0_0_6px_rgba(0,0,0,0.6)]">
                  {stableHorse.name}
                </div>
                <i
                  className="fa-solid fa-horse text-2xl drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]"
                  style={{
                    color: stableHorse.color,
                    filter: `drop-shadow(0 0 8px ${stableHorse.color}80)`,
                  }}
                ></i>
                <div
                  className="h-1 w-8 rounded-full blur-sm mt-1 mx-auto"
                  style={{
                    backgroundColor: `${stableHorse.color}33`,
                  }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-surface/90 backdrop-blur-md px-8 py-3 rounded-2xl shadow-glow-surface border border-surface-highlight flex items-center gap-4">
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase text-text-muted font-bold tracking-wider">
            {t('RACE.CURRENT_LAP')}
          </span>
          <span className="text-white font-black text-xl tracking-tight">
            {currentRound.round}
            <span className="text-primary text-base align-top">
              {currentRound.round === 1
                ? 'st'
                : currentRound.round === 2
                  ? 'nd'
                  : currentRound.round === 3
                    ? 'rd'
                    : 'th'}
            </span>
          </span>
        </div>
        <div className="h-8 w-px bg-surface-highlight"></div>
        <div className="flex flex-col items-center">
          <span className="text-[10px] uppercase text-text-muted font-bold tracking-wider">
            {t('RACE.DISTANCE')}
          </span>
          <span className="text-warning font-black text-xl tracking-tight">
            {currentRound.distance}
            <span className="text-xs text-text-muted ml-0.5 align-middle font-normal">
              {t('RACE.METERS')}
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
