/**
 * SignatureDialog.jsx
 * Dialog for drawing, replaying, downloading, and saving a visitor signature.
 * @version 2026.12.28
 */
import React, { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Close from '@mui/icons-material/Close';
import Check from '@mui/icons-material/Check';
import Download from '@mui/icons-material/Download';
import Replay from '@mui/icons-material/Replay';
import DrawnSignature from './DrawnSignature';
import { signaturePath } from './signaturePath';
import {
    INKS,
    MAX_POINTS,
    MAX_STROKES,
    PAD_HEIGHT,
    PAD_WIDTH,
    removeSignature,
    saveSignature,
    strokeToPath,
    toSvgDocument,
    validateSignature,
} from './signatureStrokes';

const inkLabels = {
    amber: 'Amber',
    white: 'White',
    sky: 'Sky',
    coral: 'Coral',
};

const quietButtonSx = {
    minHeight: 44,
    color: 'rgba(255,255,255,0.82)',
    borderColor: 'rgba(255,255,255,0.22)',
    textTransform: 'none',
    '&:hover': { borderColor: 'rgba(255,255,255,0.55)', backgroundColor: 'rgba(255,255,255,0.08)' },
    '&:focus-visible': { outline: '2px solid #FFB84D', outlineOffset: '2px' },
    '&.Mui-disabled': { color: 'rgba(255,255,255,0.46)', borderColor: 'rgba(255,255,255,0.14)' },
};

const primaryButtonSx = {
    minHeight: 44,
    backgroundColor: '#FFB84D',
    color: '#120C02',
    fontWeight: 800,
    textTransform: 'none',
    '&:hover': { backgroundColor: '#FFD18A' },
    '&:focus-visible': { outline: '2px solid #FFD18A', outlineOffset: '2px' },
    '&.Mui-disabled': { backgroundColor: 'rgba(255,255,255,0.13)', color: 'rgba(255,255,255,0.48)' },
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const totalPoints = (strokes) => strokes.reduce((sum, stroke) => sum + stroke.points.length, 0);

const SignatureDialog = ({ open, onClose, onExited, savedSignature, onSave, onRemove }) => {
    const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const [mode, setMode] = useState(savedSignature ? 'result' : 'draw');
    const [strokes, setStrokes] = useState(() => (savedSignature
        ? savedSignature.strokes.map((stroke) => ({ ...stroke, points: stroke.points.map((point) => [...point]) }))
        : []));
    const [activePoints, setActivePoints] = useState([]);
    const [ink, setInk] = useState(savedSignature?.ink || 'amber');
    const [resultKey, setResultKey] = useState(0);
    const padRef = useRef(null);
    const activeStrokeRef = useRef(null);
    const resultHeadingRef = useRef(null);

    useEffect(() => {
        if (open && mode === 'result') {
            resultHeadingRef.current?.focus();
        }
    }, [open, mode]);

    const pointFromEvent = (event) => {
        const rect = padRef.current.getBoundingClientRect();
        return [
            clamp(((event.clientX - rect.left) / rect.width) * PAD_WIDTH, 0, PAD_WIDTH),
            clamp(((event.clientY - rect.top) / rect.height) * PAD_HEIGHT, 0, PAD_HEIGHT),
        ];
    };

    const appendPoint = (point) => {
        const active = activeStrokeRef.current;
        if (!active || totalPoints(strokes) + active.points.length >= MAX_POINTS) {
            return;
        }
        const last = active.points[active.points.length - 1];
        const distance = Math.hypot(point[0] - last[0], point[1] - last[1]);
        if (distance >= 1.5) {
            active.points.push(point);
            setActivePoints([...active.points]);
        }
    };

    const handlePointerDown = (event) => {
        if (event.isPrimary === false || event.button !== 0 || strokes.length >= MAX_STROKES || totalPoints(strokes) >= MAX_POINTS) {
            return;
        }
        event.preventDefault();
        const point = pointFromEvent(event);
        activeStrokeRef.current = { pointerId: event.pointerId, points: [point], startedAt: Date.now() };
        setActivePoints([point]);
        event.currentTarget.setPointerCapture?.(event.pointerId);
    };

    const handlePointerMove = (event) => {
        const active = activeStrokeRef.current;
        if (!active || active.pointerId !== event.pointerId) {
            return;
        }
        event.preventDefault();
        const events = typeof event.getCoalescedEvents === 'function' && event.getCoalescedEvents().length > 0
            ? event.getCoalescedEvents()
            : [event];
        events.forEach((item) => appendPoint(pointFromEvent(item)));
    };

    const endStroke = (event) => {
        const active = activeStrokeRef.current;
        if (!active || (event && active.pointerId !== event.pointerId)) {
            return;
        }
        const duration = Math.min(60000, Math.max(1, Date.now() - active.startedAt));
        const points = active.points;
        activeStrokeRef.current = null;
        setActivePoints([]);
        setStrokes((current) => [...current, { points, duration }]);
    };

    const signature = { ink, strokes };
    const hasInk = strokes.length > 0 || activePoints.length > 0;
    const validSignature = validateSignature(signature);

    const handleSign = () => {
        if (!validSignature) {
            return;
        }
        saveSignature(validSignature);
        onSave(validSignature);
        setResultKey((key) => key + 1);
        setMode('result');
    };

    const handleRemove = () => {
        removeSignature();
        onRemove();
        setStrokes([]);
        setMode('draw');
    };

    const handleDownload = () => {
        const svg = toSvgDocument(savedSignature || validSignature);
        if (!svg) {
            return;
        }
        const blob = new Blob([svg], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = 'signature.svg';
        link.click();
        URL.revokeObjectURL(url);
    };

    const inkPicker = (
        <Box component="fieldset" sx={{ border: 0, p: 0, m: 0, mb: 1.25 }}>
            <Box component="legend" sx={{ color: 'rgba(255,255,255,0.68)', fontSize: '0.82rem', mb: 0.5 }}>Ink</Box>
            <Box sx={{ display: 'flex', gap: 0.75, flexWrap: 'wrap' }}>
                {Object.entries(INKS).map(([key, color]) => (
                    <Box
                        key={key}
                        component="label"
                        sx={{
                            minHeight: 44,
                            boxSizing: 'border-box',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 0.65,
                            px: 1,
                            borderRadius: '999px',
                            border: ink === key ? '2px solid #FFD18A' : '1px solid rgba(255,255,255,0.18)',
                            color: 'white',
                            fontSize: '0.82rem',
                            position: 'relative',
                            cursor: 'pointer',
                            '&:has(input:focus-visible)': { outline: '2px solid #FFB84D', outlineOffset: '2px' },
                            backgroundColor: ink === key ? 'rgba(255,184,77,0.1)' : 'transparent',
                        }}
                    >
                        <input
                            type="radio"
                            name="signature-ink"
                            value={key}
                            checked={ink === key}
                            onChange={() => setInk(key)}
                            style={{ position: 'absolute', opacity: 0, pointerEvents: 'none' }}
                        />
                        <Box component="span" sx={{ width: 18, height: 18, borderRadius: '50%', backgroundColor: color, border: '1px solid rgba(255,255,255,0.55)' }} />
                        {inkLabels[key]}
                        {ink === key && <Check sx={{ fontSize: 16, color: '#FFD18A' }} />}
                    </Box>
                ))}
            </Box>
        </Box>
    );

    const drawPad = (
        <Box
            ref={padRef}
            component="svg"
            viewBox={`0 0 ${PAD_WIDTH} ${PAD_HEIGHT}`}
            role="application"
            aria-label="Signature drawing pad"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={endStroke}
            onPointerCancel={endStroke}
            onLostPointerCapture={endStroke}
            sx={{
                display: 'block',
                width: '100%',
                height: 'auto',
                aspectRatio: '600 / 260',
                borderRadius: '18px',
                border: '1px solid rgba(255,184,77,0.36)',
                backgroundColor: '#0B0846',
                touchAction: 'none',
                cursor: 'crosshair',
                mb: 1.25,
            }}
        >
            <line x1="60" y1="205" x2="540" y2="205" stroke="rgba(255,255,255,0.18)" strokeWidth="2" strokeDasharray="7 8" />
            <path d="M70 190 l14 14 M84 190 l-14 14" stroke="rgba(255,255,255,0.22)" strokeWidth="2" strokeLinecap="round" />
            {!hasInk && (
                <text x="300" y="132" textAnchor="middle" fill="rgba(255,255,255,0.32)" fontSize="22">
                    Draw your signature here
                </text>
            )}
            {strokes.map((stroke, index) => (
                // oxlint-disable-next-line no-array-index-key
                <path key={index} d={strokeToPath(stroke.points)} fill="none" stroke={INKS[ink]} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            ))}
            {activePoints.length > 0 && (
                <path d={strokeToPath(activePoints)} fill="none" stroke={INKS[ink]} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
            )}
        </Box>
    );

    const resultSurface = (
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                gap: 1.5,
                alignItems: 'stretch',
                p: 1.5,
                borderRadius: '18px',
                border: '1px solid rgba(255,184,77,0.3)',
                backgroundColor: '#0B0846',
                mb: 1.25,
            }}
        >
            <Box sx={{ minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                <Typography sx={{ color: 'rgba(255,255,255,0.62)', fontSize: '0.78rem', mb: 0.5 }}>Jordan</Typography>
                <Box sx={{ height: { xs: 112, sm: 136 }, maxHeight: 150, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Box
                        key={`jordan-${resultKey}`}
                        component="svg"
                        viewBox="0 0 294 321"
                        sx={{
                            width: '100%',
                            height: '100%',
                            display: 'block',
                            filter: 'drop-shadow(0 2px 3px rgba(3,0,61,0.85))',
                            '& .dialog-signature-path': {
                                strokeDasharray: 1,
                                strokeDashoffset: reducedMotion ? 0 : 1,
                                animation: reducedMotion ? 'none' : 'dialogSignatureDraw 1.6s ease-in-out forwards',
                            },
                            '@keyframes dialogSignatureDraw': {
                                from: { strokeDashoffset: 1 },
                                to: { strokeDashoffset: 0 },
                            },
                        }}
                    >
                        <path
                            className="dialog-signature-path"
                            d={signaturePath}
                            pathLength={1}
                            fill="none"
                            stroke="#FFB84D"
                            strokeWidth="12"
                            strokeLinecap="round"
                        />
                    </Box>
                </Box>
            </Box>
            <Box sx={{ minWidth: 0, display: 'flex', flexDirection: 'column' }}>
                <Typography sx={{ color: 'rgba(255,255,255,0.62)', fontSize: '0.78rem', mb: 0.5 }}>You</Typography>
                <Box sx={{ height: { xs: 112, sm: 136 }, maxHeight: 150, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <DrawnSignature signature={{ ink, strokes }} replayKey={resultKey} labelled startDelay={1700} fillCell />
                </Box>
            </Box>
        </Box>
    );

    return (
        <Dialog
            open={open}
            onClose={onClose}
            aria-labelledby="signature-dialog-title"
            disableRestoreFocus
            TransitionProps={{ onExited }}
            transitionDuration={reducedMotion ? 0 : 180}
            sx={{ zIndex: 12000 }}
            PaperProps={{
                sx: {
                    width: 'min(640px, calc(100vw - 24px))',
                    borderRadius: '24px',
                    backgroundColor: '#03003D',
                    color: 'white',
                    border: '1px solid rgba(255,255,255,0.14)',
                    backgroundImage: 'none',
                    p: { xs: 2, sm: 2.5 },
                },
            }}
        >
            <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 0.5 }}>
                <Box>
                    <Typography id="signature-dialog-title" component="h2" variant="h5" sx={{ fontWeight: 750 }}>
                        Your turn.
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.7)' }}>Leave your mark.</Typography>
                </Box>
                <IconButton aria-label="Close signature dialog" onClick={onClose} sx={{ width: 44, height: 44, color: 'white', '&:focus-visible': { outline: '2px solid #FFB84D', outlineOffset: '2px' } }}>
                    <Close />
                </IconButton>
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,0.56)', fontSize: '0.84rem', mb: 1.5 }}>
                Your signature stays in this browser.
            </Typography>
            <Box sx={{ minHeight: mode === 'draw' ? { xs: 232, sm: 310 } : 0 }}>
                {mode === 'draw' ? (
                    <>
                        {inkPicker}
                        {drawPad}
                    </>
                ) : (
                    <>
                        <Typography ref={resultHeadingRef} tabIndex={-1} component="output" sx={{ color: '#FFD18A', mb: 1, outline: 'none' }}>
                            Signed. Nice to meet you.
                        </Typography>
                        {resultSurface}
                    </>
                )}
            </Box>
            {mode === 'draw' ? (
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <Button variant="outlined" sx={quietButtonSx} disabled={strokes.length === 0} onClick={() => setStrokes((current) => current.slice(0, -1))}>Undo</Button>
                    <Button variant="outlined" sx={quietButtonSx} disabled={!hasInk} onClick={() => { setStrokes([]); setActivePoints([]); activeStrokeRef.current = null; }}>Clear</Button>
                    <Button
                        variant="contained"
                        disabled={!validSignature}
                        onClick={handleSign}
                        sx={primaryButtonSx}
                    >
                        Sign it
                    </Button>
                </Box>
            ) : (
                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                    <Button variant="outlined" sx={quietButtonSx} onClick={handleRemove}>Remove</Button>
                    <Button variant="outlined" sx={quietButtonSx} onClick={() => setResultKey((key) => key + 1)} startIcon={<Replay />}>Replay</Button>
                    <Button variant="outlined" sx={quietButtonSx} onClick={handleDownload} startIcon={<Download />}>Download SVG</Button>
                    <Button variant="outlined" sx={quietButtonSx} onClick={() => { setStrokes([]); setMode('draw'); }}>Draw again</Button>
                    <Button
                        variant="contained"
                        onClick={onClose}
                        sx={primaryButtonSx}
                    >
                        Done
                    </Button>
                </Box>
            )}
        </Dialog>
    );
};

export default SignatureDialog;
