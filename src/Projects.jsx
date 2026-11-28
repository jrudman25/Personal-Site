/**
 * Projects.jsx
 * A featured card row plus an expandable index of secondary projects.
 * @version 2026.10.21
 */
import React, { useState } from 'react';
import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Collapse from '@mui/material/Collapse';
import MuiLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';
import useMediaQuery from '@mui/material/useMediaQuery';
import Launch from '@mui/icons-material/Launch';
import GitHub from '@mui/icons-material/GitHub';
import ExpandMore from '@mui/icons-material/ExpandMore';
import livePulsePreview from './img/livepulse-preview.webp';
import guidepostPreview from './img/guidepost-preview.webp';
import proofstackPreview from './img/proofstack-preview.webp';

const Card = styled(Box)({
    borderRadius: '28px',
    overflow: 'hidden',
    position: 'relative',
    display: 'flex',
    flexDirection: 'column',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.035) 100%)',
    border: '1px solid rgba(255,255,255,0.12)',
    transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
    '&:hover': {
        boxShadow: '0 18px 42px rgba(0,0,0,0.28)',
        borderColor: 'rgba(255,255,255,0.28)',
    },
    '@media (prefers-reduced-motion: reduce)': {
        transition: 'none',
    },
});

const Visual = styled(Box)({
    position: 'relative',
    padding: '1.25rem',
    overflow: 'hidden',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'flex-start',
});

const Glow = styled('div')({
    position: 'absolute',
    inset: 0,
    pointerEvents: 'none',
    opacity: 0.95,
});

const Overlay = styled('div')({
    width: '100%',
    color: 'white',
    display: 'flex',
    flexDirection: 'column',
    padding: '1.5rem',
    boxSizing: 'border-box',
    flexGrow: 1,
});

const LinkButton = styled('a')({
    padding: '7px 14px',
    border: '1px solid rgba(255,255,255,0.18)',
    color: 'rgba(255,255,255,0.88)',
    borderRadius: '999px',
    textDecoration: 'none',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.85rem',
    fontWeight: 700,
    '&:hover': {
        backgroundColor: 'rgba(255,255,255,0.12)',
        color: 'white',
        borderColor: 'rgba(255,255,255,0.42)',
    },
    '&:focus-visible': {
        outline: '2px solid #FFB84D',
        outlineOffset: '2px',
    },
});

const DetailsButton = styled('button')({
    padding: '7px 14px',
    border: '1px solid rgba(255,255,255,0.18)',
    color: 'rgba(255,255,255,0.88)',
    borderRadius: '999px',
    background: 'transparent',
    fontFamily: 'inherit',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    fontSize: '0.85rem',
    fontWeight: 700,
    '&:hover': {
        backgroundColor: 'rgba(255,255,255,0.12)',
        color: 'white',
        borderColor: 'rgba(255,255,255,0.42)',
    },
    '&:focus-visible': {
        outline: '2px solid #FFB84D',
        outlineOffset: '2px',
    },
});

const RowCard = styled(Box)({
    borderRadius: '20px',
    border: '1px solid rgba(255,255,255,0.12)',
    background: 'linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)',
    padding: '1.1rem 1.25rem',
    color: 'white',
    transition: 'border-color 0.25s ease, background-color 0.25s ease',
    '&:hover': {
        borderColor: 'rgba(255,255,255,0.28)',
        backgroundColor: 'rgba(255,255,255,0.03)',
    },
});

const microLabel = {
    fontSize: '0.72rem',
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
    color: 'rgba(255,255,255,0.54)',
    fontWeight: 800,
};

