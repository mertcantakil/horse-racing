import { describe, it, expect } from 'vitest';
import { targetDurationSeconds, RACE_DISTANCES, RACE_CONFIG } from '../race';

describe('race constants', () => {
  describe('targetDurationSeconds', () => {
    it('should return 6 seconds for 1200m', () => {
      expect(targetDurationSeconds(1200)).toBe(6);
    });

    it('should return 7 seconds for 1400m', () => {
      expect(targetDurationSeconds(1400)).toBe(7);
    });

    it('should return 8 seconds for 1600m', () => {
      expect(targetDurationSeconds(1600)).toBe(8);
    });

    it('should return 9 seconds for 1800m', () => {
      expect(targetDurationSeconds(1800)).toBe(9);
    });

    it('should return 10 seconds for 2000m', () => {
      expect(targetDurationSeconds(2000)).toBe(10);
    });

    it('should return 11 seconds for 2200m', () => {
      expect(targetDurationSeconds(2200)).toBe(11);
    });

    it('should return 6 seconds for distances less than 1200m', () => {
      expect(targetDurationSeconds(1000)).toBe(6);
      expect(targetDurationSeconds(0)).toBe(6);
    });

    it('should calculate correctly for custom distances', () => {
      expect(targetDurationSeconds(1300)).toBe(6.5);
      expect(targetDurationSeconds(1500)).toBe(7.5);
    });
  });

  describe('RACE_DISTANCES', () => {
    it('should have 6 distances', () => {
      expect(RACE_DISTANCES).toHaveLength(6);
    });

    it('should have correct distance values', () => {
      expect(RACE_DISTANCES).toEqual([1200, 1400, 1600, 1800, 2000, 2200]);
    });

    it('should have increasing distances', () => {
      for (let i = 1; i < RACE_DISTANCES.length; i++) {
        expect(RACE_DISTANCES[i]).toBeGreaterThan(RACE_DISTANCES[i - 1]);
      }
    });
  });

  describe('RACE_CONFIG', () => {
    it('should have correct total horses', () => {
      expect(RACE_CONFIG.TOTAL_HORSES).toBe(20);
    });

    it('should have correct horses per round', () => {
      expect(RACE_CONFIG.HORSES_PER_ROUND).toBe(10);
    });

    it('should have correct total rounds', () => {
      expect(RACE_CONFIG.TOTAL_ROUNDS).toBe(6);
    });

    it('should have correct condition range', () => {
      expect(RACE_CONFIG.MIN_CONDITION).toBe(1);
      expect(RACE_CONFIG.MAX_CONDITION).toBe(100);
      expect(RACE_CONFIG.MAX_CONDITION).toBeGreaterThan(RACE_CONFIG.MIN_CONDITION);
    });
  });
});

