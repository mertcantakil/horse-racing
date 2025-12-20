import type { Horse } from '../../../shared/models/schemas';

interface HorseIconProps {
  horse: Horse;
  progress: number;
  isFinished: boolean;
  position: number;
}

export function HorseIcon({ horse, progress, isFinished, position }: HorseIconProps) {
  return (
    <div className="flex-1 border-b border-dashed border-gray-800 flex items-center relative group">
      <div className="w-8 h-full bg-surface-highlight text-gray-400 flex items-center justify-center font-bold text-xs z-20 border-r border-gray-700">
        {position}
      </div>
      <div
        className={`absolute transition-all duration-100 ease-linear z-10 ${
          isFinished ? '' : 'horse-run-animation'
        }`}
        style={{
          left: `${Math.min(95, progress * 100)}%`,
        }}
      >
        <div className="text-[10px] text-gray-300 text-center mb-0.5 leading-tight drop-shadow-[0_0_6px_rgba(0,0,0,0.6)]">
          {horse.name}
        </div>
        <i
          className="fa-solid fa-horse text-2xl drop-shadow-[0_0_8px_rgba(0,0,0,0.8)]"
          style={{
            color: horse.color,
            filter: `drop-shadow(0 0 8px ${horse.color}80)`,
          }}
        ></i>
        <div
          className="h-1 w-8 rounded-full blur-sm mt-1 mx-auto"
          style={{
            backgroundColor: `${horse.color}33`,
          }}
        ></div>
      </div>
    </div>
  );
}

