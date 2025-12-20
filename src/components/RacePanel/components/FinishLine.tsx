import { useTranslation } from '../../../i18n/useTranslation';

export function FinishLine() {
  const { t } = useTranslation();

  return (
    <>
      <div className="absolute right-12 top-0 bottom-0 w-1 bg-red-600 z-10 shadow-[0_0_20px_rgba(220,38,38,0.8)]"></div>
      <div
        className="absolute right-3 bottom-2 text-red-500 font-black text-[10px] tracking-[0.3em] z-20 opacity-80"
        style={{ writingMode: 'vertical-rl', textOrientation: 'mixed' }}
      >
        {t('RACE.FINISH_LINE')}
      </div>
    </>
  );
}

