/* oxlint-disable jsx-a11y/prefer-tag-over-role */
/**
 * Skyline.jsx
 * Interactive Seattle skyline seen from Elliott Bay, lit for the current time in Seattle.
 * @version 2026.12.28
 */
import React, { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Pause from '@mui/icons-material/Pause';
import PlayArrow from '@mui/icons-material/PlayArrow';
import { WATERLINE, buildings, getDefaultLitGroups } from './skylineData';
import { formatSeattleTime, getSkyPhase } from './seattleSky';

const phaseOrder = ['dawn', 'day', 'dusk', 'night'];

const phases = {
    dawn: {
        caption: 'Seattle at dawn',
        sky: ['#6A4380', '#F0A07C'],
        towers: ['#2F2778', '#1B1552'],
        back: '#4B3576',
        front: '#1A1450',
        hill: '#211858',
        mountain: '#5F4581',
        snow: '#FFD0C0',
        orb: { y: 164, color: '#FFD9A0' },
    },
    day: {
        caption: 'Seattle at midday',
        sky: ['#27508F', '#7FA6CC'],
        towers: ['#36499A', '#1F2C6C'],
        back: '#42609F',
        front: '#1B2660',
        hill: '#1C3163',
        mountain: '#5577AD',
        snow: '#EEF4FF',
        orb: { y: 72, color: '#FFE9B8' },
    },
    dusk: {
        caption: 'Seattle at dusk',
        sky: ['#4C327C', '#C4698C'],
        towers: ['#2E257E', '#191354'],
        back: '#432C73',
        front: '#17114E',
        hill: '#1C1451',
        mountain: '#64417F',
        snow: '#FFB3BC',
        orb: { y: 132, color: '#F3E3EE' },
    },
    night: {
        caption: 'Seattle at night',
        sky: ['#1A1A66', '#343C96'],
        towers: ['#2B2786', '#161257'],
        back: '#211F70',
        front: '#120E4C',
        hill: '#100D48',
        mountain: '#232370',
        snow: '#AEB9EE',
        orb: { y: 72, color: '#E6ECFF' },
    },
};

const ORB_X = 1140;
const FIREWORKS_DURATION = 2600;
const windowColors = ['#FFD18A', '#FFB84D', '#FFE3B3'];

const stars = [
    [70, 60, 1.1], [210, 104, 0.8], [330, 44, 1.2], [455, 88, 0.9], [548, 40, 1.2], [640, 112, 0.8],
    [716, 62, 1.1], [806, 128, 0.8], [872, 38, 1.2], [930, 92, 0.9], [1078, 34, 1], [1206, 62, 1.2],
    [1262, 30, 0.8], [1430, 40, 1.2], [1506, 84, 0.9], [1590, 46, 1.1], [1668, 92, 0.8], [1744, 38, 1.2],
    [1880, 74, 0.9], [1990, 42, 1.2], [2110, 108, 0.8], [2230, 56, 1.1], [2340, 92, 0.9],
];

const trees = [
    [500, 30], [518, 38], [536, 27], [664, 34], [678, 44], [690, 30], [776, 32],
    [986, 22], [1034, 24], [1870, 24], [1884, 32], [2100, 28], [2118, 38], [2136, 30], [2200, 34], [2216, 26],
];

const reflections = [
    [612, 26], [718, 34], [806, 40], [894, 34], [1100, 28], [1240, 46], [1262, 58], [1332, 40], [1362, 66],
    [1390, 48], [1446, 60], [1508, 48], [1562, 42], [1612, 46], [1680, 38], [1722, 22],
];

const bursts = [
    [952, 66, 1.05, '#FFD18A'], [1070, 60, 1.15, '#FF8A7A'], [918, 124, 0.8, '#8FB4FF'],
    [1098, 132, 0.85, '#FFB84D'], [1012, 34, 0.9, '#FFFFFF'], [974, 112, 0.7, '#FF8A7A'],
];

const wheelSpokes = Array.from({ length: 16 }, (_, index) => {
    const angle = index * Math.PI / 8;
    return [Math.cos(angle), Math.sin(angle)];
});

const activateWithKeyboard = (event, action) => {
    if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        action();
    }
};

