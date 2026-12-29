/**
 * Home.jsx
 * The main single-page layout: Hero, Projects, About, Skills, and Contact sections.
 * @version 2026.12.28
 */
import React, { useState, useEffect } from 'react';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import useMediaQuery from '@mui/material/useMediaQuery';
import ArrowForward from '@mui/icons-material/ArrowForward';
import LocationOn from '@mui/icons-material/LocationOn';
import School from '@mui/icons-material/School';
import Work from '@mui/icons-material/WorkTwoTone';
import GitHub from '@mui/icons-material/GitHub';
import Description from '@mui/icons-material/Description';
import Email from '@mui/icons-material/Email';
import Projects from './Projects';
import SimpleModeSwitch from './SimpleModeSwitch';
import About from './About';
import Contact from './Contact';
import Skills from './Skills';
import AnimatedBox from './AnimatedBox';
import Loading from './Loading';
import DrawnSignature from './DrawnSignature';
import SignHere from './SignHere';
import self from './img/myself.webp';
import scrollToSection from './scrollToSection';
import visuallyHiddenSx from './visuallyHiddenSx';
import { loadSignature } from './signatureStrokes';

const credentials = [
    { label: 'Seattle, WA', icon: LocationOn },
    { label: 'BS Computer Science + HCI minor, Virginia Tech', icon: School },
    { label: 'Open to software engineering roles', icon: Work },
];

const languages = ['Hello', 'Hola', 'Bonjour', 'こんにちは', '안녕하세요', 'Ciao', '你好', 'привет'];

const actionSx = {
    minHeight: 44,
    height: 44,
    boxSizing: 'border-box',
    minWidth: 0,
    px: { xs: 1.2, md: 1.75 },
    py: 0.5,
    borderRadius: '999px',
    fontWeight: 700,
    fontSize: { xs: '0.82rem', md: '0.92rem' },
    textTransform: 'none',
    whiteSpace: 'nowrap',
    lineHeight: 1.2,
    textAlign: 'center',
    width: '100%',
    '@media (min-width:1024px)': {
        width: 'auto',
    },
};

const outlinedActionSx = {
    ...actionSx,
    color: 'white',
    borderColor: 'rgba(255,255,255,0.24)',
    '&:hover': {
        borderColor: 'rgba(255,255,255,0.7)',
        backgroundColor: 'rgba(255,255,255,0.08)',
    },
};

const sectionFocusSx = {
    '&:focus-visible': {
        outline: '2px solid rgba(255,184,77,0.78)',
        outlineOffset: '-8px',
        borderRadius: '12px',
    },
};

const projectHeadingSx = {
    color: 'white',
    fontWeight: 700,
    letterSpacing: '-0.04em',
    fontSize: { xs: '2rem', md: '2.8rem' },
    lineHeight: 1.12,
    textAlign: 'left',
};

const projectHeaderSx = {
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 1.25,
    mb: { xs: 2, md: 2.5 },
    borderTop: '1px solid rgba(255,255,255,0.16)',
    pt: { xs: 2, md: 2.5 },
    position: 'relative',
    '&::before': {
        content: '""',
        position: 'absolute',
        top: -1,
        left: 0,
        width: 56,
        height: 2,
        backgroundColor: '#FFB84D',
    },
};

