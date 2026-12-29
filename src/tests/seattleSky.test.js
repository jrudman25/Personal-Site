/**
 * seattleSky.test.js
 * Tests Seattle solar positions, sky phases, and time formatting.
 * @version 2026.12.28
 */
import { formatSeattleTime, getSkyPhase, getSolarPosition } from '../seattleSky';

describe('seattleSky', () => {
    test.each([
        ['2026-06-21T20:00:00Z', 'day'],
        ['2026-12-21T20:00:00Z', 'day'],
        ['2026-12-22T00:30:00Z', 'dusk'],
        ['2026-06-22T04:30:00Z', 'dusk'],
        ['2026-12-21T15:45:00Z', 'dawn'],
        ['2026-06-21T08:00:00Z', 'night'],
    ])('uses %s as %s', (instant, phase) => {
        expect(getSkyPhase(new Date(instant))).toBe(phase);
    });

    test('places the June dusk sun just below the horizon', () => {
        const { elevation, isMorning } = getSolarPosition(new Date('2026-06-22T04:30:00Z'));

        expect(elevation).toBeGreaterThan(-6);
        expect(elevation).toBeLessThan(0);
        expect(isMorning).toBe(false);
    });

    test('formats Seattle time across DST', () => {
        expect(formatSeattleTime(new Date('2026-01-15T20:30:00Z'))).toBe('12:30 PM');
        expect(formatSeattleTime(new Date('2026-07-15T20:30:00Z'))).toBe('1:30 PM');
    });
});
