/**
 * App.jsx
 * Composes the single-page portfolio.
 * @version 2026.12.23
 */
import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import NavBar from './NavBar';
import Home from './Home';
import Footer from './Footer';
import scrollToSection from './scrollToSection';

const sectionHashes = ['#projects', '#about', '#skills', '#contact'];

function App() {
    useEffect(() => {
        if (!sectionHashes.includes(window.location.hash)) {
            return;
        }

        const frame = requestAnimationFrame(() => {
            scrollToSection(window.location.hash.slice(1), true);
        });

        return () => cancelAnimationFrame(frame);
    }, []);

    return (
        <>
            <Box
                component="a"
                href="#main-content"
                sx={{
                    position: 'fixed',
                    top: 12,
                    left: 12,
                    zIndex: 12000,
                    px: 2,
                    py: 1.25,
                    borderRadius: '999px',
                    backgroundColor: '#FFB84D',
                    color: '#120C02',
                    fontWeight: 800,
                    textDecoration: 'none',
                    transform: 'translateY(-180%)',
                    opacity: 0,
                    pointerEvents: 'none',
                    '&:focus-visible': {
                        transform: 'translateY(0)',
                        opacity: 1,
                        pointerEvents: 'auto',
                        outline: '3px solid rgba(255,255,255,0.9)',
                        outlineOffset: '2px',
                    },
                }}
            >
                Skip to main content
            </Box>
            <NavBar />
            <Box component="main" id="main-content" tabIndex={-1} sx={{ paddingTop: { xs: '88px', md: '104px' }, '&:focus': { outline: 'none' } }}>
                <Home />
            </Box>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <Footer />
            </Box>
        </>
    );
}

export default App;
