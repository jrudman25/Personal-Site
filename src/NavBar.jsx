/**
 * NavBar.jsx
 * The navigation bar with the logo and scroll-based section links.
 * @version 2026.12.23
 */
import React, { useId, useRef, useState } from 'react';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Box from '@mui/material/Box';
import useMediaQuery from '@mui/material/useMediaQuery';
import { useTheme } from '@mui/material/styles';
import MenuIcon from '@mui/icons-material/Menu';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Nav } from './NavBarElement';
import myLogo from './img/JRlogo4.webp';
import scrollToSection from './scrollToSection';
import useActiveSection from './useActiveSection';
import './NavBar.css';

const sectionIds = ['projects', 'about', 'skills', 'contact'];

const NavBar = () => {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down('md'));
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth';
    const [anchorEl, setAnchorEl] = useState(null);
    const menuOpen = Boolean(anchorEl);
    const mobileMenuId = useId();
    const activeId = useActiveSection(sectionIds);
    const pendingSectionRef = useRef(null);

    const isModifiedClick = (event) => event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0;

    const handleLogoClick = (event) => {
        if (isModifiedClick(event)) {
            return;
        }
        event.preventDefault();
        if (window.location.hash) {
            window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, behavior: scrollBehavior });
    };

    const handleMenuOpen = (event) => {
        setAnchorEl(event.currentTarget);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
    };

    const navItems = [
        { label: 'Projects', id: 'projects' },
        { label: 'About', id: 'about' },
        { label: 'Skills', id: 'skills' },
        { label: 'Contact', id: 'contact' },
        { label: 'Blog', href: 'https://dev.to/jrud25', external: true },
    ];

    const activeItem = navItems.find((item) => item.id && item.id === activeId);

    const handleSectionClick = (event, id) => {
        if (isModifiedClick(event)) {
            return;
        }
        event.preventDefault();
        scrollToSection(id, prefersReducedMotion);
    };

    const handleMobileSectionClick = (event, id) => {
        event.preventDefault();
        pendingSectionRef.current = id;
        handleMenuClose();
    };

    const handleMenuExited = () => {
        const id = pendingSectionRef.current;
        pendingSectionRef.current = null;
        if (id) {
            scrollToSection(id, prefersReducedMotion);
        }
    };

    return (
        <Nav>
            <Box sx={{ display: 'flex', alignItems: 'center', pointerEvents: 'auto' }}>
                <Box
                    component="a"
                    href="/"
                    onClick={handleLogoClick}
                    aria-label="Jordan Rudman, home"
                    sx={{ display: 'inline-flex', alignItems: 'center', textDecoration: 'none', minHeight: 44 }}
                >
                    <Box
                        component="img"
                        src={myLogo}
                        alt=""
                        sx={{ height: { xs: '34px', sm: '44px' }, width: { xs: '36px', sm: '47px' }, filter: 'drop-shadow(0 1px 3px rgba(0,0,0,0.5))' }}
                    />
                    <Typography
                        component="span"
                        sx={{
                            color: 'white',
                            fontWeight: 700,
                            letterSpacing: '-0.02em',
                            whiteSpace: 'nowrap',
                            fontSize: { xs: '0.88rem', sm: '1rem' },
                            ml: { xs: 1, sm: 1.25 },
                        }}
                    >
                        Jordan Rudman
                    </Typography>
                </Box>
            </Box>

            {isMobile ? (
                <Box sx={{ pointerEvents: 'auto', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    {activeItem && (
                        <Typography component="span" sx={{ color: '#FFB84D', fontSize: '0.78rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                            {activeItem.label}
                        </Typography>
                    )}
                    <IconButton
                        size="large"
                        color="inherit"
                        aria-label="Open navigation menu"
                        aria-haspopup="true"
                        aria-expanded={menuOpen ? 'true' : undefined}
                        aria-controls={menuOpen ? mobileMenuId : undefined}
                        onClick={handleMenuOpen}
                        sx={{ color: 'white', minWidth: 44, minHeight: 44 }}
                    >
                        <MenuIcon />
                    </IconButton>
                    <Menu
                        id={mobileMenuId}
                        anchorEl={anchorEl}
                        open={menuOpen}
                        onClose={handleMenuClose}
                        TransitionProps={{ onExited: handleMenuExited }}
                        disableScrollLock
                        sx={{
                            mt: 1,
                            '& .MuiPaper-root': {
                                backgroundColor: 'rgba(9,7,55,0.96)',
                                color: 'white',
                                border: '1px solid rgba(255,255,255,0.14)',
                            },
                        }}
                    >
                        {navItems.map((item) => (
                            <MenuItem
                                key={item.label}
                                component="a"
                                href={item.external ? item.href : `#${item.id}`}
                                target={item.external ? '_blank' : undefined}
                                rel={item.external ? 'noopener noreferrer' : undefined}
                                selected={Boolean(item.id) && item.id === activeId}
                                aria-current={item.id && item.id === activeId ? 'location' : undefined}
                                sx={{
                                    minHeight: 44,
                                    '&.Mui-selected, &.Mui-selected:hover': {
                                        backgroundColor: 'rgba(255,184,77,0.12)',
                                        color: '#FFB84D',
                                    },
                                }}
                                onClick={(event) => {
                                    if (isModifiedClick(event)) {
                                        return;
                                    }
                                    if (item.external) {
                                        handleMenuClose();
                                        return;
                                    }
                                    handleMobileSectionClick(event, item.id);
                                }}
                            >
                                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75 }}>
                                    <Typography component="span">{item.label}</Typography>
                                    {item.external && <OpenInNewIcon sx={{ fontSize: '0.9rem' }} />}
                                </Box>
                            </MenuItem>
                        ))}
                    </Menu>
                </Box>
            ) : (
                <Box className="nav-links" sx={{ pointerEvents: 'auto' }}>
                    {navItems.map((item) =>
                        item.external ? (
                            <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className="nav-link">
                                <Typography className="nav" component="span" sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                                    {item.label}
                                    <OpenInNewIcon sx={{ fontSize: '0.9rem' }} />
                                </Typography>
                            </a>
                        ) : (
                            <Box
                                key={item.label}
                                component="a"
                                href={`#${item.id}`}
                                onClick={(event) => handleSectionClick(event, item.id)}
                                aria-current={item.id === activeId ? 'location' : undefined}
                                className="nav-link"
                            >
                                <Typography className="nav" component="span">{item.label}</Typography>
                            </Box>
                        )
                    )}
                </Box>
            )}
        </Nav>
    );
};

export default NavBar;