const featuredProjects = [
    {
        title: 'LivePulse',
        technologies: ['Go', 'Next.js', 'TypeScript', 'WebSockets', 'Neon', 'Upstash Redis', 'Clerk', 'Ticketmaster API', 'Northflank'],
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        glow: 'linear-gradient(135deg, rgba(80,181,255,0.55) 0%, rgba(116,88,255,0.35) 100%)',
        features: 'JWT-authenticated WebSocket rooms, Redis TTL chat history, event ingestion',
        outcome: 'Real-time event chat',
        summary: 'A live-event chat platform: find an event through Ticketmaster-powered discovery, then join an authenticated room to talk with other fans in real time.',
        standout: 'Go WebSocket hubs manage room connections with Clerk JWT auth, while Redis TTLs keep chat history temporary and Neon stores ingested event data.',
        link: 'https://livepulse-hq.vercel.app/',
        repo: 'https://github.com/jrudman25/LivePulse',
        image: livePulsePreview,
        imageWidth: 960,
        imageHeight: 596,
    },
    {
        title: 'Guidepost',
        technologies: ['Next.js', 'TypeScript', 'Gemini API', 'SerpAPI', 'Supabase', 'Recharts', 'Vercel Cron', 'Vitest'],
        background: 'linear-gradient(135deg, #0d1b2a 0%, #1b263b 50%, #415a77 100%)',
        glow: 'linear-gradient(135deg, rgba(117,220,255,0.45) 0%, rgba(255,255,255,0.14) 100%)',
        features: 'Resume parsing, batch AI scoring, cron search, analytics dashboard',
        outcome: 'Job-search operating system',
        summary: 'An AI job search manager that parses your resume, discovers listings, scores fit, and tracks applications in one dashboard, with a one-click guest demo.',
        standout: 'Runs as an automated pipeline: scheduled SerpAPI discovery, Gemini batch scoring, Supabase RLS persistence, pipeline logs, and database backups.',
        link: 'https://guidepost-ai.vercel.app/',
        repo: 'https://github.com/jrudman25/guidepost',
        image: guidepostPreview,
        imageWidth: 960,
        imageHeight: 501,
    },
    {
        title: 'Proofstack',
        technologies: ['Next.js', 'TypeScript', 'Supabase', 'pgvector', 'Gemini API', 'GitHub OAuth', 'Upstash Redis', 'Tailwind CSS'],
        background: 'linear-gradient(135deg, #3c1f12 0%, #86198f 45%, #f97316 100%)',
        glow: 'linear-gradient(135deg, rgba(134,25,143,0.42) 0%, rgba(255,184,77,0.32) 100%)',
        features: 'Repository sync, portfolio interview briefings, owner-edited briefs, public profile chat with citations',
        outcome: 'GitHub portfolio, explained',
        summary: 'A GitHub portfolio tool that turns repository history into interview briefings, owner-curated project briefs, and cited RAG Q&A.',
        standout: 'Combines GitHub OAuth sync, dependency-based stack detection, pgvector embeddings, hybrid RAG chat with enforced citations, and public portfolio profiles.',
        link: 'https://getproofstack.vercel.app/',
        repo: 'https://github.com/jrudman25/Proofstack',
        profileLink: 'https://getproofstack.vercel.app/u/jrudman25',
        profileLinkLabel: "View Jordan's live profile",
        image: proofstackPreview,
        imageWidth: 960,
        imageHeight: 540,
    },
];

