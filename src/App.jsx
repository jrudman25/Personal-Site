/**
 * App.jsx
 * Handles loading and routing for the site.
 * @version 2026.04.23
 */
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Box from '@mui/material/Box';
import NavBar from './NavBar';
import Home from './Home';
import Error from './Error';
import Footer from "./Footer";

function App() {
    return (
        <Router>
            <Box id="app-scroll-container" sx={{ height: '100vh', overflowY: 'auto', display: 'flex', flexDirection: 'column', '@supports (height: 100dvh)': { height: '100dvh' } }}>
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
                <Box component="main" id="main-content" tabIndex={-1} sx={{ flexGrow: 1, paddingTop: { xs: '96px', md: '112px' }, '&:focus': { outline: 'none' } }}>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="*" element={<Error />} />
                    </Routes>
                </Box>
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <Footer />
                </Box>
            </Box>
        </Router>
    );
}

export default App;
