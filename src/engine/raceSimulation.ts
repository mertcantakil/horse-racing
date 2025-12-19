import type { Horse, FinishOrder } from '../domain/types';

export interface RaceState {
  positions: Record<number, number>; // horseId -> progress (0-1)
  finished: FinishOrder[];
  isComplete: boolean;
}

// Speed tuning: target duration scales by distance (1200m: 6s, +1s per +200m)
const TICK_INTERVAL_MS = 33; // ~30 fps

function targetDurationSeconds(distance: number): number {
  // 1200m -> 6s, +1s per +200m up to 2200m -> 11s
  // Formula: 6 + (distance - 1200) / 200
  const extra = Math.max(0, distance - 1200) / 200;
  return 6 + extra;
}

export class RaceSimulation {
  private state: RaceState;
  private horses: Horse[];
  private distance: number;
  private baseTickProgress: number;
  private tickTimeout: number | null = null;
  private onUpdate: (state: RaceState) => void;
  private onFinish: (finishOrder: FinishOrder[]) => void;
  private isPaused = false;

  constructor(
    horses: Horse[],
    distance: number,
    onUpdate: (state: RaceState) => void,
    onFinish: (finishOrder: FinishOrder[]) => void,
  ) {
    this.horses = horses;
    this.distance = distance;
    this.onUpdate = onUpdate;
    this.onFinish = onFinish;
    const targetSeconds = targetDurationSeconds(distance);
    const ticksPerRace = (targetSeconds * 1000) / TICK_INTERVAL_MS;
    this.baseTickProgress = 1 / ticksPerRace; // progress per tick at average speed

    this.state = {
      positions: {},
      finished: [],
      isComplete: false,
    };

    // Initialize positions
    horses.forEach((horse) => {
      this.state.positions[horse.id] = 0;
    });
  }

  start(): void {
    if (this.tickTimeout !== null) return;
    this.isPaused = false;
    this.tick();
  }

  pause(): void {
    this.isPaused = true;
  }

  resume(): void {
    this.isPaused = false;
  }

  stop(): void {
    if (this.tickTimeout !== null) {
      clearTimeout(this.tickTimeout);
      this.tickTimeout = null;
    }
  }

  private tick(): void {
    if (this.isPaused) {
      this.tickTimeout = window.setTimeout(() => this.tick(), TICK_INTERVAL_MS);
      return;
    }

    // Update positions for unfinished horses
    this.horses.forEach((horse) => {
      if (this.state.finished.some((f) => f.horseId === horse.id)) {
        return; // Already finished
      }

      const currentPos = this.state.positions[horse.id] || 0;
      if (currentPos >= 1.0) {
        return; // Already at finish
      }

      // Speed is based on condition (higher = faster) with clamped randomness
      const conditionFactor = 0.7 + (horse.condition / 100) * 0.6; // 0.7 .. 1.3
      const randomFactor = 0.9 + Math.random() * 0.2; // 0.9 .. 1.1
      const speed = this.baseTickProgress * conditionFactor * randomFactor;

      const newPos = Math.min(1.0, currentPos + speed);
      this.state.positions[horse.id] = newPos;

      // Check if finished
      if (newPos >= 1.0 && this.state.finished.length < 10) {
        const position = this.state.finished.length + 1;
        this.state.finished.push({
          position,
          horseId: horse.id,
          horseName: horse.name,
          horseColor: horse.color,
        });
      }
    });

    // Notify update
    this.onUpdate({ ...this.state });

    // Check if race is complete
    if (this.state.finished.length >= 10) {
      this.state.isComplete = true;
      this.stop();
      this.onFinish([...this.state.finished]);
      return;
    }

    // Schedule next tick
    this.tickTimeout = window.setTimeout(() => this.tick(), TICK_INTERVAL_MS);
  }

  getState(): RaceState {
    return { ...this.state };
  }

  reset(): void {
    this.stop();
    this.state = {
      positions: {},
      finished: [],
      isComplete: false,
    };
    this.horses.forEach((horse) => {
      this.state.positions[horse.id] = 0;
    });
  }
}