const moreProjects = [
    {
        title: 'TuneTeaser',
        description: 'A "Name That Tune" style music game built around public Spotify playlists, custom mixes, premade genre and decade playlists, and private online multiplayer rooms.',
        technologies: ['React', 'TypeScript', 'Vite', 'Firebase', 'Cloud Functions', 'Spotify API', 'iTunes API', 'MUI'],
        features: 'Online multiplayer rooms, server-run solo rounds, real-time leaderboard, custom & premade playlists, fuzzy matching',
        outcome: 'Music trivia & multiplayer game',
        highlight: 'Solo and online multiplayer music guessing with server-run rounds and growing audio snippets.',
        standout: 'TuneTeaser pairs public Spotify playlist imports and custom mixes with iTunes audio previews, fuzzy title matching, and Firebase Cloud Functions that run rounds, timers, App Check, and leaderboard scoring server-side.',
        link: 'https://tuneteaser.web.app/',
        repo: 'https://github.com/jrudman25/TuneTeaser',
    },
    {
        title: 'WeatherNow',
        description: 'A multi-framework frontend playground implementing the same live weather app across 13 frameworks so bundle size, build time, lines of code, and throttled render timings can be compared side by side.',
        technologies: ['React', 'Next.js', 'Svelte', 'Vue', 'Angular', 'Solid', 'Astro', 'Qwik', 'Lit', 'Preact', 'Ember', 'Alpine.js', 'Vite', 'Firebase'],
        features: '13 framework implementations, shared weather contract & CSS, live bundle/LOC/FCP comparison dashboard',
        outcome: '13-framework benchmark playground',
        highlight: 'The same live weather app built 13 ways to compare framework ergonomics and runtime performance.',
        standout: 'Every stack shares one framework-agnostic data and styling contract while compiling into a single Firebase Hosting comparison site with measured bundle sizes, dependency counts, build times, and Chrome FCP metrics.',
        link: 'https://weathernow-fab1e.web.app/',
        repo: 'https://github.com/jrudman25/WeatherNow',
    },
    {
        title: 'BestInSlot',
        description: 'A client-side Minecraft mod for Forge 1.12.2 and NeoForge 1.21.1 that lets players browse and sort every weapon, tool, and armor piece in their modpack.',
        technologies: ['Java', 'Gradle', 'NeoForge', 'Forge', 'Multi-loader builds'],
        features: 'In-game item browser, stat sorting, modded-item fallbacks, dual JAR releases',
        outcome: 'In-game gear comparison',
        highlight: 'Rank every weapon, tool, and armor piece in a modpack.',
        standout: 'BestInSlot ships one shared Java module across two incompatible loader and JDK targets: NeoForge 1.21.1 on Java 21 and Forge 1.12.2 on Java 8. Attribute, mining-speed, and use-action fallbacks keep modded items sorting correctly.',
        link: 'https://github.com/jrudman25/BestInSlot/releases',
        linkLabel: 'Download',
        repo: 'https://github.com/jrudman25/BestInSlot',
    },
    {
        title: 'PixLog',
        description: 'A collaborative, mobile-first photo timeline app with invites, real-time comments, EXIF sorting, thumbnails, and location enrichment.',
        technologies: ['Next.js', 'TypeScript', 'Supabase', 'Realtime', 'Storage', 'exifr', 'Nominatim', 'PWA'],
        features: 'Shared timelines, real-time comments, EXIF sorting, WebP thumbnails',
        outcome: 'Shared memory timeline',
        highlight: 'Shared photo timelines that make memories easy to revisit.',
        standout: 'PixLog is more than a gallery. It combines Supabase Auth, Storage, Realtime subscriptions, EXIF parsing, Canvas-generated WebP thumbnails, and reverse geocoding so photos organize themselves into shared timelines.',
        link: 'https://pix-log.vercel.app/',
        repo: 'https://github.com/jrudman25/PixLog',
    },
    {
        title: 'ScoreSeeker',
        description: 'A sports statistics site for searching teams, viewing schedules, and playing dynamic audio based on match outcomes.',
        technologies: ['Next.js', 'React', 'TheSportsDB API', 'Tone.js', 'MUI', 'ISR', 'Netlify', 'Jest'],
        features: 'Server-rendered team pages with ISR, local 18k-team search fallback, off-season schedule views, outcome-based audio',
        outcome: 'Sports data exploration',
        highlight: 'Sports stats browsing with dynamic audio feedback.',
        standout: 'ScoreSeeker proxies TheSportsDB through server-only Next.js routes, serves incremental static team pages with a bundled local search fallback, and synthesizes Tone.js audio from match outcomes.',
        link: 'https://scoreseeker.netlify.app/',
        repo: 'https://github.com/jrudman25/ScoreSeeker',
    },
    {
        title: 'AlgoVis',
        description: 'An interactive visualization tool for sorting algorithms, built with modern tooling and smooth animations.',
        technologies: ['React', 'TypeScript', 'Vite', 'HeroUI', 'Tailwind CSS', 'TanStack Router', 'Vitest', 'Cloudflare Pages'],
        features: '5 sorting algorithms (bubble, insertion, merge, quick, selection), speed controls, Web Audio pitch tones',
        outcome: 'Algorithm visualization',
        highlight: 'Sorting algorithms made clearer through motion and interaction.',
        standout: 'AlgoVis visualizes bubble, insertion, merge, quick, and selection sort with animated comparisons and optional Web Audio tones, built with Vite, HeroUI, TanStack Router, and Vitest on Cloudflare Pages.',
        link: 'https://algovis.pages.dev/',
        repo: 'https://github.com/jrudman25/AlgoVis',
    },

];

