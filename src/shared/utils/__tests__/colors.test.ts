import { describe, it, expect } from 'vitest';
import { getConditionColor, getProgramRoundColor, getResultsColor } from '../colors';

describe('colors', () => {
  describe('getConditionColor', () => {
    it('should return emerald-400 for condition >= 75', () => {
      expect(getConditionColor(75)).toBe('text-emerald-400');
      expect(getConditionColor(80)).toBe('text-emerald-400');
      expect(getConditionColor(100)).toBe('text-emerald-400');
    });

    it('should return yellow-400 for condition >= 50 and < 75', () => {
      expect(getConditionColor(50)).toBe('text-yellow-400');
      expect(getConditionColor(60)).toBe('text-yellow-400');
      expect(getConditionColor(74)).toBe('text-yellow-400');
    });

    it('should return orange-400 for condition >= 25 and < 50', () => {
      expect(getConditionColor(25)).toBe('text-orange-400');
      expect(getConditionColor(30)).toBe('text-orange-400');
      expect(getConditionColor(49)).toBe('text-orange-400');
    });

    it('should return red-400 for condition < 25', () => {
      expect(getConditionColor(0)).toBe('text-red-400');
      expect(getConditionColor(10)).toBe('text-red-400');
      expect(getConditionColor(24)).toBe('text-red-400');
    });
  });

  describe('getProgramRoundColor', () => {
    it('should return correct color palette for each round', () => {
      const round1 = getProgramRoundColor(1);
      expect(round1.bg).toBe('bg-blue-500');
      expect(round1.text).toBe('text-blue-200');

      const round2 = getProgramRoundColor(2);
      expect(round2.bg).toBe('bg-indigo-500');
      expect(round2.text).toBe('text-indigo-200');

      const round3 = getProgramRoundColor(3);
      expect(round3.bg).toBe('bg-purple-500');
      expect(round3.text).toBe('text-purple-200');
    });

    it('should cycle through colors for rounds > 6', () => {
      const round7 = getProgramRoundColor(7);
      expect(round7.bg).toBe('bg-blue-500'); // Cycles back to first color

      const round8 = getProgramRoundColor(8);
      expect(round8.bg).toBe('bg-indigo-500');
    });

    it('should return all required color properties', () => {
      const color = getProgramRoundColor(1);
      expect(color).toHaveProperty('bg');
      expect(color).toHaveProperty('text');
      expect(color).toHaveProperty('textAccent');
      expect(color).toHaveProperty('textAccent80');
      expect(color).toHaveProperty('textAccent60');
    });
  });

  describe('getResultsColor', () => {
    it('should return results color palette', () => {
      const colors = getResultsColor();
      expect(colors.bg).toBe('bg-emerald-500');
      expect(colors.bgLight).toBe('bg-emerald-500/10');
      expect(colors.border).toBe('border-emerald-500/20');
      expect(colors.text).toBe('text-emerald-200');
      expect(colors.textAccent).toBe('text-emerald-400');
    });

    it('should return all required color properties', () => {
      const colors = getResultsColor();
      expect(colors).toHaveProperty('bg');
      expect(colors).toHaveProperty('bgLight');
      expect(colors).toHaveProperty('border');
      expect(colors).toHaveProperty('text');
      expect(colors).toHaveProperty('textAccent');
      expect(colors).toHaveProperty('textAccent80');
      expect(colors).toHaveProperty('textAccent60');
      expect(colors).toHaveProperty('bgRow');
    });
  });
});

