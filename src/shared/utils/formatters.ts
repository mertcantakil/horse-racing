// Format round number with ordinal suffix (1st, 2nd, 3rd, 4th, etc.)
export function formatRoundNumber(round: number): string {
  if (round === 1) return 'st';
  if (round === 2) return 'nd';
  if (round === 3) return 'rd';
  return 'th';
}

// Format distance with unit
export function formatDistance(distance: number, unit: string): string {
  return `${distance}${unit}`;
}

