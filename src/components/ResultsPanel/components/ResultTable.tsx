import { useTranslation } from '../../../i18n/useTranslation';
import { getResultsColor } from '../../../shared/constants/colors';
import type { FinishOrder } from '../../../shared/models/schemas';

interface ResultTableProps {
  results: FinishOrder[];
  opacity?: string;
}

export function ResultTable({ results, opacity = '' }: ResultTableProps) {
  const { t } = useTranslation();
  const color = getResultsColor();

  // Sort results by position flag (1, 2, 3...)
  const sortedResults = [...results].sort((a, b) => a.position - b.position);

  return (
    <table className={`w-full text-xs ${opacity}`}>
      <thead className="text-text-muted border-b border-surface-highlight/50">
        <tr>
          <th className="py-1.5 text-left w-8 font-normal">{t('RESULTS.NUMBER')}</th>
          <th className="py-1.5 text-left font-normal">{t('RESULTS.FINISHED')}</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-surface-highlight/30 text-gray-300">
        {sortedResults.map((result, idx) => {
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
              <td className={`py-1.5 ${idx === 0 ? 'font-medium text-white' : ''}`}>{result.horseName}</td>
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