const FeaturedCard = ({ project, open, onToggle, reducedMotion }) => {
    const detailsId = `project-details-${project.title.toLowerCase()}`;
    const visibleTechnologies = project.technologies.slice(0, 4);
    const extraTechnologies = project.technologies.slice(4);

    return (
        <Card sx={{ gridColumn: { xs: 'span 1', md: 'span 4' } }}>
            <Visual sx={{ height: 168, background: project.image ? 'transparent' : project.background, p: '1.25rem' }}>
                {project.image ? (
                    <>
                        <Box
                            component="img"
                            src={project.image}
                            alt={`${project.title} preview`}
                            width={project.imageWidth}
                            height={project.imageHeight}
                            loading="lazy"
                            decoding="async"
                            sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center', display: 'block' }}
                        />
                        <Box
                            sx={{
                                position: 'absolute',
                                inset: 0,
                                zIndex: 1,
                                background: 'linear-gradient(180deg, rgba(3,0,61,0.58) 0%, rgba(3,0,61,0.12) 45%, rgba(3,0,61,0.52) 100%)',
                                pointerEvents: 'none',
                            }}
                        />
                    </>
                ) : (
                    <Glow style={{ background: project.glow }} />
                )}
            </Visual>
            <Overlay>
                <Typography component="h3" variant="h5" sx={{ fontWeight: 700, mb: 0.5 }}>
                    {project.title}
                </Typography>
                <Typography sx={{ color: '#FFB84D', fontSize: '0.76rem', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 800, mb: 1 }}>
                    {project.outcome}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.95rem', lineHeight: 1.55, mb: 1.5 }}>
                    {project.summary}
                </Typography>
                <Typography sx={{ ...microLabel, mb: 0.45 }}>
                    Why it stands out
                </Typography>
                <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.86)', lineHeight: 1.6, mb: 1.5 }}>
                    {project.standout}
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '6px', mb: 1.5, alignContent: 'flex-start' }}>
                    {visibleTechnologies.map((tech) => (
                        <Chip
                            key={tech}
                            label={tech}
                            size="small"
                            variant="outlined"
                            sx={{
                                borderColor: 'rgba(255,255,255,0.4)',
                                color: 'rgba(255,255,255,0.9)',
                                fontSize: '0.7rem',
                                height: '24px',
                            }}
                        />
                    ))}
                    {extraTechnologies.length > 0 && !open && (
                        <Chip
                            label={`+${extraTechnologies.length}`}
                            aria-label={`${extraTechnologies.length} more technologies, shown in details`}
                            size="small"
                            variant="outlined"
                            sx={{
                                borderColor: 'rgba(255,255,255,0.4)',
                                color: 'rgba(255,255,255,0.9)',
                                fontSize: '0.7rem',
                                height: '24px',
                            }}
                        />
                    )}
                    {extraTechnologies.length > 0 && (
                        <Collapse in={open} timeout={reducedMotion ? 0 : 'auto'} sx={{ width: '100%' }}>
                            <Box
                                id={`${detailsId}-tech`}
                                sx={{ display: 'flex', flexWrap: 'wrap', gap: '6px', mt: '6px' }}
                            >
                                {extraTechnologies.map((tech) => (
                                    <Chip
                                        key={tech}
                                        label={tech}
                                        size="small"
                                        variant="outlined"
                                        sx={{
                                            borderColor: 'rgba(255,255,255,0.4)',
                                            color: 'rgba(255,255,255,0.9)',
                                            fontSize: '0.7rem',
                                            height: '24px',
                                        }}
                                    />
                                ))}
                            </Box>
                        </Collapse>
                    )}
                </Box>
                <Box sx={{ display: 'flex', gap: 1.5, flexWrap: 'wrap', mt: 'auto', pt: 1 }}>
                    {project.link && (
                        <LinkButton href={project.link} target="_blank" rel="noopener noreferrer">
                            <Launch sx={{ fontSize: 16 }} /> {project.linkLabel || 'Live'}
                        </LinkButton>
                    )}
                    {project.repo && (
                        <LinkButton href={project.repo} target="_blank" rel="noopener noreferrer">
                            <GitHub sx={{ fontSize: 16 }} /> Repo
                        </LinkButton>
                    )}
                    <DetailsButton onClick={onToggle} aria-expanded={open} aria-controls={`${detailsId} ${detailsId}-tech`}>
                        Details
                        <ExpandMore sx={{ fontSize: 18, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }} />
                    </DetailsButton>
                </Box>
                {project.profileLink && (
                    <Typography sx={{ mt: 1, fontSize: '0.78rem' }}>
                        <MuiLink
                            href={project.profileLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            underline="hover"
                            sx={{ color: '#FFB84D', fontWeight: 700 }}
                        >
                            {project.profileLinkLabel}
                        </MuiLink>
                    </Typography>
                )}
                <Collapse in={open} timeout={reducedMotion ? 0 : 'auto'}>
                    <Box
                        id={detailsId}
                        sx={{
                            mt: 1.5,
                            pt: 1.5,
                            borderTop: '1px solid rgba(255,255,255,0.1)',
                        }}
                    >
                        <Typography sx={{ ...microLabel, mb: 0.45 }}>
                            Key features
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.55 }}>
                            {project.features}
                        </Typography>
                    </Box>
                </Collapse>
            </Overlay>
        </Card>
    );
};

