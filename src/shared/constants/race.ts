// Race simulation constants
export const TICK_INTERVAL_MS = 33; // ~30 fps

// Race distances for each round
export const RACE_DISTANCES = [1200, 1400, 1600, 1800, 2000, 2200];

// Calculate target duration for a race distance
// 1200m -> 6s, +1s per +200m up to 2200m -> 11s
export function targetDurationSeconds(distance: number): number {
  const extra = Math.max(0, distance - 1200) / 200;
  return 6 + extra;
}

// Race configuration
export const RACE_CONFIG = {
  TOTAL_HORSES: 20,
  HORSES_PER_ROUND: 10,
  TOTAL_ROUNDS: 6,
  MIN_CONDITION: 1,
  MAX_CONDITION: 100,
} as const;

