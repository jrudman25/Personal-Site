/**
 * SimpleModeSwitch.jsx
 * Switches project copy between the engineering version and a plain-language version.
 */
import React from 'react';
import Box from '@mui/material/Box';

const SimpleModeSwitch = ({ checked, onChange }) => (
    <Box
        component="button"
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        sx={{
            minHeight: 44,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 1.1,
            px: 1.75,
            border: '1px solid',
            borderColor: checked ? '#FFB84D' : 'rgba(255,255,255,0.24)',
            borderRadius: '999px',
            backgroundColor: checked ? 'rgba(255,184,77,0.14)' : 'transparent',
            color: checked ? '#FFD18A' : 'white',
            fontFamily: 'inherit',
            fontSize: '0.9rem',
            fontWeight: 700,
            cursor: 'pointer',
            '&:hover': { borderColor: checked ? '#FFD18A' : 'rgba(255,255,255,0.7)' },
            '&:focus-visible': { outline: '2px solid #FFB84D', outlineOffset: '3px' },
        }}
    >
        <Box
            component="span"
            aria-hidden="true"
            sx={{
                width: 34,
                height: 20,
                p: '3px',
                boxSizing: 'border-box',
                borderRadius: '999px',
                backgroundColor: checked ? '#FFB84D' : 'rgba(255,255,255,0.3)',
                '&::before': {
                    content: '""',
                    display: 'block',
                    width: 14,
                    height: 14,
                    borderRadius: '50%',
                    backgroundColor: checked ? '#120C02' : 'white',
                    transform: checked ? 'translateX(14px)' : 'none',
                    transition: 'transform 0.2s ease',
                },
                '@media (prefers-reduced-motion: reduce)': { '&::before': { transition: 'none' } },
            }}
        />
        Explain it like I'm 10
    </Box>
);

export default SimpleModeSwitch;
