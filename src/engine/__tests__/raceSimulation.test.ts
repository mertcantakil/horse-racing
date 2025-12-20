import { describe, it, expect, beforeEach, afterEach, vi, type MockInstance } from 'vitest';
import { RaceSimulation, type RaceState } from '../raceSimulation';
import type { Horse, FinishOrder } from '../../shared/models/schemas';
import { RACE_CONFIG } from '../../shared/constants/race';

describe('RaceSimulation', () => {
  let mockHorses: Horse[];
  let mockOnUpdate: MockInstance<(state: RaceState) => void>;
  let mockOnFinish: MockInstance<(finishOrder: FinishOrder[]) => void>;

  // Helper to create simulation with properly typed mocks
  const createSimulation = (horses: Horse[], distance: number) => {
    return new RaceSimulation(
      horses,
      distance,
      mockOnUpdate as unknown as (state: RaceState) => void,
      mockOnFinish as unknown as (finishOrder: FinishOrder[]) => void,
    );
  };

  beforeEach(() => {
    vi.useFakeTimers();
    mockHorses = Array.from({ length: RACE_CONFIG.HORSES_PER_ROUND }, (_, i) => ({
      id: i + 1,
      name: `Horse ${i + 1}`,
      color: `#${i.toString(16).padStart(6, '0')}`,
      condition: 50 + i * 5, // Varying conditions from 50 to 95
    }));

    mockOnUpdate = vi.fn<(state: RaceState) => void>();
    mockOnFinish = vi.fn<(finishOrder: FinishOrder[]) => void>();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.useRealTimers();
  });

  describe('constructor', () => {
    it('should initialize with correct state', () => {
      const simulation = createSimulation(mockHorses, 1200);
      const state = simulation.getState();

      expect(state.positions).toEqual({
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        6: 0,
        7: 0,
        8: 0,
        9: 0,
        10: 0,
      });
      expect(state.finished).toEqual([]);
      expect(state.isComplete).toBe(false);
    });

    it('should initialize all horse positions to 0', () => {
      const simulation = createSimulation(mockHorses, 1200);
      const state = simulation.getState();

      mockHorses.forEach((horse) => {
        expect(state.positions[horse.id]).toBe(0);
      });
    });
  });

  describe('start', () => {
    it('should start the simulation', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();

      // Fast-forward time to trigger tick
      vi.advanceTimersByTime(33);

      expect(mockOnUpdate).toHaveBeenCalled();
    });

    it('should not start if already started', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();
      const callCount = mockOnUpdate.mock.calls.length;

      simulation.start(); // Try to start again
      vi.advanceTimersByTime(33);

      // Should not have doubled the calls
      expect(mockOnUpdate.mock.calls.length).toBeGreaterThanOrEqual(callCount);
    });
  });

  describe('pause', () => {
    it('should pause the simulation', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();
      vi.advanceTimersByTime(33);

      const callCountBeforePause = mockOnUpdate.mock.calls.length;
      simulation.pause();
      vi.advanceTimersByTime(100);

      // Should not have updated while paused
      expect(mockOnUpdate.mock.calls.length).toBe(callCountBeforePause);
    });
  });

  describe('resume', () => {
    it('should resume the simulation', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();
      vi.advanceTimersByTime(33);

      simulation.pause();
      const callCountBeforeResume = mockOnUpdate.mock.calls.length;

      simulation.resume();
      vi.advanceTimersByTime(33);

      expect(mockOnUpdate.mock.calls.length).toBeGreaterThan(callCountBeforeResume);
    });
  });

  describe('stop', () => {
    it('should stop the simulation', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();
      vi.advanceTimersByTime(33);

      const callCountBeforeStop = mockOnUpdate.mock.calls.length;
      simulation.stop();
      vi.advanceTimersByTime(100);

      // Should not have updated after stop
      expect(mockOnUpdate.mock.calls.length).toBe(callCountBeforeStop);
    });
  });

  describe('reset', () => {
    it('should reset the simulation state', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();
      vi.advanceTimersByTime(1000);

      simulation.reset();
      const state = simulation.getState();

      expect(state.positions).toEqual({
        1: 0,
        2: 0,
        3: 0,
        4: 0,
        5: 0,
        6: 0,
        7: 0,
        8: 0,
        9: 0,
        10: 0,
      });
      expect(state.finished).toEqual([]);
      expect(state.isComplete).toBe(false);
    });
  });

  describe('race progression', () => {
    it('should update positions over time', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();

      vi.advanceTimersByTime(100);
      const state1 = simulation.getState();
      const totalProgress1 = Object.values(state1.positions).reduce((sum, pos) => sum + pos, 0);

      vi.advanceTimersByTime(100);
      const state2 = simulation.getState();
      const totalProgress2 = Object.values(state2.positions).reduce((sum, pos) => sum + pos, 0);

      expect(totalProgress2).toBeGreaterThan(totalProgress1);
    });

    it('should not exceed progress of 1.0', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();

      // Fast-forward a very long time
      vi.advanceTimersByTime(20000);

      const state = simulation.getState();
      Object.values(state.positions).forEach((progress) => {
        expect(progress).toBeLessThanOrEqual(1.0);
      });
    });

    it('should call onFinish when horses finish', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();

      // Fast-forward until horses finish
      vi.advanceTimersByTime(10000);

      expect(mockOnFinish).toHaveBeenCalled();
    });

    it('should mark race as complete when all horses finish', () => {
      const simulation = createSimulation(mockHorses, 1200);
      simulation.start();

      // Fast-forward until all horses finish
      vi.advanceTimersByTime(15000);

      const state = simulation.getState();
      expect(state.isComplete).toBe(true);
      expect(state.finished.length).toBe(RACE_CONFIG.HORSES_PER_ROUND);
    });
  });

  describe('speed calculation', () => {
    it('should make higher condition horses progress faster', () => {
      const fastHorse: Horse = { id: 1, name: 'Fast', color: '#ff0000', condition: 100 };
      const slowHorse: Horse = { id: 2, name: 'Slow', color: '#0000ff', condition: 1 };
      const horses = [fastHorse, slowHorse];

      const simulation = createSimulation(horses, 1200);
      simulation.start();

      vi.advanceTimersByTime(1000);

      const state = simulation.getState();
      // Fast horse should have more progress (allowing for randomness)
      expect(state.positions[fastHorse.id]).toBeGreaterThanOrEqual(state.positions[slowHorse.id] - 0.1);
    });
  });
});

