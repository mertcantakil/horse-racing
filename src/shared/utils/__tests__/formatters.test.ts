import { describe, it, expect } from 'vitest';
import { formatRoundNumber, formatDistance } from '../formatters';

describe('formatters', () => {
  describe('formatRoundNumber', () => {
    it('should return "st" for round 1', () => {
      expect(formatRoundNumber(1)).toBe('st');
    });

    it('should return "nd" for round 2', () => {
      expect(formatRoundNumber(2)).toBe('nd');
    });

    it('should return "rd" for round 3', () => {
      expect(formatRoundNumber(3)).toBe('rd');
    });

    it('should return "th" for round 4', () => {
      expect(formatRoundNumber(4)).toBe('th');
    });

    it('should return "th" for round 5', () => {
      expect(formatRoundNumber(5)).toBe('th');
    });

    it('should return "th" for round 6', () => {
      expect(formatRoundNumber(6)).toBe('th');
    });

    it('should return "th" for rounds >= 4', () => {
      expect(formatRoundNumber(10)).toBe('th');
      expect(formatRoundNumber(11)).toBe('th');
      expect(formatRoundNumber(20)).toBe('th');
      expect(formatRoundNumber(21)).toBe('th');
      expect(formatRoundNumber(22)).toBe('th');
      expect(formatRoundNumber(23)).toBe('th');
      expect(formatRoundNumber(24)).toBe('th');
    });
  });

  describe('formatDistance', () => {
    it('should format distance with unit', () => {
      expect(formatDistance(1200, 'm')).toBe('1200m');
      expect(formatDistance(1400, 'm')).toBe('1400m');
      expect(formatDistance(0, 'm')).toBe('0m');
    });

    it('should handle different units', () => {
      expect(formatDistance(5, 'km')).toBe('5km');
      expect(formatDistance(10.5, 'miles')).toBe('10.5miles');
    });
  });
});

