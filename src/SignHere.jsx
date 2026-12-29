/**
 * SignHere.jsx
 * Entry pill and dialog wiring for the visitor signature feature.
 * @version 2026.12.28
 */
import React, { useRef } from 'react';
import Button from '@mui/material/Button';
import Draw from '@mui/icons-material/Draw';
import SignatureDialog from './SignatureDialog';

const SignHere = ({ open, onOpen, onClose, signature, onSave, onRemove, dialogInstance }) => {
    const triggerRef = useRef(null);

    return (
        <>
            <Button
                ref={triggerRef}
                variant="outlined"
                onClick={onOpen}
                startIcon={<Draw sx={{ fontSize: 14 }} />}
                sx={{
                    position: 'absolute',
                    zIndex: 4,
                    minHeight: 32,
                    height: 32,
                    boxSizing: 'border-box',
                    px: 1,
                    borderRadius: '999px',
                    border: '1px solid rgba(255,184,77,0.55)',
                    textTransform: 'none',
                    fontWeight: 700,
                    fontSize: '0.76rem',
                    lineHeight: 1,
                    whiteSpace: 'nowrap',
                    backgroundColor: 'rgba(11,8,70,0.92)',
                    color: '#FFD18A',
                    boxShadow: '0 4px 14px rgba(0,0,0,0.26)',
                    left: { xs: '50%', md: 4 },
                    bottom: { xs: -18, md: -16 },
                    transform: { xs: 'translateX(-50%)', md: 'none' },
                    '& .MuiButton-startIcon': { mr: 0.55, ml: -0.25 },
                    '&::after': {
                        content: '""',
                        position: 'absolute',
                        left: -6,
                        right: -6,
                        top: -6,
                        bottom: -6,
                        borderRadius: '999px',
                    },
                    '&:hover': {
                        borderColor: '#FFB84D',
                        backgroundColor: 'rgba(24,19,90,0.95)',
                    },
                    '&:focus-visible': { outline: '2px solid #FFB84D', outlineOffset: '2px' },
                }}
            >
                {signature ? 'Sign again' : 'Sign here'}
            </Button>
            <SignatureDialog
                key={dialogInstance}
                open={open}
                onClose={onClose}
                onExited={() => triggerRef.current?.focus()}
                savedSignature={signature}
                onSave={onSave}
                onRemove={onRemove}
            />
        </>
    );
};

export default SignHere;
