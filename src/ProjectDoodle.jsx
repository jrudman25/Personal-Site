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

const doodles = {
    LivePulse: [
        ...person(75, 98, 'M52 100q10 20 23 23q14 -6 22 -24'),
        ...person(200, 98, 'M176 96q10 24 24 27q13 -4 24 -28'),
        ...person(325, 98, 'M303 100q10 20 22 23q14 -6 23 -24'),
        ['M35 66q-14 -22 6 -34q36 -14 66 2q15 18 -4 32q-12 5 -24 4l-5 11l-9 -11q-18 1 -30 -4', AMBER],
        ['M160 62q-13 -22 8 -34q34 -12 64 2q14 18 -5 32q-11 5 -22 4l-6 12l-9 -12q-18 1 -30 -4', BLUE],
        ['M286 66q-14 -22 6 -34q36 -14 66 2q15 18 -4 32q-12 5 -24 4l-5 11l-9 -11q-18 1 -30 -4', AMBER],
        [circle(71, 48, 16)],
        ['M71 41l7 5l-3 8h-8l-3 -8z'],
        ['M71 41v-9M78 46l8 -3M75 54l5 7M67 54l-5 7M64 46l-8 -3'],
        ['M192 56v-20l17 -4v20M192 56a5 4 0 1 1 -1 -3M209 52a5 4 0 1 1 -1 -3'],
        ['M322 58c-26 -15 -11 -27 0 -16c11 -11 26 1 0 16'],
        ['M20 180q90 -5 180 0t180 -1', BLUE],
    ],
    Proofstack: [
        ['M30 149q-3 -57 0 -114q59 -4 118 0q3 55 0 114q-59 4 -118 0z'],
        ['M31 57q57 -2 116 0', BLUE],
        [circle(43, 46, 2), AMBER],
        [circle(54, 46, 2), BLUE],
        ['M74 73l-14 11l14 10M94 70l-10 28M104 74l14 10l-14 10', BLUE],
        ['M49 114q36 -2 75 0', AMBER],
        ['M49 132h43'],
        ['M126 114C183 114 174 72 226 72M215 62l12 10l-12 10', AMBER],
        ['M250 36q49 -4 101 0q20 1 20 20v59q0 19 -20 19l-55 1q-12 17 -37 24l7 -25h-14q-18 -1 -18 -19v-60q0 -18 16 -19z', BLUE],
        ['M254 72q42 -2 93 0', AMBER],
        ['M254 92q44 2 83 0M254 112h48'],
    ],
    SyncEngine: [
        ['M28 33q67 -5 134 0q3 62 0 124q-67 4 -134 0q-3 -62 0 -124'],
        ['M28 95h134', BLUE],
        ['M45 49l23 14l-23 14z', AMBER],
        ['M89 126h10l5 -10l6 22l7 -32l6 40l7 -29l5 9h10', AMBER],
        ['M178 95q20 -3 43 0M207 82l15 13l-15 13'],
        ['M238 33q67 -5 134 0q3 62 0 124q-67 4 -134 0q-3 -62 0 -124'],
        ['M238 95h134', BLUE],
        ['M296 49l23 14l-23 14z', AMBER],
        ['M272 126h10l5 -10l6 22l7 -32l6 40l7 -29l5 9h18', AMBER],
        ['M305 24v-9M305 166v9M337 59l7 8l15 -18', BLUE],
    ],
    Guidepost: [
        ['M17 159q-3 -55 0 -109q40 -3 80 0q3 54 0 109q-40 3 -80 0z'],
        [circle(57, 76, 10), BLUE],
        ['M39 103q2 -15 18 -15t18 15z', BLUE],
        ['M32 120q25 -2 50 0M32 136h35'],
        ['M108 110q16 -2 33 0M131 100l11 10l-11 10', AMBER],
        ['M155 146q-2 -41 0 -82q34 -2 68 0v10M155 146h10', BLUE],
        ['M165 156q-2 -41 0 -82q34 -2 68 0v10M165 156h10', BLUE],
        ['M175 166q-2 -41 0 -82q34 -2 68 0q2 41 0 82q-34 2 -68 0z'],
        ['M185 104l4 5l8 -10M185 125l4 5l8 -10M185 146l4 5l8 -10', AMBER],
        ['M205 105h26M205 126h21M205 147h24'],
        ['M195 23v-9'],
        [circle(195, 10, 4), AMBER],
        ['M173 24q22 -3 44 0q2 15 0 30q-22 2 -44 0q-2 -15 0 -30z'],
        [circle(187, 36, 2.5), AMBER],
        [circle(203, 36, 2.5), AMBER],
        ['M188 45q7 6 14 0'],
        ['M254 110q16 -2 33 0M277 100l11 10l-11 10', AMBER],
        ['M299 151q-2 -34 0 -68q42 -3 84 0q2 34 0 68q-42 3 -84 0z'],
        ['M326 81v-15q15 -2 30 0v15'],
        ['M299 103q18 9 35 9M348 112q18 0 35 -9', BLUE],
        ['M334 106h14v14h-14z', AMBER],
        ['M322 39l12 12l24 -28', AMBER],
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
