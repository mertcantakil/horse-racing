import type { Horse, Round, GenerateProgramRequest } from '../shared/models/schemas';
import { SeededRandom } from '../shared/utils/random';
import { COLOR_POOL, HORSE_NAMES } from '../shared/constants/horses';
import { RACE_DISTANCES, RACE_CONFIG } from '../shared/constants/race';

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

  for (let i = 0; i < RACE_CONFIG.TOTAL_HORSES; i++) {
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

    const condition = random.nextInt(RACE_CONFIG.MIN_CONDITION, RACE_CONFIG.MAX_CONDITION);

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

  const rounds: Round[] = [];

  for (let roundNum = 1; roundNum <= RACE_CONFIG.TOTAL_ROUNDS; roundNum++) {
    // Select random horses from the pool
    const availableHorses = allHorses.filter((h) => horseIds.includes(h.id));
    const selectedHorses: Horse[] = [];
    const selectedIndices = new Set<number>();

    while (selectedHorses.length < RACE_CONFIG.HORSES_PER_ROUND && selectedHorses.length < availableHorses.length) {
      const index = random.nextInt(0, availableHorses.length - 1);
      if (!selectedIndices.has(index)) {
        selectedIndices.add(index);
        selectedHorses.push(availableHorses[index]);
      }
    }

    rounds.push({
      round: roundNum,
      distance: RACE_DISTANCES[roundNum - 1],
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
