/**
 * skylineData.js
 * Building outlines and deterministic window patterns for the Seattle skyline.
 * @version 2026.12.28
 */
export const WATERLINE = 300;

const seededRandom = (seed) => {
    let value = seed >>> 0;
    return () => {
        value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
        return value / 4294967296;
    };
};

const boxPath = (x, top, width) => `M${x} ${WATERLINE}V${top}h${width}V${WATERLINE}z`;

const makeWindows = (areas, seed) => {
    const random = seededRandom(seed);
    const groups = [[], [], []];

    areas.forEach(([x, top, width, bottom = WATERLINE - 8]) => {
        const columns = Math.floor((width + 3) / 6.5);
        const rows = Math.floor((bottom - top + 4) / 8);
        const left = x + (width - (columns * 6.5 - 3)) / 2;
        for (let row = 0; row < rows; row += 1) {
            for (let column = 0; column < columns; column += 1) {
                if (random() < 0.34) {
                    continue;
                }
                const windowX = Math.round((left + column * 6.5) * 10) / 10;
                groups[Math.floor(random() * 3)].push(`M${windowX} ${top + row * 8}h3.5v4h-3.5z`);
            }
        }
    });

    return groups.map((group) => group.join(''));
};

const landmark = (id, shape, areas) => ({ id, shape, areas, layer: 'landmark' });
const boxes = (layer, items) => items.map(([x, width, top]) => ({
    id: `${layer}-${x}`,
    shape: boxPath(x, top, width),
    areas: [[x + 4, top + 7, width - 8]],
    layer,
}));

const outlines = [
    ...boxes('back', [
        [1052, 30, 222], [1084, 26, 238], [1112, 32, 210], [1146, 28, 228], [1176, 30, 194],
        [1208, 26, 176], [1298, 24, 156], [1536, 14, 186], [1582, 12, 196], [1634, 20, 210], [1706, 26, 240],
    ]),
    landmark(
        'third-1201',
        'M1236 300V152h5v-15h6v-13h6a13 13 0 0 1 26 0h6v13h6v15h5v148z',
        [[1240, 160, 52], [1249, 141, 34, 156]],
    ),
    landmark(
        'columbia-center',
        'M1322 300V118h14V84h10V68h38v24h12v32h10v176z',
        [[1339, 90, 42, 124], [1325, 128, 76]],
    ),
    landmark(
        'rainier-square',
        'M1430 92h34v208h-54c8-60 18-110 20-208z',
        [[1434, 100, 27, 212], [1424, 216, 37]],
    ),
    landmark(
        'two-union',
        'M1484 300V150q0-18 18-18h14q18 0 18 18v150z',
        [[1490, 152, 38]],
    ),
    landmark('fifth-avenue', 'M1546 300V142l12-16h18l6 10v164z', [[1550, 148, 28]]),
    landmark('municipal-tower', 'M1592 300V160l8-8v-10h24v10l8 8v140z', [[1596, 166, 32]]),
    landmark(
        'smith-tower',
        'M1654 300V224h14v-54h-2v-4h3l10-30h2l10 30h3v4h-2v54h14v76z',
        [[1671, 176, 18, 220], [1658, 232, 44]],
    ),
    ...boxes('front', [
        [560, 28, 264], [594, 34, 252], [634, 26, 268], [700, 36, 250], [742, 30, 262],
        [790, 34, 244], [830, 42, 256], [878, 32, 240], [914, 34, 254], [950, 24, 268],
        [1048, 34, 264], [1084, 40, 270], [1222, 42, 236], [1268, 36, 250], [1308, 40, 244],
        [1352, 42, 256], [1398, 34, 238], [1436, 44, 254], [1484, 38, 242], [1526, 42, 260],
        [1572, 36, 248], [1612, 38, 262], [1708, 32, 268],
    ]),
];

export const buildings = outlines.map(({ areas, ...building }, index) => ({
    ...building,
    windows: makeWindows(areas, 4720 + index * 97),
}));

const litGroupsByPhase = { day: 0, dawn: 1, dusk: 2, night: 3 };

export const getDefaultLitGroups = (index, phase) => {
    const groups = litGroupsByPhase[phase];
    if (phase === 'day') {
        return index % 4 === 0 ? 1 : 0;
    }
    return index % 5 === 0 ? groups - 1 : groups;
};
