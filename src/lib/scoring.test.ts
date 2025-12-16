import { describe, it, expect } from 'vitest';
import { calculateDiveScore } from './scoring';

describe('calculateDiveScore', () => {
    it('calculates correctly for 3 judges', () => {
        // 6, 6, 6.5. DD 2.0. Sum = 18.5. Total = 37.0
        const scores = [6, 6, 6.5];
        const dd = 2.0;
        expect(calculateDiveScore(scores, dd)).toBe(37.0);
    });

    it('calculates correctly for 5 judges (drop min/max)', () => {
        // 5, 6, 6.5, 7, 8. Sorted: 5, 6, 6.5, 7, 8.
        // Drop 5 and 8. Sum: 6+6.5+7 = 19.5.
        // DD 2.0. Total = 39.0
        const scores = [5, 6, 6.5, 7, 8];
        const dd = 2.0;
        expect(calculateDiveScore(scores, dd)).toBe(39.0);
    });

    it('calculates correctly for 7 judges (drop 2 min/2 max)', () => {
        // 4, 5, 5.5, 6, 6, 6.5, 7.
        // Drop 4, 5, 6.5, 7.
        // Remaining: 5.5, 6, 6. Sum = 17.5.
        // DD 2.0. Total = 35.0
        const scores = [4, 5, 5.5, 6, 6, 6.5, 7];
        const dd = 2.0;
        expect(calculateDiveScore(scores, dd)).toBe(35.0);
    });

    it('handles empty scores', () => {
        expect(calculateDiveScore([], 2.0)).toBe(0);
    });

    it('handles zero DD', () => {
        expect(calculateDiveScore([5, 5, 5], 0)).toBe(0);
    });
});
