import { HorseListPanel } from './components/HorseListPanel';
import { ProgramPanel } from './components/ProgramPanel';
import { RacePanel } from './components/RacePanel';
import { Controls } from './components/Header/controls';
import { ResultsPanel } from './components/ResultsPanel';
import { useTranslation } from './i18n/useTranslation';

function App() {
  const { t } = useTranslation();

  return (
    <div className="bg-page text-text-main font-sans min-h-screen lg:h-screen flex flex-col lg:overflow-hidden selection:bg-primary selection:text-white">
      <header className="h-16 bg-surface/80 backdrop-blur-md border-b border-surface-highlight flex items-center justify-between px-2 sm:px-4 md:px-6 shadow-lg z-20 shrink-0">
        <div className="flex items-center gap-2 sm:gap-3 md:gap-4 min-w-0">
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 text-white p-1.5 sm:p-2 rounded-lg shadow-glow-sm shrink-0">
            <i className="fa-solid fa-horse-head text-sm sm:text-base md:text-lg"></i>
          </div>
          <div className="min-w-0">
            <h1 className="text-xs sm:text-sm md:text-base lg:text-lg font-bold tracking-tight text-white truncate">{t('APP.TITLE')}</h1>
            <p className="text-[8px] sm:text-[9px] md:text-[10px] text-text-muted uppercase tracking-wider font-semibold">
              {t('APP.SUBTITLE')}
            </p>
          </div>
        </div>
        <Controls />
      </header>
      <main className="flex-1 p-4 lg:p-6 grid grid-cols-12 gap-6 lg:min-h-0 bg-page relative">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none"></div>
        <aside className="col-span-12 lg:col-span-3 flex flex-col gap-4 lg:min-h-0 lg:h-full">
          <HorseListPanel />
        </aside>
        <RacePanel />
        <aside className="col-span-12 lg:col-span-4 flex flex-col lg:h-full lg:min-h-0 gap-6">
          <div className="flex-1 grid grid-cols-2 gap-4 lg:h-full overflow-hidden">
            <ProgramPanel />
            <ResultsPanel />
          </div>
        </aside>
      </main>
    </div>
  );
}

export default App;
