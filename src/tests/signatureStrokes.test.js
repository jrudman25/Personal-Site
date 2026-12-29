/**
 * signatureStrokes.test.js
 * Tests visitor signature geometry, timing, storage, and SVG export.
 * @version 2026.12.28
 */
import '@testing-library/jest-dom/extend-expect';
import {
    INKS,
    STORAGE_KEY,
    getSignatureViewBox,
    getTimeline,
    loadSignature,
    removeSignature,
    saveSignature,
    strokeToPath,
    toSvgDocument,
    validateSignature,
} from '../signatureStrokes';

const signature = {
    ink: 'amber',
    strokes: [
        { points: [[10, 10], [30, 20], [50, 12]], duration: 500 },
        { points: [[80, 30], [100, 12], [120, 28]], duration: 700 },
    ],
};

describe('signatureStrokes', () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    test('turns points into a smooth quadratic path', () => {
        expect(strokeToPath([[0, 0], [10, 10], [20, 0], [30, 10]])).toBe('M 0 0 Q 10 10 15 5 Q 20 0 25 5 L 30 10');
    });

    test('turns two points into a line and a tap into a visible dot', () => {
        expect(strokeToPath([[2, 3], [8, 9]])).toBe('M 2 3 L 8 9');
        expect(strokeToPath([[2, 3]])).toBe('M 2 3 L 2.01 3');
    });

    test('keeps the replay timeline ordered and within bounds', () => {
        const timeline = getTimeline(signature.strokes);
        const total = timeline[1].delay + timeline[1].duration;

        expect(timeline[0].delay).toBe(0);
        expect(timeline[1].delay).toBeGreaterThan(timeline[0].duration);
        expect(total).toBeGreaterThanOrEqual(800);
        expect(total).toBeLessThanOrEqual(2600);
    });

    test('scales long input down to the maximum timeline duration', () => {
        const timeline = getTimeline([
            { points: [[1, 1], [2, 2]], duration: 5000 },
            { points: [[3, 3], [4, 4]], duration: 5000 },
        ]);
        const total = timeline[1].delay + timeline[1].duration;

        expect(total).toBeLessThanOrEqual(2600);
    });

    test('shrinks gaps so a hundred strokes keep positive durations within bounds', () => {
        const strokes = Array.from({ length: 100 }, (_, index) => ({
            points: [[index % 600, (index * 3) % 260], [(index + 1) % 600, (index * 3 + 8) % 260]],
            duration: 300,
        }));
        const timeline = getTimeline(strokes);
        const total = timeline[99].delay + timeline[99].duration;

        expect(total).toBeGreaterThanOrEqual(800);
        expect(total).toBeLessThanOrEqual(2600.000001);
        expect(timeline.every((item) => item.duration > 0)).toBe(true);
        expect(timeline[1].delay).toBeGreaterThan(timeline[0].duration);
    });

    test('centres the export viewBox on a one-dot signature', () => {
        const viewBox = getSignatureViewBox([{ points: [[200, 120]], duration: 20 }]);

        expect(viewBox.x + viewBox.width / 2).toBeCloseTo(200);
        expect(viewBox.y + viewBox.height / 2).toBeCloseTo(120);
    });

    test('centres the export viewBox on a flat line', () => {
        const viewBox = getSignatureViewBox([{ points: [[100, 80], [220, 80]], duration: 20 }]);

        expect(viewBox.x + viewBox.width / 2).toBeCloseTo(160);
        expect(viewBox.y + viewBox.height / 2).toBeCloseTo(80);
    });

    test('centres edge-hugging signatures without clamping the viewBox origin', () => {
        const viewBox = getSignatureViewBox([{ points: [[0, 0], [30, 12]], duration: 20 }]);

        expect(viewBox.x + viewBox.width / 2).toBeCloseTo(15);
        expect(viewBox.y + viewBox.height / 2).toBeCloseTo(6);
        expect(viewBox.x).toBeLessThan(0);
        expect(viewBox.y).toBeLessThan(0);
    });

    test('round trips a valid signature through storage', () => {
        expect(saveSignature(signature)).toBe(true);
        expect(loadSignature()).toEqual(signature);

        removeSignature();
        expect(loadSignature()).toBeNull();
    });

    test.each([
        ['unknown ink', { ...signature, ink: 'green' }],
        ['empty strokes', { ...signature, strokes: [] }],
        ['out of range point', { ...signature, strokes: [{ points: [[-1, 20], [30, 40]], duration: 100 }] }],
        ['non finite point', { ...signature, strokes: [{ points: [[Number.NaN, 20], [30, 40]], duration: 100 }] }],
        ['hostile extra shape', { ...signature, strokes: [{ points: [[1, 2, { evil: true }]], duration: 100 }] }],
    ])('rejects corrupt or hostile payload with %s', (_name, payload) => {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));

        expect(loadSignature()).toBeNull();
    });

    test('rejects non-json storage content', () => {
        window.localStorage.setItem(STORAGE_KEY, '<svg onload=alert(1)>');

        expect(loadSignature()).toBeNull();
    });

    test('tolerates throwing storage', () => {
        const original = Object.getOwnPropertyDescriptor(Storage.prototype, 'getItem');
        Storage.prototype.getItem = jest.fn(() => { throw new Error('denied'); });

        expect(loadSignature()).toBeNull();

        if (original) {
            Object.defineProperty(Storage.prototype, 'getItem', original);
        }
    });

    test('does not validate signatures over the point cap', () => {
        const tooLarge = {
            ink: 'white',
            strokes: [{ points: Array.from({ length: 4001 }, (_, index) => [index % 600, index % 260]), duration: 100 }],
        };

        expect(validateSignature(tooLarge)).toBeNull();
    });

    test('exports a parseable self-animating SVG with the selected ink', () => {
        const svg = toSvgDocument(signature);
        const parsed = new DOMParser().parseFromString(svg, 'image/svg+xml');

        expect(parsed.querySelector('parsererror')).toBeNull();
        expect(parsed.querySelectorAll('path')).toHaveLength(2);
        expect(parsed.querySelector('style').textContent).toContain(INKS.amber);
        expect(parsed.querySelector('style').textContent).toContain('prefers-reduced-motion');
        expect(parsed.documentElement.hasAttribute('fill')).toBe(false);
    });

    test('returns an empty export for invalid input', () => {
        expect(toSvgDocument({ ink: 'amber', strokes: [] })).toBe('');
    });
});
