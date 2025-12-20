import type { Horse, FinishOrder } from '../shared/models/schemas';
import { TICK_INTERVAL_MS, targetDurationSeconds, RACE_CONFIG } from '../shared/constants/race';

export interface RaceState {
  positions: Record<number, number>; // horseId -> progress (0-1)
  finished: FinishOrder[];
  isComplete: boolean;
}

export class RaceSimulation {
  private state: RaceState;
  private horses: Horse[];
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

    // Shuffle horses array each tick to prevent order bias
    // This ensures no horse has an advantage from being processed first
    const shuffledHorses = [...this.horses].sort(() => Math.random() - 0.5);

    // Track newly finished horses this tick
    const newlyFinished: Array<{ horseId: number; horseName: string; horseColor: string; progress: number }> = [];

    // Update positions for unfinished horses
    shuffledHorses.forEach((horse) => {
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
      if (newPos >= 1.0 && this.state.finished.length < RACE_CONFIG.HORSES_PER_ROUND) {
        const alreadyFinished = this.state.finished.some((f) => f.horseId === horse.id);
        if (!alreadyFinished) {
          newlyFinished.push({
            horseId: horse.id,
            horseName: horse.name,
            horseColor: horse.color,
            progress: newPos,
          });
        }
      }
    });

    // Sort newly finished horses by progress (highest first) to determine finish order
    // This ensures correct ordering when multiple horses finish in the same tick
    newlyFinished.sort((a, b) => b.progress - a.progress);

    // Add newly finished horses to finished array with correct positions
    // Call onFinish callback for each newly finished horse (incremental update)
    newlyFinished.forEach((finish) => {
      if (this.state.finished.length < RACE_CONFIG.HORSES_PER_ROUND) {
        const position = this.state.finished.length + 1;
        const finishOrder: FinishOrder = {
          position,
          horseId: finish.horseId,
          horseName: finish.horseName,
          horseColor: finish.horseColor,
        };
        this.state.finished.push(finishOrder);
        
        // Notify that a horse finished (incremental update with position flag)
        this.onFinish([...this.state.finished]);
      }
    });

    // Notify update
    this.onUpdate({ ...this.state });

    // Check if race is complete
    if (this.state.finished.length >= RACE_CONFIG.HORSES_PER_ROUND) {
      this.state.isComplete = true;
      this.stop();
      // Final callback with all finished horses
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
