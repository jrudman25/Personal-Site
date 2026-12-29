/**
 * DrawnSignature.jsx
 * Animated rendering of a visitor signature.
 * @version 2026.12.28
 */
import React from 'react';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import {
    INKS,
    getSignatureStrokeWidth,
    getSignatureViewBox,
    getTimeline,
    strokeToPath,
} from './signatureStrokes';

const DrawnSignature = ({ signature, replayKey = 0, labelled = false, startDelay = 0, fillCell = false }) => {
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    if (!signature?.strokes?.length) {
        return null;
    }

    const viewBox = getSignatureViewBox(signature.strokes);
    const timeline = getTimeline(signature.strokes);
    const strokeWidth = getSignatureStrokeWidth(signature.strokes);
    const color = INKS[signature.ink] || INKS.amber;

    return (
        <Box
            key={replayKey}
            component="svg"
            role={labelled ? 'img' : undefined}
            aria-label={labelled ? 'Your signature' : undefined}
            aria-hidden={labelled ? undefined : true}
            viewBox={`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`}
            sx={{
                display: 'block',
                width: '100%',
                height: fillCell ? '100%' : 'auto',
                overflow: 'visible',
                filter: 'drop-shadow(0 2px 3px rgba(3,0,61,0.85))',
                '& .visitor-signature-path': {
                    fill: 'none',
                    strokeDasharray: 1,
                    strokeDashoffset: prefersReducedMotion ? 0 : 1,
                    opacity: prefersReducedMotion ? 1 : 0,
                    animation: prefersReducedMotion ? 'none' : 'visitorSignatureDraw 1s ease-in-out forwards',
                },
                '@keyframes visitorSignatureDraw': {
                    '0%': { opacity: 0, strokeDashoffset: 1 },
                    '1%': { opacity: 1, strokeDashoffset: 1 },
                    '100%': { opacity: 1, strokeDashoffset: 0 },
                },
            }}
        >
            {signature.strokes.map((stroke, index) => (
                // oxlint-disable-next-line no-array-index-key
                <path key={index}
                    className="visitor-signature-path"
                    d={strokeToPath(stroke.points)}
                    pathLength={1}
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{
                        animationDelay: `${Math.round((timeline[index]?.delay || 0) + startDelay)}ms`,
                        animationDuration: `${Math.round(timeline[index]?.duration || 1)}ms`,
                    }}
                />
            ))}
        </Box>
    );
};

export default DrawnSignature;
