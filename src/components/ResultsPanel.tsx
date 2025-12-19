import { useRaceStore } from '../store/useRaceStore';
import { useTranslation } from '../i18n/useTranslation';

export function ResultsPanel() {
  const { program, results } = useRaceStore();
  const { t } = useTranslation();

  const getRoundColor = () => {
    return {
      bg: 'bg-emerald-500',
      bgLight: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      text: 'text-emerald-200',
      textAccent: 'text-emerald-400',
      textAccent80: 'text-emerald-400/80',
      textAccent60: 'text-emerald-400/60',
      bgRow: 'bg-emerald-500/5',
    };
  };

  return (
    <div className="bg-surface rounded-xl shadow-glow-surface border border-surface-highlight flex flex-col overflow-hidden">
      <div className="p-3 bg-gradient-to-r from-emerald-900/20 to-transparent border-b border-emerald-900/30">
        <h2 className="font-bold text-emerald-400 text-sm text-center tracking-wide uppercase text-[11px]">
          {t('RESULTS.TITLE')}
        </h2>
      </div>
      <div className="overflow-y-auto flex-1 p-3 space-y-4">
        {program.length === 0 ? (
          <div className="text-center py-8 text-text-muted text-sm">{t('RESULTS.EMPTY')}</div>
        ) : (
          program.map((round) => {
            const roundResult = results[round.round];
            const color = getRoundColor();
            const hasResults = !!roundResult && roundResult.length > 0;
            const opacity = hasResults ? '' : 'opacity-50';

            return (
              <div key={round.round} className="relative">
                {hasResults && (
                  <div className={`absolute -left-3 top-2 w-1 h-8 ${color.bg} rounded-r`}></div>
                )}
                <div
                  className={`${
                    hasResults
                      ? `${color.bgLight} border ${color.border} ${color.text} shadow-[0_0_10px_rgba(16,185,129,0.1)]`
                      : 'bg-surface-highlight/30 border border-surface-highlight text-gray-400'
                  } text-xs font-bold text-center py-1.5 mb-2 rounded ${opacity}`}
                >
                  {t('RESULTS.LAP')} {round.round}{' '}
                  <span className={`${hasResults ? color.textAccent : 'text-gray-500'} mx-1`}>
                    •
                  </span>{' '}
                  {round.distance}
                  {t('RACE.METERS')}
                </div>
                <table className={`w-full text-xs ${opacity}`}>
                  <thead className="text-text-muted border-b border-surface-highlight/50">
                    <tr>
                      <th className="py-1.5 text-left w-8 font-normal">{t('RESULTS.NUMBER')}</th>
                      <th className="py-1.5 text-left font-normal">
                        {hasResults ? t('RESULTS.FINISHED') : t('RESULTS.PENDING')}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-highlight/30 text-gray-300">
                    {hasResults ? (
                      roundResult.map((result, idx) => {
                        const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : '';

                        return (
                          <tr key={result.horseId} className={idx === 0 ? color.bgRow : ''}>
                            <td
                              className={`py-1.5 font-bold ${
                                idx === 0
                                  ? color.textAccent
                                  : idx === 1
                                    ? color.textAccent80
                                    : idx === 2
                                      ? color.textAccent60
                                      : 'text-text-muted'
                              }`}
                            >
                              {medal || result.position}
                            </td>
                            <td className={`py-1.5 ${idx === 0 ? 'font-medium text-white' : ''}`}>
                              {result.horseName}
                            </td>
                          </tr>
                        );
                      })
                    ) : (
                      <>
                        <tr>
                          <td className="py-1.5">-</td>
                          <td className="py-1.5">-</td>
                        </tr>
                        <tr>
                          <td className="py-1.5">-</td>
                          <td className="py-1.5">-</td>
                        </tr>
                        <tr>
                          <td className="py-1.5">-</td>
                          <td className="py-1.5">-</td>
                        </tr>
                      </>
                    )}
                  </tbody>
                </table>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
