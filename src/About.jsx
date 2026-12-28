import React from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AIWork from './AIWork';

const headingSx = {
    color: 'white',
    fontWeight: 700,
    fontSize: '1.3rem',
    lineHeight: 1.3,
    mb: 1,
    display: 'flex',
    alignItems: 'center',
    gap: 1,
    '&::before': {
        content: '""',
        width: 22,
        height: 2,
        backgroundColor: '#FFB84D',
        flex: '0 0 auto',
    },
};

const bodySx = {
    color: 'rgba(255,255,255,0.82)',
    lineHeight: 1.6,
    fontSize: '0.94rem',
};

const About = () => (
    <>
        <Typography
            id="about-heading"
            component="h2"
            variant="h3"
            sx={{
                color: 'white',
                fontWeight: 700,
                letterSpacing: '-0.04em',
                fontSize: { xs: '2rem', md: '2.65rem' },
                lineHeight: 1.12,
                textAlign: 'left',
                mb: { xs: 2, md: 2.5 },
            }}
        >
            About me
        </Typography>
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
                gap: { xs: 2.5, md: 4 },
            }}
        >
            <Box>
                <Typography component="h3" sx={headingSx}>
                    Building and teaching
                </Typography>
                <Typography sx={{ ...bodySx, mb: 1.25 }}>
                    I like working directly with the people who use what I build. My background in human-computer interaction shapes the questions I ask: What are they trying to do? Where do they get stuck?
                </Typography>
                <Typography sx={bodySx}>
                    At Code Ninjas, I teach about 50 students a week to program. Explaining a bug in plain language is often how I find the fix.
                </Typography>
            </Box>
            <AIWork headingSx={headingSx} bodySx={bodySx} />
            <Box>
                <Typography component="h3" sx={headingSx}>
                    Owning the whole thing
                </Typography>
                <Typography sx={{ ...bodySx, mb: 1.25 }}>
                    I'm strongest across the full stack. On my own projects I handle the data model, API, interface, tests, and deployment.
                </Typography>
                <Typography sx={{ ...bodySx, mb: 1.25 }}>
                    I also run a Linux cloud server with containerized services, monitoring and alerts, and daily backups copied to a second machine.
                </Typography>
                <Typography sx={bodySx}>
                    I document how it is set up, so a fix never depends on memory.
                </Typography>
            </Box>
        </Box>
    </>
);

export default About;
