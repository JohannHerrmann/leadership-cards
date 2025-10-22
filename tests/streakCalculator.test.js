import { describe, it, expect } from 'vitest';
import { computeStreak } from '../src/utils/streakCalculator';
describe('computeStreak', function () {
    it('starts at 1 if first activity', function () {
        var r = computeStreak({
            lastActivityDate: null,
            wasActiveToday: true,
            previousStreak: 0,
            todayDate: '2025-10-12',
        });
        expect(r.currentStreak).toBe(1);
        expect(r.activityDateToPersist).toBe('2025-10-12');
    });
    it('increments if yesterday was active', function () {
        var r = computeStreak({
            lastActivityDate: '2025-10-11',
            wasActiveToday: true,
            previousStreak: 3,
            todayDate: '2025-10-12',
        });
        expect(r.currentStreak).toBe(4);
    });
    it('resets if gap > 1 day', function () {
        var r = computeStreak({
            lastActivityDate: '2025-10-10',
            wasActiveToday: true,
            previousStreak: 5,
            todayDate: '2025-10-12',
        });
        expect(r.currentStreak).toBe(1);
    });
    it('is idempotent when already counted today', function () {
        var r = computeStreak({
            lastActivityDate: '2025-10-12',
            wasActiveToday: true,
            previousStreak: 7,
            todayDate: '2025-10-12',
        });
        expect(r.currentStreak).toBe(7);
    });
});
