import type { Horse, Round, GenerateProgramRequest } from '../domain/types';

// Seeded random number generator
class SeededRandom {
  private seed: number;

  constructor(seed: number) {
    this.seed = seed;
  }

  next(): number {
    this.seed = (this.seed * 9301 + 49297) % 233280;
    return this.seed / 233280;
  }

  nextInt(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min;
  }
}

// Unique color pool
const COLOR_POOL = [
  '#ef4444', // red
  '#3b82f6', // blue
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // violet
  '#ec4899', // pink
  '#14b8a6', // teal
  '#06b6d4', // cyan
  '#22c55e', // emerald
  '#f97316', // orange
  '#6366f1', // indigo
  '#f43f5e', // rose
  '#84cc16', // lime
  '#a855f7', // purple
  '#0ea5e9', // sky
  '#64748b', // slate
  '#111827', // near-black
  '#7c3aed', // deep violet
  '#d946ef', // fuchsia
  '#e11d48', // crimson
];

// Horse name pool (20 fixed names)
const HORSE_NAMES = [
  'Bold Pilot',
  'Karayel',
  'Turbo',
  'Şahbatur',
  'Yıldırımhan',
  'Kral Yolu',
  'Asilbey',
  'Altınok',
  'Demirkır',
  'Uluçınar',
  'Gökhan',
  'Hızlıtay',
  'Cesur Yürek',
  'Kara Şimşek',
  'Dorukhan',
  'Akasya',
  'Fırtına Vadisi',
  'Şehzade',
  'Mavi Ateş',
  'Kayı Beyi',
];

export function generateHorses(seed?: number): Horse[] {
  const random =
    seed !== undefined
      ? new SeededRandom(seed)
      : {
          next: () => Math.random(),
          nextInt: (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min,
        };

  const usedColors = new Set<string>();
  const usedNames = new Set<string>();
  const horses: Horse[] = [];

  for (let i = 0; i < 20; i++) {
    let color: string;
    let colorIndex: number;
    do {
      colorIndex = random.nextInt(0, COLOR_POOL.length - 1);
      color = COLOR_POOL[colorIndex];
    } while (usedColors.has(color));
    usedColors.add(color);

    let name: string;
    let nameIndex: number;
    do {
      nameIndex = random.nextInt(0, HORSE_NAMES.length - 1);
      name = HORSE_NAMES[nameIndex];
    } while (usedNames.has(name));
    usedNames.add(name);

    const condition = random.nextInt(1, 100);

    horses.push({
      id: i + 1,
      name,
      color,
      condition,
    });
  }

  return horses;
}

export function generateProgram(horseIds: number[], allHorses: Horse[], seed?: number): Round[] {
  const random =
    seed !== undefined
      ? new SeededRandom(seed)
      : {
          next: () => Math.random(),
          nextInt: (min: number, max: number) => Math.floor(Math.random() * (max - min + 1)) + min,
        };

  const distances = [1200, 1400, 1600, 1800, 2000, 2200];
  const rounds: Round[] = [];

  for (let roundNum = 1; roundNum <= 6; roundNum++) {
    // Select 10 random horses from the pool
    const availableHorses = allHorses.filter((h) => horseIds.includes(h.id));
    const selectedHorses: Horse[] = [];
    const selectedIndices = new Set<number>();

    while (selectedHorses.length < 10 && selectedHorses.length < availableHorses.length) {
      const index = random.nextInt(0, availableHorses.length - 1);
      if (!selectedIndices.has(index)) {
        selectedIndices.add(index);
        selectedHorses.push(availableHorses[index]);
      }
    }

    rounds.push({
      round: roundNum,
      distance: distances[roundNum - 1],
      horses: selectedHorses,
    });
  }

  return rounds;
}

// Mock API functions
export async function mockFetchHorses(seed?: number): Promise<Horse[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 300));
  return generateHorses(seed);
}

export async function mockGenerateProgram(request: GenerateProgramRequest): Promise<Round[]> {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const { horseIds, seed } = request;
  const horses = generateHorses(seed);
  return generateProgram(horseIds, horses, seed);
}
