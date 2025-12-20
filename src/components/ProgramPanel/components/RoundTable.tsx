import { useTranslation } from '../../../i18n/useTranslation';
import { getProgramRoundColor } from '../../../shared/constants/colors';
import type { Horse } from '../../../shared/models/schemas';

interface RoundTableProps {
  horses: Horse[];
  round: number;
  opacity?: string;
}

export function RoundTable({ horses, round, opacity = '' }: RoundTableProps) {
  const { t } = useTranslation();
  const color = getProgramRoundColor(round);

  return (
    <table className={`w-full text-xs ${opacity}`}>
      <thead className="text-text-muted border-b border-surface-highlight/50">
        <tr>
          <th className="py-1.5 text-left w-8 font-normal">{t('PROGRAM.POS')}</th>
          <th className="py-1.5 text-left font-normal">{t('PROGRAM.HORSE')}</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-surface-highlight/30 text-gray-300">
        {horses.map((horse, pos) => (
          <tr key={horse.id}>
            <td
              className={`py-1.5 font-bold ${
                pos === 0
                  ? color.textAccent
                  : pos === 1
                    ? color.textAccent80
                    : pos === 2
                      ? color.textAccent60
                      : 'text-text-muted'
              }`}
            >
              {pos + 1}
            </td>
            <td className="py-1.5">{horse.name}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

