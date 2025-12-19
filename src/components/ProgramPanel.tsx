import { useRaceStore } from '../store/useRaceStore';
import { useTranslation } from '../i18n/useTranslation';

export function ProgramPanel() {
  const { program, loading, generateProgramAction, horses } = useRaceStore();
  const { t } = useTranslation();

  const handleGenerate = () => {
    console.log('ProgramPanel: Generate clicked', {
      loading,
      horsesCount: horses.length,
      canClick: !loading,
    });
    if (loading) {
      console.log('ProgramPanel: Ignoring click - already loading');
      return;
    }
    generateProgramAction().catch((err) => {
      console.error('Failed to generate program:', err);
    });
  };

  // Only disable while loading; generateProgramAction auto-fetches horses when missing
  const canGenerate = !loading;

  console.log('ProgramPanel: Render', { loading, horsesCount: horses.length, canGenerate });

  const getRoundColor = (round: number) => {
    const colors = [
      {
        bg: 'bg-blue-500',
        text: 'text-blue-200',
        textAccent: 'text-blue-400',
        textAccent80: 'text-blue-400/80',
        textAccent60: 'text-blue-400/60',
      },
      {
        bg: 'bg-indigo-500',
        text: 'text-indigo-200',
        textAccent: 'text-indigo-400',
        textAccent80: 'text-indigo-400/80',
        textAccent60: 'text-indigo-400/60',
      },
      {
        bg: 'bg-purple-500',
        text: 'text-purple-200',
        textAccent: 'text-purple-400',
        textAccent80: 'text-purple-400/80',
        textAccent60: 'text-purple-400/60',
      },
      {
        bg: 'bg-pink-500',
        text: 'text-pink-200',
        textAccent: 'text-pink-400',
        textAccent80: 'text-pink-400/80',
        textAccent60: 'text-pink-400/60',
      },
      {
        bg: 'bg-violet-500',
        text: 'text-violet-200',
        textAccent: 'text-violet-400',
        textAccent80: 'text-violet-400/80',
        textAccent60: 'text-violet-400/60',
      },
      {
        bg: 'bg-cyan-500',
        text: 'text-cyan-200',
        textAccent: 'text-cyan-400',
        textAccent80: 'text-cyan-400/80',
        textAccent60: 'text-cyan-400/60',
      },
    ];
    return colors[(round - 1) % colors.length];
  };

  return (
    <div className="bg-surface rounded-xl shadow-glow-surface border border-surface-highlight flex flex-col overflow-hidden">
      <div className="p-3 bg-gradient-to-r from-blue-900/20 to-transparent border-b border-blue-900/30 flex items-center justify-between">
        <h2 className="font-bold text-blue-400 text-sm text-center tracking-wide uppercase text-[11px]">
          {t('PROGRAM.TITLE')}
        </h2>
        <button
          onClick={handleGenerate}
          disabled={!canGenerate}
          className="px-3 py-1 text-xs font-semibold text-text-muted hover:text-white bg-surface-highlight/50 hover:bg-surface-highlight border border-surface-highlight rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          title={
            !canGenerate
              ? 'Please wait...'
              : horses.length === 0
                ? 'Will fetch horses automatically'
                : t('CONTROLS.GENERATE')
          }
        >
          {loading ? t('CONTROLS.GENERATE') + '...' : t('CONTROLS.GENERATE')}
        </button>
      </div>
      <div className="overflow-y-auto flex-1 p-3 space-y-4">
        {program.length === 0 ? (
          <div className="text-center py-8 text-text-muted text-sm">{t('PROGRAM.EMPTY')}</div>
        ) : (
          program.map((round, idx) => {
            const color = getRoundColor(round.round);
            const isActive = idx === 0;
            const opacity = isActive ? '' : 'opacity-70';

            return (
              <div key={round.round} className="relative">
                <div
                  className={`absolute -left-3 top-2 w-1 h-8 ${color.bg} rounded-r ${opacity}`}
                ></div>
                <div
                  className={`bg-surface-highlight/30 border border-surface-highlight ${color.text} text-xs font-bold text-center py-1.5 mb-2 rounded ${opacity}`}
                >
                  {t('RESULTS.LAP')} {round.round}{' '}
                  <span className={`${color.textAccent} mx-1`}>•</span> {round.distance}
                  {t('RACE.METERS')}
                </div>
                <table className={`w-full text-xs ${opacity}`}>
                  <thead className="text-text-muted border-b border-surface-highlight/50">
                    <tr>
                      <th className="py-1.5 text-left w-8 font-normal">{t('PROGRAM.POS')}</th>
                      <th className="py-1.5 text-left font-normal">{t('PROGRAM.HORSE')}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-highlight/30 text-gray-300">
                    {round.horses.slice(0, 5).map((horse, pos) => (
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
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
