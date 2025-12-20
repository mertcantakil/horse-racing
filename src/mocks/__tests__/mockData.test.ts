import { describe, it, expect, beforeEach } from 'vitest';
import { generateHorses, generateProgram } from '../mockData';
import { RACE_CONFIG } from '../../shared/constants/race';
import type { Horse, Round } from '../../shared/models/schemas';

describe('mockData', () => {
  describe('generateHorses', () => {
    it('should generate exactly 20 horses', () => {
      const horses = generateHorses();
      expect(horses).toHaveLength(RACE_CONFIG.TOTAL_HORSES);
    });

    it('should generate horses with unique IDs', () => {
      const horses = generateHorses();
      const ids = horses.map((h) => h.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(RACE_CONFIG.TOTAL_HORSES);
    });

    it('should generate horses with unique names', () => {
      const horses = generateHorses();
      const names = horses.map((h) => h.name);
      const uniqueNames = new Set(names);
      expect(uniqueNames.size).toBe(RACE_CONFIG.TOTAL_HORSES);
    });

    it('should generate horses with unique colors', () => {
      const horses = generateHorses();
      const colors = horses.map((h) => h.color);
      const uniqueColors = new Set(colors);
      expect(uniqueColors.size).toBe(RACE_CONFIG.TOTAL_HORSES);
    });

    it('should generate horses with valid condition values', () => {
      const horses = generateHorses();
      horses.forEach((horse) => {
        expect(horse.condition).toBeGreaterThanOrEqual(RACE_CONFIG.MIN_CONDITION);
        expect(horse.condition).toBeLessThanOrEqual(RACE_CONFIG.MAX_CONDITION);
      });
    });

    it('should generate horses with required properties', () => {
      const horses = generateHorses();
      horses.forEach((horse) => {
        expect(horse).toHaveProperty('id');
        expect(horse).toHaveProperty('name');
        expect(horse).toHaveProperty('color');
        expect(horse).toHaveProperty('condition');
        expect(typeof horse.id).toBe('number');
        expect(typeof horse.name).toBe('string');
        expect(typeof horse.color).toBe('string');
        expect(typeof horse.condition).toBe('number');
      });
    });
  });

  describe('generateProgram', () => {
    let allHorses: Horse[];

    beforeEach(() => {
      allHorses = generateHorses();
    });

    it('should generate exactly 6 rounds', () => {
      const horseIds = allHorses.map((h) => h.id);
      const rounds = generateProgram(horseIds, allHorses);
      expect(rounds).toHaveLength(RACE_CONFIG.TOTAL_ROUNDS);
    });

    it('should generate rounds with correct round numbers', () => {
      const horseIds = allHorses.map((h) => h.id);
      const rounds = generateProgram(horseIds, allHorses);
      rounds.forEach((round, index) => {
        expect(round.round).toBe(index + 1);
      });
    });

    it('should generate rounds with correct distances', () => {
      const horseIds = allHorses.map((h) => h.id);
      const rounds = generateProgram(horseIds, allHorses);
      const expectedDistances = [1200, 1400, 1600, 1800, 2000, 2200];
      rounds.forEach((round, index) => {
        expect(round.distance).toBe(expectedDistances[index]);
      });
    });

    it('should generate rounds with 10 horses each', () => {
      const horseIds = allHorses.map((h) => h.id);
      const rounds = generateProgram(horseIds, allHorses);
      rounds.forEach((round) => {
        expect(round.horses.length).toBe(RACE_CONFIG.HORSES_PER_ROUND);
      });
    });

    it('should only include horses from provided horseIds', () => {
      const selectedHorseIds = allHorses.slice(0, 15).map((h) => h.id);
      const rounds = generateProgram(selectedHorseIds, allHorses);
      rounds.forEach((round) => {
        round.horses.forEach((horse) => {
          expect(selectedHorseIds).toContain(horse.id);
        });
      });
    });

    it('should generate rounds with unique horses per round', () => {
      const horseIds = allHorses.map((h) => h.id);
      const rounds = generateProgram(horseIds, allHorses);
      rounds.forEach((round) => {
        const horseIdsInRound = round.horses.map((h) => h.id);
        const uniqueIds = new Set(horseIdsInRound);
        expect(uniqueIds.size).toBe(round.horses.length);
      });
    });

    it('should generate rounds with required properties', () => {
      const horseIds = allHorses.map((h) => h.id);
      const rounds = generateProgram(horseIds, allHorses);
      rounds.forEach((round) => {
        expect(round).toHaveProperty('round');
        expect(round).toHaveProperty('distance');
        expect(round).toHaveProperty('horses');
        expect(typeof round.round).toBe('number');
        expect(typeof round.distance).toBe('number');
        expect(Array.isArray(round.horses)).toBe(true);
      });
    });

    it('should handle case where available horses < HORSES_PER_ROUND', () => {
      const limitedHorses = allHorses.slice(0, 5);
      const horseIds = limitedHorses.map((h) => h.id);
      const rounds = generateProgram(horseIds, limitedHorses);
      rounds.forEach((round) => {
        expect(round.horses.length).toBeLessThanOrEqual(limitedHorses.length);
        expect(round.horses.length).toBeGreaterThan(0);
      });
    });
  });
});

