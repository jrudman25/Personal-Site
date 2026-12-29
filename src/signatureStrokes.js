/**
 * signatureStrokes.js
 * Pure helpers and browser storage for visitor signatures.
 * @version 2026.12.28
 */
export const STORAGE_KEY = 'portfolio-signature';

export const INKS = {
    amber: '#FFB84D',
    white: '#FFFFFF',
    sky: '#8FB4FF',
    coral: '#FF8A7A',
};

export const MAX_POINTS = 4000;
export const MAX_STROKES = 100;
export const PAD_WIDTH = 600;
export const PAD_HEIGHT = 260;

const round = (value) => Math.round(value * 100) / 100;
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

export function strokeToPath(points) {
    if (!Array.isArray(points) || points.length === 0) {
        return '';
    }
    if (points.length === 1) {
        const [x, y] = points[0];
        return `M ${round(x)} ${round(y)} L ${round(x + 0.01)} ${round(y)}`;
    }
    if (points.length === 2) {
        return `M ${round(points[0][0])} ${round(points[0][1])} L ${round(points[1][0])} ${round(points[1][1])}`;
    }

    let path = `M ${round(points[0][0])} ${round(points[0][1])}`;
    for (let index = 1; index < points.length - 1; index += 1) {
        const [x, y] = points[index];
        const [nextX, nextY] = points[index + 1];
        path += ` Q ${round(x)} ${round(y)} ${round((x + nextX) / 2)} ${round((y + nextY) / 2)}`;
    }
    const last = points[points.length - 1];
    return `${path} L ${round(last[0])} ${round(last[1])}`;
}

export function getTimeline(strokes) {
    if (!Array.isArray(strokes) || strokes.length === 0) {
        return [];
    }

    const rawDurations = strokes.map((stroke) => Math.max(80, Number(stroke.duration) || Math.max(120, stroke.points.length * 28)));
    const rawTotal = rawDurations.reduce((sum, duration) => sum + duration, 0);
    const maximumGaps = 80 * (strokes.length - 1);
    const targetTotal = clamp(rawTotal + maximumGaps, 800, 2600);
    const gaps = Math.min(maximumGaps, targetTotal * 0.2);
    const gap = strokes.length > 1 ? gaps / (strokes.length - 1) : 0;
    const scale = (targetTotal - gaps) / rawTotal;
    let delay = 0;

    return strokes.map((stroke, index) => {
        const duration = rawDurations[index] * scale;
        const item = { delay, duration };
        delay += duration + gap;
        return item;
    });
}

export function getStrokeBounds(strokes) {
    const allPoints = strokes.flatMap((stroke) => stroke.points);
    if (allPoints.length === 0) {
        return { minX: 0, minY: 0, maxX: PAD_WIDTH, maxY: PAD_HEIGHT, width: PAD_WIDTH, height: PAD_HEIGHT };
    }
    const xs = allPoints.map((point) => point[0]);
    const ys = allPoints.map((point) => point[1]);
    const minX = Math.min(...xs);
    const maxX = Math.max(...xs);
    const minY = Math.min(...ys);
    const maxY = Math.max(...ys);
    return { minX, minY, maxX, maxY, width: maxX - minX, height: maxY - minY };
}

export function getSignatureViewBox(strokes) {
    const bounds = getStrokeBounds(strokes);
    const width = Math.max(48, bounds.width);
    const height = Math.max(36, bounds.height);
    const padX = Math.max(18, width * 0.12);
    const padY = Math.max(16, height * 0.18);
    const viewWidth = width + padX * 2;
    const viewHeight = height + padY * 2;
    const centerX = bounds.minX + bounds.width / 2;
    const centerY = bounds.minY + bounds.height / 2;
    return {
        x: centerX - viewWidth / 2,
        y: centerY - viewHeight / 2,
        width: viewWidth,
        height: viewHeight,
    };
}

export function getSignatureStrokeWidth(strokes) {
    const viewBox = getSignatureViewBox(strokes);
    return clamp(Math.max(viewBox.width, viewBox.height) / 32, 4.5, 16);
}

const validPoint = (point) => Array.isArray(point)
    && point.length === 2
    && point.every((value) => typeof value === 'number' && Number.isFinite(value))
    && point[0] >= 0
    && point[0] <= PAD_WIDTH
    && point[1] >= 0
    && point[1] <= PAD_HEIGHT;

export function validateSignature(value) {
    if (!value || typeof value !== 'object' || !Object.hasOwn(INKS, value.ink) || !Array.isArray(value.strokes) || value.strokes.length === 0 || value.strokes.length > MAX_STROKES) {
        return null;
    }

    let totalPoints = 0;
    const strokes = [];
    for (const stroke of value.strokes) {
        if (!stroke || typeof stroke !== 'object' || !Array.isArray(stroke.points) || stroke.points.length === 0) {
            return null;
        }
        totalPoints += stroke.points.length;
        if (totalPoints > MAX_POINTS || !stroke.points.every(validPoint)) {
            return null;
        }
        const duration = Number(stroke.duration);
        if (!Number.isFinite(duration) || duration < 0 || duration > 60000) {
            return null;
        }
        strokes.push({ points: stroke.points.map((point) => [point[0], point[1]]), duration });
    }

    return { ink: value.ink, strokes };
}

const storageAvailable = () => {
    try {
        return typeof window !== 'undefined' && Boolean(window.localStorage);
    } catch {
        return false;
    }
};

export function loadSignature() {
    if (!storageAvailable()) {
        return null;
    }
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            return null;
        }
        return validateSignature(JSON.parse(stored));
    } catch {
        return null;
    }
}

export function saveSignature(signature) {
    const valid = validateSignature(signature);
    if (!valid) {
        return false;
    }
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(valid));
    } catch {
        return false;
    }
    return true;
}

export function removeSignature() {
    try {
        window.localStorage.removeItem(STORAGE_KEY);
    } catch {
        return false;
    }
    return true;
}

const xmlNumber = (value) => String(round(value));

export function toSvgDocument(signature) {
    const valid = validateSignature(signature);
    if (!valid) {
        return '';
    }
    const viewBox = getSignatureViewBox(valid.strokes);
    const timeline = getTimeline(valid.strokes);
    const strokeWidth = getSignatureStrokeWidth(valid.strokes);
    const color = INKS[valid.ink];
    const paths = valid.strokes.map((stroke, index) => {
        const item = timeline[index];
        return `<path class="ink" d="${strokeToPath(stroke.points)}" pathLength="1" style="animation-delay:${Math.round(item.delay)}ms;animation-duration:${Math.round(item.duration)}ms"/>`;
    }).join('\n  ');

    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${xmlNumber(viewBox.x)} ${xmlNumber(viewBox.y)} ${xmlNumber(viewBox.width)} ${xmlNumber(viewBox.height)}">
  <style>
    .ink{fill:none;stroke:${color};stroke-width:${xmlNumber(strokeWidth)};stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:1;opacity:0;animation-name:draw;animation-timing-function:ease-in-out;animation-fill-mode:forwards}
    @keyframes draw{0%{opacity:0;stroke-dashoffset:1}1%{opacity:1}100%{opacity:1;stroke-dashoffset:0}}
    @media (prefers-reduced-motion:reduce){.ink{animation:none;opacity:1;stroke-dashoffset:0}}
  </style>
  ${paths}
</svg>`;
}
