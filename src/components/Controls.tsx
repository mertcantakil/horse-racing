import { useRaceStore } from '../store/useRaceStore';
import { useTranslation } from '../i18n/useTranslation';

export function Controls() {
  const { raceStatus, startRace, pauseRace, resumeRace, resetRace, program } = useRaceStore();
  const { t, toggleLocale, locale } = useTranslation();

  const canStart = raceStatus === 'idle' && program.length > 0;
  const canPause = raceStatus === 'running';
  const canResume = raceStatus === 'paused';
  const canReset = raceStatus !== 'idle';

  return (
    <div className="flex items-center gap-3">
      {canStart && (
        <button
          onClick={startRace}
          className="px-5 py-2 text-xs font-bold text-black bg-success hover:bg-emerald-400 rounded-lg transition-all duration-200 shadow-[0_0_15px_rgba(16,185,129,0.3)] flex items-center gap-2 uppercase tracking-wide"
        >
          <i className="fa-solid fa-play"></i> {t('CONTROLS.START')}
        </button>
      )}
      {canPause && (
        <button
          onClick={pauseRace}
          className="px-4 py-2 text-xs font-semibold text-text-muted hover:text-white bg-surface-highlight/50 hover:bg-surface-highlight border border-surface-highlight rounded-lg transition-all duration-200"
        >
          {t('CONTROLS.PAUSE')}
        </button>
      )}
      {canResume && (
        <button
          onClick={resumeRace}
          className="px-5 py-2 text-xs font-bold text-black bg-success hover:bg-emerald-400 rounded-lg transition-all duration-200 shadow-[0_0_15px_rgba(16,185,129,0.3)] flex items-center gap-2 uppercase tracking-wide"
        >
          <i className="fa-solid fa-play"></i> {t('CONTROLS.RESUME')}
        </button>
      )}
      {canReset && (
        <button
          onClick={resetRace}
          className="px-4 py-2 text-xs font-semibold text-text-muted hover:text-white bg-surface-highlight/50 hover:bg-surface-highlight border border-surface-highlight rounded-lg transition-all duration-200"
        >
          {t('CONTROLS.RESET')}
        </button>
      )}
      <button
        onClick={toggleLocale}
        className="px-3 py-2 text-xs font-semibold text-text-muted hover:text-white bg-surface-highlight/50 hover:bg-surface-highlight border border-surface-highlight rounded-lg transition-all duration-200"
        title="Toggle language"
      >
        {t('CONTROLS.LANG_TOGGLE')} ({locale.toUpperCase()})
      </button>
    </div>
  );
}