const ProjectRow = ({ project, open, onToggle, reducedMotion }) => {
    const detailsId = `project-details-${project.title.toLowerCase()}`;
    return (
        <RowCard>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 2, flexWrap: 'wrap' }}>
                <Box sx={{ minWidth: 0 }}>
                    <Typography component="h3" sx={{ fontWeight: 700, fontSize: '1.05rem', lineHeight: 1.3, color: 'white' }}>
                        {project.title}
                    </Typography>
                    <Typography sx={{ color: '#FFB84D', fontSize: '0.72rem', letterSpacing: '0.14em', textTransform: 'uppercase', fontWeight: 800, mt: 0.25 }}>
                        {project.outcome}
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 1, alignItems: 'center', flexWrap: 'wrap' }}>
                    {project.link && (
                        <LinkButton href={project.link} target="_blank" rel="noopener noreferrer">
                            <Launch sx={{ fontSize: 16 }} /> {project.linkLabel || 'Live'}
                        </LinkButton>
                    )}
                    {project.repo && (
                        <LinkButton href={project.repo} target="_blank" rel="noopener noreferrer">
                            <GitHub sx={{ fontSize: 16 }} /> Repo
                        </LinkButton>
                    )}
                    <DetailsButton onClick={onToggle} aria-expanded={open} aria-controls={detailsId}>
                        Details
                        <ExpandMore sx={{ fontSize: 18, transform: open ? 'rotate(180deg)' : 'none', transition: 'transform 0.25s ease' }} />
                    </DetailsButton>
                </Box>
            </Box>
            <Typography
                variant="body2"
                sx={{
                    color: 'rgba(255,255,255,0.78)',
                    lineHeight: 1.55,
                    mt: 0.75,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                }}
            >
                {project.highlight}
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: '6px', mt: 1 }}>
                {project.technologies.map((tech) => (
                    <Chip
                        key={tech}
                        label={tech}
                        size="small"
                        variant="outlined"
                        sx={{
                            borderColor: 'rgba(255,255,255,0.4)',
                            color: 'rgba(255,255,255,0.9)',
                            fontSize: '0.7rem',
                            height: '24px',
                        }}
                    />
                ))}
            </Box>
            <Collapse in={open} timeout={reducedMotion ? 0 : 'auto'}>
                <Box
                    id={detailsId}
                    sx={{
                        mt: 1.5,
                        pt: 1.5,
                        borderTop: '1px solid rgba(255,255,255,0.1)',
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                        gap: 2,
                    }}
                >
                    <Box sx={{ gridColumn: '1 / -1' }}>
                        <Typography sx={{ ...microLabel, mb: 0.45 }}>
                            Description
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.55 }}>
                            {project.description}
                        </Typography>
                    </Box>
                    <Box>
                        <Typography sx={{ ...microLabel, mb: 0.45 }}>
                            Key features
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.78)', lineHeight: 1.55 }}>
                            {project.features}
                        </Typography>
                    </Box>
                    <Box>
                        <Typography sx={{ ...microLabel, color: 'rgba(255,255,255,0.58)', mb: 0.45 }}>
                            Why it stands out
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.86)', lineHeight: 1.6 }}>
                            {project.standout}
                        </Typography>
                    </Box>
                </Box>
            </Collapse>
        </RowCard>
    );
};

const Projects = () => {
    const [expanded, setExpanded] = useState({});
    const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

    return (
        <>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(12, 1fr)' },
                    gap: 3,
                    width: '100%',
                    maxWidth: '1180px',
                    margin: '0 auto',
                    px: { xs: 2, md: 6 },
                    boxSizing: 'border-box',
                }}
            >
                {featuredProjects.map((project) => (
                    <FeaturedCard
                        key={project.title}
                        project={project}
                        open={Boolean(expanded[project.title])}
                        onToggle={() => setExpanded((prev) => ({ ...prev, [project.title]: !prev[project.title] }))}
                        reducedMotion={reducedMotion}
                    />
                ))}
            </Box>
            <Box sx={{ width: '100%', maxWidth: '1180px', margin: '0 auto', px: { xs: 2, md: 6 }, boxSizing: 'border-box', mt: 4 }}>
                <Typography component="p" sx={{ ...microLabel, color: 'rgba(255,255,255,0.64)', fontSize: '0.8rem', mb: 1.5 }}>
                    More projects
                </Typography>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {moreProjects.map((project) => (
                        <ProjectRow
                            key={project.title}
                            project={project}
                            open={Boolean(expanded[project.title])}
                            onToggle={() => setExpanded((prev) => ({ ...prev, [project.title]: !prev[project.title] }))}
                            reducedMotion={reducedMotion}
                        />
                    ))}
                </Box>
            </Box>
        </>
    );
};

export default Projects;