const Firework = ({ burst: [x, y, scale, color], index }) => (
    <g transform={`translate(${x} ${y}) scale(${scale})`} data-testid="firework">
        <g className="firework" style={{ animationDelay: `${index * 190}ms` }}>
            {Array.from({ length: 14 }, (_, ray) => (
                <g key={ray} transform={`rotate(${ray * 360 / 14})`}>
                    <path d={ray % 2 ? 'M0-12V-34' : 'M0-9V-24'} stroke={color} strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
                    <circle cy={ray % 2 ? -39 : -29} r="1.7" fill={color} />
                </g>
            ))}
        </g>
    </g>
);

const Skyline = () => {
    const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const [now, setNow] = useState(() => new Date());
    const [previewStep, setPreviewStep] = useState(0);
    const [lights, setLights] = useState({ all: null, byId: {} });
    const [launch, setLaunch] = useState(0);
    const [userPaused, setUserPaused] = useState(false);
    const [inView, setInView] = useState(true);
    const svgRef = useRef(null);

    const livePhase = getSkyPhase(now);
    const phase = phaseOrder[(phaseOrder.indexOf(livePhase) + previewStep) % phaseOrder.length];
    const colors = phases[phase];

    useEffect(() => {
        const interval = setInterval(() => setNow(new Date()), 60000);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (!launch) {
            return undefined;
        }
        const timeout = setTimeout(() => setLaunch(0), FIREWORKS_DURATION);
        return () => clearTimeout(timeout);
    }, [launch]);

    useEffect(() => {
        if (typeof IntersectionObserver === 'undefined') {
            return undefined;
        }
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
        observer.observe(svgRef.current);
        return () => observer.disconnect();
    }, []);

    const litGroups = buildings.map((building, index) => (
        lights.byId[building.id] ?? lights.all ?? getDefaultLitGroups(index, phase)
    ));
    const anyLit = litGroups.some((count) => count > 0);
    const litShare = litGroups.reduce((sum, count) => sum + count, 0) / (buildings.length * 3);

    const cyclePhase = () => setPreviewStep((step) => (step + 1) % phaseOrder.length);
    const launchFireworks = () => setLaunch((count) => count + 1);

    const renderLayer = (layer) => buildings.map((building, index) => {
        if (building.layer !== layer) {
            return null;
        }
        const lit = litGroups[index];
        return (
            <g
                key={building.id}
                className="building"
                data-testid={`building-${building.id}`}
                onClick={() => setLights((current) => ({
                    ...current,
                    byId: { ...current.byId, [building.id]: lit > 0 ? 0 : 3 },
                }))}
            >
                <path
                    className="building-outline"
                    d={building.shape}
                    fill={layer === 'landmark' ? 'url(#skyline-towers)' : colors[layer]}
                    stroke="#A9B4FF"
                    strokeOpacity={layer === 'landmark' ? 0.3 : 0.14}
                />
                <path d={building.windows.join('')} fill="#070432" opacity="0.4" />
                {building.windows.map((path, group) => (
                    <path
                        key={windowColors[group]}
                        className={`window-lit window-group-${group}`}
                        d={path}
                        fill={windowColors[group]}
                        opacity={group < lit ? 0.9 : 0}
                    />
                ))}
            </g>
        );
    });

    return (
        <Box sx={{ width: '100%' }}>
            <Box
                ref={svgRef}
                component="svg"
                role="group"
                aria-label="Seattle skyline"
                viewBox="0 0 2400 380"
                preserveAspectRatio="xMidYMax slice"
                className={userPaused || !inView ? 'skyline-paused' : undefined}
                sx={{
                    display: 'block',
                    width: '100%',
                    height: { xs: '250px', md: 'max(380px, 15.84vw)' },
                    overflow: 'hidden',
                    '& stop': { transition: 'stop-color 700ms ease' },
                    '& .building, & .skyline-button': { cursor: 'pointer', WebkitTapHighlightColor: 'transparent' },
                    '& .building-outline': { transition: 'fill 700ms ease, stroke-opacity 160ms ease' },
                    '& .building:hover .building-outline': { strokeOpacity: 0.85 },
                    '& .window-lit': { transition: 'opacity 320ms ease' },
                    '& .window-group-1': { transitionDelay: '140ms' },
                    '& .window-group-2': { transitionDelay: '280ms' },
                    '& .skyline-button': { outline: 'none' },
                    '& .focus-ring': { opacity: 0 },
                    '& .skyline-button:focus-visible .focus-ring': { opacity: 1 },
                    '& .needle': { fill: phase === 'day' ? '#E3EBFA' : '#9AA3E6', transition: 'fill 240ms ease' },
                    '& .needle-glow': { opacity: 0, transition: 'opacity 240ms ease' },
                    '& .needle-button:hover .needle, & .needle-button:focus-visible .needle, & .needle-lit .needle': { fill: '#FFD18A' },
                    '& .needle-button:hover .needle-glow, & .needle-button:focus-visible .needle-glow, & .needle-lit .needle-glow': { opacity: 1 },
                    '& .wheel': { transformBox: 'fill-box', transformOrigin: 'center', animation: 'skylineWheel 60s linear infinite' },
                    '@keyframes skylineWheel': { to: { transform: 'rotate(360deg)' } },
                    '& .ferry': { animation: 'skylineFerry 100s linear -36s infinite' },
                    '@keyframes skylineFerry': { from: { transform: 'translateX(-160px)' }, to: { transform: 'translateX(2440px)' } },
                    '& .plane': { animation: 'skylinePlane 80s linear -52s infinite' },
                    '@keyframes skylinePlane': {
                        '0%, 66%': { transform: 'translate(-60px, 24px)' },
                        '100%': { transform: 'translate(2460px, -14px)' },
                    },
                    '& .plane-light': { animation: 'skylineBlink 1.4s step-end infinite' },
                    '@keyframes skylineBlink': { '50%': { opacity: 0.1 } },
                    '& .shimmer': { animation: 'skylineShimmer 7s ease-in-out infinite alternate' },
                    '@keyframes skylineShimmer': { from: { transform: 'translateX(-10px)' }, to: { transform: 'translateX(10px)' } },
                    '& .firework': { opacity: 0, animation: 'skylineFirework 1.5s cubic-bezier(0.1, 0.7, 0.3, 1) forwards' },
                    '@keyframes skylineFirework': {
                        '0%': { opacity: 0, transform: 'scale(0.1)' },
                        '15%, 55%': { opacity: 1 },
                        '100%': { opacity: 0, transform: 'scale(1.15) translateY(5px)' },
                    },
                    '&.skyline-paused .motion *': { animationPlayState: 'paused' },
                    '@media (prefers-reduced-motion: reduce)': {
                        '& *': { animation: 'none !important', transition: 'none !important' },
                        '& .ferry': { transform: 'translateX(1215px)' },
                        '& .firework': { opacity: 1 },
                    },
                }}
            >
                <defs>
                    <linearGradient id="skyline-sky" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopOpacity="0" style={{ stopColor: colors.sky[0] }} />
                        <stop offset="0.5" stopOpacity="0.5" style={{ stopColor: colors.sky[0] }} />
                        <stop offset="0.78" stopOpacity="0.88" style={{ stopColor: colors.sky[0] }} />
                        <stop offset="1" stopOpacity="0.88" style={{ stopColor: colors.sky[1] }} />
                    </linearGradient>
                    <linearGradient id="skyline-towers" gradientUnits="userSpaceOnUse" x1="0" y1="70" x2="0" y2={WATERLINE}>
                        <stop offset="0" style={{ stopColor: colors.towers[0] }} />
                        <stop offset="1" style={{ stopColor: colors.towers[1] }} />
                    </linearGradient>
                    <linearGradient id="skyline-mountain" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopOpacity="0.95" style={{ stopColor: colors.mountain }} />
                        <stop offset="1" stopOpacity="0.1" style={{ stopColor: colors.mountain }} />
                    </linearGradient>
                    <linearGradient id="skyline-snow" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopOpacity="0.85" style={{ stopColor: colors.snow }} />
                        <stop offset="1" stopOpacity="0.08" style={{ stopColor: colors.snow }} />
                    </linearGradient>
                    <linearGradient id="skyline-water" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopOpacity="0.42" style={{ stopColor: colors.sky[1] }} />
                        <stop offset="0.75" stopOpacity="0" style={{ stopColor: colors.sky[0] }} />
                    </linearGradient>
                    <linearGradient id="skyline-reflection" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#FFC36B" stopOpacity="0.6" />
                        <stop offset="1" stopColor="#FFC36B" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="skyline-orb">
                        <stop offset="0.25" stopOpacity="0.45" style={{ stopColor: colors.orb.color }} />
                        <stop offset="1" stopOpacity="0" style={{ stopColor: colors.orb.color }} />
                    </radialGradient>
                    <radialGradient id="skyline-needle-glow">
                        <stop offset="0" stopColor="#FFB84D" stopOpacity="0.5" />
                        <stop offset="1" stopColor="#FFB84D" stopOpacity="0" />
                    </radialGradient>
                </defs>

                <rect width="2400" height={WATERLINE} fill="url(#skyline-sky)" />
                {phase === 'night' && (
                    <g fill="#DCE6FF" opacity="0.75">
                        {stars.map(([x, y, radius]) => <circle key={x} cx={x} cy={y} r={radius} />)}
                    </g>
                )}

                <g
                    className="skyline-button"
                    role="button"
                    tabIndex="0"
                    aria-label="Change the time of day"
                    transform={`translate(${ORB_X} ${colors.orb.y})`}
                    onClick={cyclePhase}
                    onKeyDown={(event) => activateWithKeyboard(event, cyclePhase)}
                >
                    <circle r="48" fill="url(#skyline-orb)" pointerEvents="none" />
                    <circle r="35" fill="transparent" />
                    {phase === 'day' || phase === 'dawn'
                        ? <circle r="17" fill={colors.orb.color} />
                        : <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" transform="scale(1.8) translate(-12 -12)" fill={colors.orb.color} />}
                    <circle className="focus-ring" r="33" fill="none" stroke="#FFB84D" strokeWidth="2.5" />
                </g>

                {!reducedMotion && (
                    <g className="motion" pointerEvents="none">
                        <g className="plane" data-testid="plane">
                            <path d="M0 44h15l-7-9h4l11 9h11q6 1 6 3t-6 3H23l-11 8H8l7-8H3l-4-6z" fill="#C7D0F0" transform="scale(0.8)" />
                            <circle className="plane-light" cx="17" cy="42" r="2" fill="#FF8A7A" />
                        </g>
                    </g>
                )}

                <g pointerEvents="none">
                    <path d="M1380 300L1560 246L1666 196L1726 146L1758 113Q1768 105 1780 108L1796 104Q1808 105 1818 115L1872 164L1960 212L2080 256L2240 300z" fill="url(#skyline-mountain)" />
                    <path d="M1696 171L1726 146L1758 113Q1768 105 1780 108L1796 104Q1808 105 1818 115L1872 164L1896 177l-24 5-10-6-8 24-14-20-12 40-16-34-10 22-14-28-12 44-14-38-12 18-12-20-14 22-8-14z" fill="url(#skyline-snow)" />
                    <path d="M600 246v-42M622 244v-52M646 244v-44" stroke={colors.hill} strokeWidth="2" />
                    <path d="M0 300V282Q160 256 330 268Q470 232 620 244Q760 226 880 258Q960 276 1040 300z" fill={colors.hill} />
                    <path d="M1700 300Q1860 276 1990 284Q2160 252 2400 264V300z" fill={colors.hill} />
                    {trees.map(([x, height]) => (
                        <path
                            key={x}
                            d={`M${x} ${WATERLINE - height - 22}l5 14h-3l6 14h-3l6 ${height - 6}h-22l6-${height - 6}h-3l6-14h-3z`}
                            fill={colors.hill}
                            stroke={colors.back}
                            strokeOpacity="0.35"
                            strokeWidth="0.6"
                        />
                    ))}
                </g>

                {renderLayer('back')}
                {renderLayer('landmark')}

                <g pointerEvents="none">
                    <path d="M1365 68V46M1372 68V52M1509 132v-16" stroke="#A9B4FF" strokeOpacity="0.55" strokeWidth="1.2" />
                    <path d="M1746 300v-20Q1800 236 1854 280v20z" fill={colors.front} />
                    <path d="M1746 280Q1800 232 1854 280M1762 280Q1800 248 1838 280" fill="none" stroke="#A9B4FF" strokeOpacity="0.45" strokeWidth="1.5" />
                    <g fill="none" stroke="#E08A5B" strokeWidth="2.4" opacity="0.8">
                        {[1912, 1976, 2040].map((x) => (
                            <path key={x} d={`M${x} 300v-62M${x + 22} 300v-62M${x} 274h22M${x - 34} 238h72M${x + 6} 238v-20M${x + 6} 218l-40 20M${x + 6} 218l32 20`} />
                        ))}
                    </g>
                </g>

                {renderLayer('front')}

                <g
                    className={`skyline-button needle-button${launch ? ' needle-lit' : ''}`}
                    role="button"
                    tabIndex="0"
                    aria-label="Light up the Space Needle"
                    onClick={launchFireworks}
                    onKeyDown={(event) => activateWithKeyboard(event, launchFireworks)}
                >
                    <circle className="needle-glow" cx="1010" cy="100" r="78" fill="url(#skyline-needle-glow)" pointerEvents="none" />
                    <rect x="974" y="52" width="72" height="248" fill="transparent" />
                    <g className="needle">
                        <path d="M1009.2 84L1010 50L1010.8 84z" />
                        <path d="M1002 86q8-9 16 0z" />
                        <path d="M993 95l7-9h20l7 9z" />
                        <path d="M978 99q32-10 64 0q-32 7-64 0z" />
                        <path d="M985 103h50l-14 8h-22z" />
                        <path d="M1007.6 110h4.8v190h-4.8z" opacity="0.65" />
                        <path d="M998 110h4q4.5 28 4.5 48C1006.5 205 1001 252 991 300h-5C997 252 1002.5 205 1002.5 158q0-22-4.5-48z" />
                        <path d="M1022 110h-4q-4.5 28-4.5 48C1013.5 205 1019 252 1029 300h5C1023 252 1017.5 205 1017.5 158q0-22 4.5-48z" />
                        <path d="M1002 156h16v2.5h-16zM998 206h24v2h-24zM991 258h38l-3 5h-32z" />
                    </g>
                    <path d="M997 91h26M990 105.5h40" stroke="#120E4C" strokeWidth="1.8" strokeDasharray="2.5 1.5" opacity="0.75" />
                    <rect className="focus-ring" x="970" y="44" width="80" height="254" rx="14" fill="none" stroke="#FFB84D" strokeWidth="2.5" />
                </g>

                <g pointerEvents="none">
                    <rect y={WATERLINE} width="2400" height="80" fill="#050333" />
                    <rect y={WATERLINE} width="2400" height="80" fill="url(#skyline-water)" />
                    <g opacity={litShare} style={{ transition: 'opacity 500ms ease' }}>
                        {reflections.map(([x, height], index) => (
                            <rect key={x} x={x} y={WATERLINE + 3} width={index % 3 === 0 ? 5 : 3} height={height} fill="url(#skyline-reflection)" />
                        ))}
                    </g>
                    <path d="M1008.5 303h3v40h-3z" fill={launch ? '#FFD18A' : '#9AA3E6'} opacity="0.28" />
                    <g className="motion" fill="none" strokeLinecap="round">
                        <path
                            className="shimmer"
                            d="M120 318h90M360 340h70M520 312h64M660 326h120M842 314h56M930 334h88M1070 318h72M1206 328h100M1340 314h60M1420 340h96M1560 320h84M1690 334h64M1790 314h110M1960 330h80M2120 318h120M2280 342h70"
                            stroke="#050333"
                            strokeWidth="2.5"
                            opacity="0.7"
                        />
                        <path
                            className="shimmer"
                            style={{ animationDirection: 'alternate-reverse' }}
                            d="M60 330h54M280 314h48M470 330h40M610 316h70M800 338h52M970 312h36M1130 340h60M1262 316h48M1380 326h62M1508 312h40M1640 346h58M1770 326h52M1920 316h60M2060 344h70M2240 328h44"
                            stroke={colors.sky[1]}
                            strokeWidth="1.2"
                            opacity="0.5"
                        />
                    </g>
                    <path d="M1112 300v-5h106v5z" fill={colors.front} stroke="#A9B4FF" strokeOpacity="0.3" />
                    <path d="M1118 300v8M1138 300v8M1158 300v8M1178 300v8M1198 300v8M1212 300v8" stroke={colors.front} strokeWidth="2.5" />
                    <path d="M1149 295L1165 247L1181 295" fill="none" stroke="#9AA3E6" strokeWidth="2.5" />
                    <g className="motion">
                        <g className="wheel" fill="none" stroke="#C3CAFA">
                            <circle cx="1165" cy="247" r="40" strokeWidth="2" />
                            <circle cx="1165" cy="247" r="35" strokeWidth="0.8" opacity="0.7" />
                            <path d={wheelSpokes.map(([dx, dy]) => `M1165 247l${(dx * 40).toFixed(1)} ${(dy * 40).toFixed(1)}`).join('')} strokeWidth="0.7" opacity="0.6" />
                            {wheelSpokes.map(([dx, dy]) => (
                                <circle key={`${dx}-${dy}`} cx={1165 + dx * 42.5} cy={247 + dy * 42.5} r="2.6" fill="#FFD18A" stroke="none" />
                            ))}
                        </g>
                        <g className="ferry" data-testid="ferry">
                            <g transform="translate(0 352)">
                                <path d="M-46 1h40M-30 4h50M8 5h100" stroke="#C3CAFA" strokeWidth="1.2" strokeLinecap="round" opacity="0.4" />
                                <path d="M0-10h128l-9 11H9z" fill="#E6EAF6" />
                                <path d="M2-7.5h124l-2 3H4.5z" fill="#2E8B6A" />
                                <path d="M8-19h112v9H8z" fill="#D3D9EC" />
                                <path d="M14-16.5h100v4H14z" fill="#141050" opacity="0.8" />
                                <path d="M22-28h84v9H22z" fill="#E6EAF6" />
                                <path d="M27-24h74" stroke={phase === 'day' ? '#2B3A7A' : '#E59A2E'} strokeWidth="3" strokeDasharray="4 2.5" />
                                <path d="M26-35h13v7H26zM89-35h13v7H89z" fill="#E6EAF6" />
                                <path d="M28-32h9M91-32h9" stroke="#141050" strokeWidth="2" />
                                <path d="M58-39h12v11H58z" fill="#2E8B6A" />
                                <path d="M58-39h12v3H58z" fill="#141050" />
                            </g>
                        </g>
                    </g>
                </g>

                {launch > 0 && (
                    <g key={launch} pointerEvents="none">
                        {bursts.map((burst, index) => <Firework key={burst[0]} burst={burst} index={index} />)}
                    </g>
                )}
            </Box>

            <Box
                sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 0.5,
                    backgroundColor: '#050333',
                    color: 'rgba(255,255,255,0.76)',
                }}
            >
                <Typography component="span" sx={{ fontSize: '0.82rem', whiteSpace: 'nowrap', px: 1 }}>
                    {previewStep === 0 ? `Seattle, ${formatSeattleTime(now)}` : colors.caption}
                </Typography>
                <Box
                    component="button"
                    type="button"
                    onClick={() => setLights({ all: anyLit ? 0 : 3, byId: {} })}
                    sx={{
                        minHeight: 44,
                        px: 1,
                        border: 0,
                        borderRadius: '8px',
                        background: 'transparent',
                        color: '#FFD18A',
                        font: 'inherit',
                        fontSize: '0.82rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        '&:hover': { textDecoration: 'underline', textUnderlineOffset: '3px' },
                        '&:focus-visible': { outline: '2px solid #FFB84D', outlineOffset: '-2px' },
                    }}
                >
                    {anyLit ? 'Lights off' : 'Lights on'}
                </Box>
                {!reducedMotion && (
                    <IconButton
                        aria-label={userPaused ? 'Play skyline motion' : 'Pause skyline motion'}
                        onClick={() => setUserPaused((current) => !current)}
                        sx={{ width: 44, height: 44, color: 'inherit' }}
                    >
                        {userPaused ? <PlayArrow sx={{ fontSize: 18 }} /> : <Pause sx={{ fontSize: 18 }} />}
                    </IconButton>
                )}
            </Box>
        </Box>
    );
};

export default Skyline;
