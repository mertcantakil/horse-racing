// Round color palettes for program panel
export const PROGRAM_ROUND_COLORS = [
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
] as const;

// Results panel color palette
export const RESULTS_COLORS = {
  bg: 'bg-emerald-500',
  bgLight: 'bg-emerald-500/10',
  border: 'border-emerald-500/20',
  text: 'text-emerald-200',
  textAccent: 'text-emerald-400',
  textAccent80: 'text-emerald-400/80',
  textAccent60: 'text-emerald-400/60',
  bgRow: 'bg-emerald-500/5',
} as const;

// Color utility functions

// Get condition color class based on condition value (0-100)
// Scale from green (100) to red (0)
export function getConditionColor(condition: number): string {
  if (condition >= 75) return 'text-emerald-400';
  if (condition >= 50) return 'text-yellow-400';
  if (condition >= 25) return 'text-orange-400';
  return 'text-red-400';
}

// Get round color palette for program panel
export function getProgramRoundColor(round: number): typeof PROGRAM_ROUND_COLORS[number] {
  return PROGRAM_ROUND_COLORS[(round - 1) % PROGRAM_ROUND_COLORS.length];
}

// Get results color palette
export function getResultsColor(): typeof RESULTS_COLORS {
  return RESULTS_COLORS;
}

