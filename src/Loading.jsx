/**
 * Loading.jsx
 * Draws the signature overlay with CSS motion.
 * @version 2026.12.28
 */
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Replay from '@mui/icons-material/Replay';
import useMediaQuery from '@mui/material/useMediaQuery';
import { signaturePath } from './signaturePath';

const Loading = ({ onReplay, onSignatureClick }) => {
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const [replayKey, setReplayKey] = useState(0);

    return (
        <>
            <Box
                key={replayKey}
                onClick={onSignatureClick}
                component="svg"
                aria-hidden="true"
                viewBox="0 0 294 321"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                sx={{
                    display: { xs: 'none', md: 'block' },
                    position: 'absolute',
                    width: '36%',
                    right: '7%',
                    bottom: '7%',
                    zIndex: 2,
                    height: 'auto',
                    pointerEvents: { xs: 'none', md: onSignatureClick ? 'auto' : 'none' },
                    cursor: { md: onSignatureClick ? 'pointer' : 'default' },
                    filter: 'drop-shadow(0 2px 3px rgba(3,0,61,0.85))',
                    opacity: 0.95,
                    animation: prefersReducedMotion ? 'none' : 'signatureFade 0.6s ease-out both',
                    '@keyframes signatureFade': {
                        from: { opacity: 0 },
                        to: { opacity: 0.95 },
                    },
                    '& .signature-path': {
                        strokeDasharray: 1,
                        strokeDashoffset: prefersReducedMotion ? 0 : 1,
                        animation: prefersReducedMotion ? 'none' : 'signatureDraw 1.6s ease-in-out forwards',
                    },
                    '@keyframes signatureDraw': {
                        from: { strokeDashoffset: 1 },
                        to: { strokeDashoffset: 0 },
                    },
                }}
            >
                <path
                    className="signature-path"
                    d={signaturePath}
                    pathLength={1}
                    stroke="#FFB84D"
                    strokeWidth="12"
                    strokeLinecap="round"
                />
            </Box>
            {!prefersReducedMotion && (
                <IconButton
                    aria-label="Replay signature animation"
                    onClick={() => {
                        setReplayKey((key) => key + 1);
                        if (onReplay) onReplay();
                    }}
                    sx={{
                        display: { xs: 'none', md: 'inline-flex' },
                        position: 'absolute',
                        top: '-14px',
                        right: '-14px',
                        zIndex: 2,
                        width: 44,
                        height: 44,
                        color: '#FFB84D',
                        border: '1px solid rgba(255,184,77,0.45)',
                        backgroundColor: 'rgba(18,12,2,0.55)',
                        backdropFilter: 'blur(8px)',
                        transition: 'background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease',
                        '&:hover': {
                            borderColor: 'rgba(255,184,77,0.85)',
                            backgroundColor: 'rgba(255,184,77,0.14)',
                        },
                        '&:active': {
                            transform: 'scale(0.92)',
                        },
                        '&:focus-visible': {
                            outline: '2px solid #FFB84D',
                            outlineOffset: '2px',
                        },
                        '@media (prefers-reduced-motion: reduce)': {
                            transition: 'none',
                            '&:active': { transform: 'none' },
                        },
                    }}
                >
                    <Replay sx={{ fontSize: 18 }} />
                </IconButton>
            )}
        </>
    );
};

export default Loading;
