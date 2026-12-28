/**
 * ProjectDoodle.jsx
 * Chalk-style drawings that replace project screenshots in "Explain it like I'm 10" mode.
 */
import React from 'react';
import Box from '@mui/material/Box';
import { keyframes } from '@mui/material/styles';

const CHALK = '#F3F0FF';
const AMBER = '#FFB84D';
const BLUE = '#A9B8FF';

const draw = keyframes`
    from { stroke-dashoffset: 1; opacity: 0; }
    10% { opacity: 1; }
    to { stroke-dashoffset: 0; opacity: 1; }
`;

const circle = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 1 ${r * 2} 0a${r} ${r} 0 1 1 ${-r * 2} 0`;

const person = (x, y, arms) => [
    [circle(x, y, 13)],
    [`M${x} ${y + 13}q-2 20 0 38`],
    [arms],
    [`M${x - 13} ${y + 78}q9 -12 13 -27q5 15 14 27`],
    [`M${x - 5} ${y + 3}q5 6 10 0`],
];

const robot = (x, y) => [
    [`M${x - 20} ${y}q-1 -16 1 -29q19 -2 38 0q2 15 0 30q-19 1 -39 -1`],
    [`M${x} ${y - 30}v-12`],
    [circle(x, y - 46, 4), AMBER],
    [circle(x - 8, y - 17, 3), AMBER],
    [circle(x + 8, y - 17, 3), AMBER],
    [`M${x - 8} ${y - 7}q8 5 16 0`],
    [`M${x - 16} ${y + 5}q-1 20 1 40q15 2 31 0q1 -20 0 -40`],
    [`M${x - 8} ${y + 46}v16h-7M${x + 8} ${y + 46}v16h7`],
];

const doodles = {
    LivePulse: [
        ...person(75, 98, 'M52 100q10 20 23 23q14 -6 22 -24'),
        ...person(200, 98, 'M176 96q10 24 24 27q13 -4 24 -28'),
        ...person(325, 98, 'M303 100q10 20 22 23q14 -6 23 -24'),
        ['M35 66q-14 -22 6 -34q36 -14 66 2q15 18 -4 32q-12 5 -24 4l-5 11l-9 -11q-18 1 -30 -4', AMBER],
        ['M160 62q-13 -22 8 -34q34 -12 64 2q14 18 -5 32q-11 5 -22 4l-6 12l-9 -12q-18 1 -30 -4', BLUE],
        ['M286 66q-14 -22 6 -34q36 -14 66 2q15 18 -4 32q-12 5 -24 4l-5 11l-9 -11q-18 1 -30 -4', AMBER],
        ['M54 50q5 7 9 0M78 50q5 7 9 0'],
        ['M192 56v-20l17 -4v20M192 56a5 4 0 1 1 -1 -3M209 52a5 4 0 1 1 -1 -3'],
        ['M322 58c-26 -15 -11 -27 0 -16c11 -11 26 1 0 16'],
        ['M20 180q90 -5 180 0t180 -1', BLUE],
    ],
    Proofstack: [
        ...person(85, 82, 'M85 107q18 2 34 -18M85 107q-16 6 -20 24'),
        ['M118 44q40 -4 78 1q2 30 -1 61q-38 3 -76 0q-3 -30 -1 -62', AMBER],
        ['M134 93v-22l22 -17l22 18v21h-44M150 93v-14h12v14'],
        ...robot(300, 104),
        [circle(240, 92, 16), BLUE],
        ['M252 103l16 14l16 5', BLUE],
        ['M317 118q17 -4 22 -20'],
        ['M328 66l4 -13l5 13l13 1l-10 9l3 13l-11 -7l-11 7l3 -13l-10 -9z', AMBER],
        ['M30 172q90 -5 170 0t170 -2', BLUE],
    ],
    SyncEngine: [
        ['M46 48q72 -5 146 0q4 52 0 104q-74 5 -146 0q-4 -52 0 -104'],
        ['M94 46l-18 -26M136 46l20 -28'],
        ['M88 154l-10 18M150 154l10 18'],
        [circle(119, 100, 36), AMBER],
        [circle(106, 91, 2.5), AMBER],
        [circle(132, 91, 2.5), AMBER],
        ['M103 109q16 20 32 0q-16 -7 -32 0', AMBER],
        ['M214 80q12 20 0 40M230 70q20 30 0 60', BLUE],
        ['M282 122v-52l48 -10v52'],
        ['M282 122a13 10 0 1 1 -3 -7M330 112a13 10 0 1 1 -3 -7'],
        ['M282 84l48 -10'],
        ['M270 160h72l-11 -9M342 160l-11 9M342 160h-86l11 -9M256 160l11 9', BLUE],
        ['M355 52l12 -9M360 68l15 -2M349 40l5 -14', AMBER],
    ],
    Guidepost: [
        ['M112 176v-142M122 176v-142'],
        ['M92 46h72l17 14l-17 14h-72z', AMBER],
        ['M144 86h-74l-17 14l17 14h74z', BLUE],
        ['M104 60h42M80 100h46'],
        [circle(338, 38, 15), AMBER],
        ['M338 14v-8M338 62v8M314 38h-8M362 38h8M321 21l-5 -5M355 21l5 -5M321 55l-5 5M355 55l5 5', AMBER],
        ...robot(262, 116),
        ['M278 130q14 2 22 -8M246 130q-14 6 -18 18'],
        ['M298 88q22 -3 44 1q2 27 -1 54q-21 2 -42 0q-3 -27 -1 -55'],
        ['M306 101h24M306 111h18'],
        ['M310 128l6 7l14 -16', AMBER],
        ['M30 178q90 -5 170 0t170 -2', BLUE],
    ],
};

const ProjectDoodle = ({ title }) => (
    <Box
        aria-hidden="true"
        data-testid={`${title} doodle`}
        sx={{
            position: 'absolute',
            inset: 0,
            p: { xs: 1.5, md: 2.5 },
            boxSizing: 'border-box',
            backgroundColor: '#0B0846',
            '& svg': { display: 'block', width: '100%', height: '100%' },
            '& path': {
                fill: 'none',
                strokeWidth: 3,
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
                strokeDasharray: 1,
                animation: `${draw} 0.5s ease-out both`,
            },
            '@media (prefers-reduced-motion: reduce)': {
                '& path': { animation: 'none' },
            },
        }}
    >
        <svg viewBox="0 0 400 190" focusable="false">
            {doodles[title].map(([d, color = CHALK], index) => (
                <path key={d} d={d} pathLength="1" stroke={color} style={{ animationDelay: `${index * 45}ms` }} />
            ))}
        </svg>
    </Box>
);

export default ProjectDoodle;
