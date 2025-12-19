import { useEffect, useRef } from 'react';
import { useRaceStore } from '../store/useRaceStore';
import { useTranslation } from '../i18n/useTranslation';

export function HorseListPanel() {
  const { horses, loading, error, fetchHorses } = useRaceStore();
  const { t } = useTranslation();
  const hasFetchedRef = useRef(false);

  useEffect(() => {
    // Fetch only on first mount and when horses are missing
    if (hasFetchedRef.current || horses.length > 0 || loading) {
      return;
    }

    hasFetchedRef.current = true;

    // Fetch with a short delay
    const timeoutId = setTimeout(() => {
      fetchHorses().catch((err) => {
        console.error('Failed to fetch horses:', err);
        hasFetchedRef.current = false; // Error case, try again
      });
    }, 300);

    return () => {
      clearTimeout(timeoutId);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // Run only on mount

  const getConditionColor = (condition: number) => {
    if (condition >= 80) return 'text-emerald-400';
    if (condition >= 60) return 'text-yellow-400';
    return 'text-yellow-500';
  };

  if (loading) {
    return (
      <div className="bg-surface rounded-xl shadow-glow-surface border border-surface-highlight flex flex-col h-full overflow-hidden">
        <div className="p-4 border-b border-surface-highlight flex justify-between items-center bg-surface-highlight/20">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-warning rounded-full"></div>
            <h2 className="font-bold text-gray-200 text-sm tracking-wide">{t('HORSES.TITLE')}</h2>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-text-muted">{t('HORSES.LOADING')}</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-surface rounded-xl shadow-glow-surface border border-surface-highlight flex flex-col h-full overflow-hidden">
        <div className="p-4 border-b border-surface-highlight flex justify-between items-center bg-surface-highlight/20">
          <div className="flex items-center gap-2">
            <div className="w-1 h-4 bg-warning rounded-full"></div>
            <h2 className="font-bold text-gray-200 text-sm tracking-wide">{t('HORSES.TITLE')}</h2>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <p className="text-danger">
            {t('HORSES.ERROR')}: {error}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface rounded-xl shadow-glow-surface border border-surface-highlight flex flex-col h-full overflow-hidden">
      <div className="p-4 border-b border-surface-highlight flex justify-between items-center bg-surface-highlight/20">
        <div className="flex items-center gap-2">
          <div className="w-1 h-4 bg-warning rounded-full"></div>
          <h2 className="font-bold text-gray-200 text-sm tracking-wide">{t('HORSES.TITLE')}</h2>
        </div>
        <span className="text-xs text-text-muted bg-surface-highlight px-2 py-1 rounded">
          {horses.length} {t('HORSES.ACTIVE')}
        </span>
      </div>
      <div className="flex-1 overflow-y-auto">
        <table className="w-full text-xs text-left">
          <thead className="text-text-muted font-semibold border-b border-surface-highlight bg-surface/50 sticky top-0 z-10 backdrop-blur-sm">
            <tr>
              <th className="px-4 py-3">{t('HORSES.NAME')}</th>
              <th className="px-3 py-3 text-center">{t('HORSES.CONDITION')}</th>
              <th className="px-3 py-3 text-center">{t('HORSES.SILK')}</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-highlight">
            {horses.map((horse) => (
              <tr key={horse.id} className="hover:bg-surface-highlight/30 transition-colors group">
                <td className="px-4 py-3 font-medium text-gray-300 group-hover:text-white">
                  {horse.name}
                </td>
                <td
                  className={`px-3 py-3 text-center font-bold ${getConditionColor(horse.condition)}`}
                >
                  {horse.condition}
                </td>
                <td className="px-3 py-3 text-center flex justify-center">
                  <div
                    className="w-2.5 h-2.5 rounded-full shadow-[0_0_8px_rgba(0,0,0,0.6)]"
                    style={{
                      backgroundColor: horse.color,
                      boxShadow: `0 0 8px ${horse.color}80`,
                    }}
                  ></div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
