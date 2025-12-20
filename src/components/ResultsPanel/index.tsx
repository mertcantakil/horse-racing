import { useRaceStore } from '../../store/useRaceStore';
import { useTranslation } from '../../i18n/useTranslation';
import { ResultCard } from './components/ResultCard';
import { ResultTable } from './components/ResultTable';

export function ResultsPanel() {
  const { program, results } = useRaceStore();
  const { t } = useTranslation();

  return (
    <div className="bg-surface rounded-xl shadow-glow-surface border border-surface-highlight flex flex-col overflow-hidden h-[350px] lg:h-auto">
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
            const hasResults = !!roundResult && roundResult.length > 0;
            const opacity = hasResults ? '' : 'opacity-50';

            return (
              <ResultCard key={round.round} round={round} results={roundResult}>
                {hasResults ? (
                  <ResultTable results={roundResult} opacity={opacity} />
                ) : (
                  <table className={`w-full text-xs ${opacity}`}>
                    <thead className="text-text-muted border-b border-surface-highlight/50">
                      <tr>
                        <th className="py-1.5 text-left w-8 font-normal">{t('RESULTS.NUMBER')}</th>
                        <th className="py-1.5 text-left font-normal">{t('RESULTS.PENDING')}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-surface-highlight/30 text-gray-300">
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
                    </tbody>
                  </table>
                )}
              </ResultCard>
            );
          })
        )}
      </div>
    </div>
  );
}

