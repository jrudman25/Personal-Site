/**
 * Socials.jsx
 * Links to my social profiles and email.
 * @version 2026.12.23
 */
import React from 'react';
import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Email from '@mui/icons-material/Email';
import GitHub from '@mui/icons-material/GitHub';
import LinkedIn from '@mui/icons-material/LinkedIn';

const linkSx = {
    width: 44,
    height: 44,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    '&:focus-visible': {
        outline: '2px solid #FFB84D',
        outlineOffset: '3px',
    },
};

const iconSx = {
    fontSize: 30,
    color: 'white',
    transition: 'color 0.3s ease, transform 0.3s ease',
    '&:hover': {
        color: '#FFB84D',
        transform: 'scale(1.06)',
    },
    '@media (prefers-reduced-motion: reduce)': {
        transition: 'none',
        '&:hover': { transform: 'none' },
    },
};

const Socials = () => {
    return (
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: '0.75rem', marginTop: '0.75rem', marginBottom: '1.5rem' }}>
            <Link href="https://github.com/jrudman25" target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" sx={linkSx}>
                <GitHub sx={iconSx} />
            </Link>
            <Link href="https://www.linkedin.com/in/jordan-rudman/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" sx={linkSx}>
                <LinkedIn sx={iconSx} />
            </Link>
            <Link href="mailto:jrud25@outlook.com" aria-label="Email Jordan directly" sx={linkSx}>
                <Email sx={iconSx} />
            </Link>
        </Box>
    );
};

export default Socials;
