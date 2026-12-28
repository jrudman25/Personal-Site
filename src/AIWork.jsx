import React from 'react';
import Box from '@mui/material/Box';
import MuiLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';

const AIWork = ({ headingSx, bodySx }) => (
    <Box>
        <Typography
            component="h3"
            sx={headingSx}
        >
            How I work with AI
        </Typography>
        <Typography sx={{ ...bodySx, mb: 1.25 }}>
            I build AI features people can check. That means citing sources, explaining recommendations, and planning for what happens when retrieval fails.
        </Typography>
        <Typography sx={bodySx}>
            In my own workflow, I write{' '}
            <MuiLink
                href="https://github.com/jrudman25/Agent-Skills"
                target="_blank"
                rel="noopener noreferrer"
                underline="always"
                sx={{
                    color: '#FFB84D',
                    fontWeight: 700,
                    textUnderlineOffset: '3px',
                    '&:focus-visible': { outline: '2px solid #FFB84D', outlineOffset: '3px' },
                }}
            >
                rules and skills for coding agents
            </MuiLink>
            {' '}to make code reviews and documentation checks repeatable. I check the results against the code and tests.
        </Typography>
    </Box>
);

export default AIWork;
