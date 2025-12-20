import { useRaceStore } from '../../store/useRaceStore';
import { RaceButton } from './RaceButton';
import { GenerateButton } from './GenerateButton';
import { LanguageToggle } from '../common/LanguageToggle';

export function Controls() {
  const { raceStatus, startRace, pauseRace, resumeRace, resetRace, program, loading, generateProgramAction, horses } = useRaceStore();

  const canStart = raceStatus === 'idle' && program.length > 0;
  const canPause = raceStatus === 'running';
  const canResume = raceStatus === 'paused';
  const canReset = raceStatus !== 'idle';
  const canGenerate = !loading;

  const handleGenerate = () => {
    if (loading) {
      return;
    }
    generateProgramAction().catch((err) => {
      console.error('Failed to generate program:', err);
    });
  };

  return (
    <div className="flex items-center gap-1 sm:gap-2 md:gap-3 flex-wrap sm:flex-nowrap">
      {canStart && <RaceButton type="start" onClick={startRace} />}
      {canPause && <RaceButton type="pause" onClick={pauseRace} />}
      {canResume && <RaceButton type="resume" onClick={resumeRace} />}
      {canReset && <RaceButton type="reset" onClick={resetRace} />}
      <GenerateButton onClick={handleGenerate} disabled={!canGenerate} loading={loading} hasHorses={horses.length > 0} />
      <LanguageToggle />
    </div>
  );
}