const Home = () => {
    const prefersReducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const [displayedGreeting, setDisplayedGreeting] = useState('');
    const [signatureOpen, setSignatureOpen] = useState(false);
    const [signatureDialogInstance, setSignatureDialogInstance] = useState(0);
    const [visitorSignature, setVisitorSignature] = useState(() => loadSignature());
    const [visitorReplayKey, setVisitorReplayKey] = useState(0);
    const greetingText = prefersReducedMotion ? languages[0] : displayedGreeting;
    const [simpleMode, setSimpleMode] = useState(false);
    const showWorkArrow = useMediaQuery('(min-width:600px)');

    const openSignatureDialog = () => {
        setSignatureDialogInstance((instance) => instance + 1);
        setSignatureOpen(true);
    };

    useEffect(() => {
        if (prefersReducedMotion) {
            return undefined;
        }

        let timeoutId;
        let languageIndex = 0;

        function typeGreeting(characterIndex) {
            const word = languages[languageIndex];
            if (characterIndex < word.length) {
                setDisplayedGreeting(word.slice(0, characterIndex + 1));
                timeoutId = setTimeout(() => typeGreeting(characterIndex + 1), 120);
                return;
            }
            timeoutId = setTimeout(() => {
                setDisplayedGreeting('');
                languageIndex = (languageIndex + 1) % languages.length;
                typeGreeting(0);
            }, 1800);
        }

        timeoutId = setTimeout(() => typeGreeting(0), 120);

        return () => clearTimeout(timeoutId);
    }, [prefersReducedMotion]);

    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                width: '100%',
                overflow: 'hidden',
            }}
        >
            {/* ─── HERO ─── */}
            <AnimatedBox
                id="hero"
                sx={{
                    position: 'relative',
                    width: '100%',
                    maxWidth: '1180px',
                    mx: 'auto',
                    px: { xs: 2, md: 6 },
                    pt: { xs: 0.5, md: 1 },
                    pb: { xs: 1.5, md: 3 },
                    boxSizing: 'border-box',
                    animation: 'none',
                }}
            >
                <Box
                    sx={{
                        position: 'absolute',
                        width: { xs: 200, md: 340 },
                        height: { xs: 200, md: 340 },
                        right: { xs: '-100px', md: '6%' },
                        top: 0,
                        borderRadius: '50%',
                        background: 'radial-gradient(circle, rgba(255,184,77,0.14) 0%, rgba(255,184,77,0.04) 45%, transparent 70%)',
                        filter: 'blur(4px)',
                        pointerEvents: 'none',
                    }}
                />
                <Box
                    sx={{
                        display: 'grid',
                        gridTemplateAreas: {
                            xs: '"copy copy" "credentials portrait"',
                            md: '"copy portrait" "credentials portrait"',
                        },
                        gridTemplateColumns: {
                            xs: 'minmax(0,1fr) 124px',
                            md: 'minmax(0, 1fr) clamp(260px, 29vw, 350px)',
                        },
                        columnGap: { xs: 1.5, md: 4 },
                        rowGap: { xs: 1.5, md: 2 },
                        alignItems: 'center',
                        width: '100%',
                        maxWidth: '1180px',
                        mx: 'auto',
                        position: 'relative',
                        zIndex: 1,
                    }}
                >
                    <Box sx={{ gridArea: 'copy', minWidth: 0, alignSelf: 'end' }}>
                        <Typography
                            component="p"
                            sx={{
                                color: '#FFB84D',
                                fontSize: { xs: '0.72rem', sm: '0.78rem', md: '0.82rem' },
                                fontWeight: 800,
                                letterSpacing: { xs: '0.13em', sm: '0.18em', md: '0.2em' },
                                textTransform: 'uppercase',
                                mb: 1,
                                minHeight: '1.35rem',
                            }}
                        >
                            <Box component="span" sx={visuallyHiddenSx}>Hello, I'm Jordan</Box>
                            <Box
                                component="span"
                                aria-hidden="true"
                                sx={{
                                    display: 'inline-grid',
                                    gridTemplateAreas: '"text"',
                                    textAlign: 'left',
                                    maxWidth: '100%',
                                    whiteSpace: 'nowrap',
                                    overflow: 'hidden',
                                }}
                            >
                                <Box component="span" sx={{ gridArea: 'text', visibility: 'hidden' }}>
                                    Bonjour, I'm Jordan
                                </Box>
                                <Box component="span" sx={{ gridArea: 'text' }}>
                                    {greetingText || '\u00A0'}, I'm Jordan
                                </Box>
                            </Box>
                        </Typography>
                        <Typography
                            variant="h1"
                            sx={{
                                color: 'white',
                                fontSize: { xs: '1.95rem', sm: '3rem', md: 'clamp(2.75rem, 4.7vw, 3.45rem)' },
                                fontWeight: 700,
                                letterSpacing: '-0.04em',
                                lineHeight: 1.04,
                                maxWidth: '720px',
                                textWrap: 'balance',
                                mb: { xs: 1.25, md: 1.75 },
                            }}
                        >
                            Software engineer
                        </Typography>
                        <Typography
                            sx={{
                                color: 'rgba(255,255,255,0.78)',
                                fontSize: { xs: '0.9rem', md: '1.04rem' },
                                lineHeight: { xs: 1.45, md: 1.55 },
                                maxWidth: '650px',
                                mb: { xs: 1.25, md: 1.5 },
                            }}
                        >
                            I build real-time and AI-assisted products with TypeScript, React, Go, and Postgres. My background in human-computer interaction shapes how I approach engineering.
                        </Typography>
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
                                gap: 1,
                                alignItems: 'center',
                                maxWidth: '420px',
                                '@media (min-width:1024px)': {
                                    display: 'flex',
                                    maxWidth: 'none',
                                    flexWrap: 'wrap',
                                },
                            }}
                        >
                            <Button
                                variant="contained"
                                href="#projects"
                                onClick={(event) => {
                                    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) {
                                        return;
                                    }
                                    event.preventDefault();
                                    scrollToSection('projects', prefersReducedMotion);
                                }}
                                endIcon={showWorkArrow ? <ArrowForward sx={{ fontSize: 18 }} /> : undefined}
                                sx={{
                                    ...actionSx,
                                    backgroundColor: '#FFB84D',
                                    color: '#120C02',
                                    fontWeight: 800,
                                    transition: 'transform 0.2s ease, background-color 0.2s ease',
                                    '&:hover': {
                                        backgroundColor: '#FFD18A',
                                        transform: 'translateY(-2px)',
                                    },
                                    '@media (prefers-reduced-motion: reduce)': {
                                        transition: 'none',
                                        '&:hover': { transform: 'none' },
                                    },
                                }}
                            >
                                View projects
                            </Button>
                            <Button
                                variant="outlined"
                                href="/Jordan-Rudman-Software-Engineer.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                                startIcon={<Description sx={{ fontSize: 18 }} />}
                                sx={outlinedActionSx}
                            >
                                Resume
                            </Button>
                            <Button
                                variant="outlined"
                                href="https://github.com/jrudman25"
                                target="_blank"
                                rel="noopener noreferrer"
                                startIcon={<GitHub sx={{ fontSize: 18 }} />}
                                sx={outlinedActionSx}
                            >
                                GitHub
                            </Button>
                            <Button
                                variant="outlined"
                                href="mailto:jrud25@outlook.com"
                                startIcon={<Email sx={{ fontSize: 18 }} />}
                                sx={outlinedActionSx}
                            >
                                Email
                            </Button>
                        </Box>
                    </Box>
                    <Box
                        sx={{
                            gridArea: 'credentials',
                            alignSelf: { xs: 'center', md: 'start' },
                            minWidth: 0,
                            display: 'flex',
                            flexDirection: { xs: 'column', md: 'row' },
                            flexWrap: 'wrap',
                            gap: { xs: 0.75, md: 2 },
                            color: 'rgba(255,255,255,0.76)',
                        }}
                    >
                        {credentials.map((item) => (
                            <Box key={item.label} sx={{ display: 'flex', alignItems: 'flex-start', gap: 0.65, minWidth: 0 }}>
                                {React.createElement(item.icon, {
                                    'aria-hidden': true,
                                    sx: { color: '#FFB84D', fontSize: 18, flex: '0 0 auto', mt: '1px' },
                                })}
                                <Typography sx={{ fontSize: { xs: '0.78rem', md: '0.88rem' }, lineHeight: 1.32, overflowWrap: 'anywhere' }}>
                                    {item.label}
                                </Typography>
                            </Box>
                        ))}
                    </Box>
                    <Box
                        sx={{
                            gridArea: 'portrait',
                            justifySelf: { xs: 'end', md: 'center' },
                            position: 'relative',
                            width: { xs: 116, md: 'min(100%, 330px)' },
                            border: '1px solid rgba(255,255,255,0.14)',
                            borderRadius: { xs: '18px', md: '30px' },
                            p: { xs: 0.25, md: 1.25 },
                            boxSizing: 'border-box',
                            background: 'linear-gradient(145deg, rgba(255,255,255,0.1), rgba(255,255,255,0.025))',
                            boxShadow: '0 28px 80px rgba(0,0,0,0.34)',
                            transform: { xs: 'none', md: 'rotate(2deg)' },
                        }}
                    >
                        <Loading
                            onReplay={() => setVisitorReplayKey((key) => key + 1)}
                            onSignatureClick={openSignatureDialog}
                        />
                        {visitorSignature && (
                            <Box
                                sx={{
                                    display: { xs: 'none', md: 'block' },
                                    position: 'absolute',
                                    width: '36%',
                                    left: '7%',
                                    bottom: '10%',
                                    zIndex: 3,
                                    pointerEvents: 'none',
                                }}
                            >
                                <DrawnSignature signature={visitorSignature} replayKey={visitorReplayKey} labelled />
                            </Box>
                        )}
                        <SignHere
                            open={signatureOpen}
                            onOpen={openSignatureDialog}
                            dialogInstance={signatureDialogInstance}
                            onClose={() => setSignatureOpen(false)}
                            signature={visitorSignature}
                            onSave={setVisitorSignature}
                            onRemove={() => setVisitorSignature(null)}
                        />
                        <Box
                            component="img"
                            src={self}
                            width={800}
                            height={917}
                            loading="eager"
                            alt="Jordan Rudman"
                            sx={{
                                width: '100%',
                                height: 'auto',
                                aspectRatio: '800 / 917',
                                display: 'block',
                                borderRadius: { xs: '14px', md: '22px' },
                                filter: 'saturate(0.92) contrast(1.04)',
                                position: 'relative',
                                zIndex: 1,
                            }}
                        />
                    </Box>
                </Box>
            </AnimatedBox>

            {/* ─── PROJECTS ─── */}
            <Box
                id="projects"
                tabIndex={-1}
                aria-labelledby="projects-heading"
                sx={{ width: '100%', scrollMarginTop: '96px', mb: { xs: 4, md: 5 }, ...sectionFocusSx }}
            >
                <AnimatedBox sx={{ maxWidth: '1180px', mx: 'auto', px: { xs: 2, md: 6 }, boxSizing: 'border-box' }}>
                    <Box sx={projectHeaderSx}>
                        <Typography id="projects-heading" component="h2" variant="h3" sx={projectHeadingSx}>
                            Selected work
                        </Typography>
                        <SimpleModeSwitch checked={simpleMode} onChange={setSimpleMode} />
                    </Box>
                </AnimatedBox>
                <Projects simple={simpleMode} />
            </Box>

            {/* ─── ABOUT ─── */}
            <Box
                id="about"
                tabIndex={-1}
                aria-labelledby="about-heading"
                sx={{
                    width: '100%',
                    maxWidth: '1180px',
                    margin: { xs: '0 auto 3.5rem auto', md: '0 auto 4.5rem auto' },
                    px: { xs: 2, md: 6 },
                    boxSizing: 'border-box',
                    scrollMarginTop: '96px',
                    ...sectionFocusSx,
                }}
            >
                <AnimatedBox>
                    <About />
                </AnimatedBox>
            </Box>

            {/* ─── SKILLS ─── */}
            <Box
                id="skills"
                tabIndex={-1}
                aria-labelledby="skills-heading"
                sx={{ width: '100%', scrollMarginTop: '96px', mb: { xs: 4, md: 5 }, ...sectionFocusSx }}
            >
                <Skills />
            </Box>

            {/* ─── CONTACT ─── */}
            <Box
                id="contact"
                tabIndex={-1}
                aria-labelledby="contact-heading"
                sx={{ width: '100%', mb: 3, px: { xs: 2, md: 6 }, boxSizing: 'border-box', scrollMarginTop: '96px', ...sectionFocusSx }}
            >
                <Contact />
            </Box>
        </Box>
    );
};

export default Home;
