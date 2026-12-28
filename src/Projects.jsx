/**
 * Projects.jsx
 * Featured project cards and a compact index of secondary projects.
 * @version 2026.12.23
 */
import React, { useId, useState } from 'react';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import MuiLink from '@mui/material/Link';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import Launch from '@mui/icons-material/Launch';
import GitHub from '@mui/icons-material/GitHub';
import Close from '@mui/icons-material/Close';
import ExpandMore from '@mui/icons-material/ExpandMore';
import ProjectDoodle from './ProjectDoodle';
import { featuredProjects, moreProjects } from './projectData';

const linkIcon = (type) => (type === 'source' ? GitHub : Launch);

const projectLinkSx = (primary) => ({
    height: 44,
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '6px',
    px: 1.35,
    py: 0.5,
    borderRadius: '999px',
    border: primary ? '1px solid rgba(255,184,77,0.78)' : '1px solid rgba(255,255,255,0.16)',
    backgroundColor: primary ? 'rgba(255,184,77,0.12)' : 'transparent',
    color: primary ? '#FFD18A' : 'rgba(255,255,255,0.84)',
    textDecoration: 'none',
    fontSize: '0.85rem',
    fontWeight: 750,
    lineHeight: 1.2,
    whiteSpace: 'nowrap',
    transition: 'border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease',
    '&:hover': {
        borderColor: primary ? '#FFB84D' : 'rgba(255,255,255,0.46)',
        backgroundColor: primary ? 'rgba(255,184,77,0.18)' : 'rgba(255,255,255,0.08)',
        color: primary ? '#FFE0AC' : 'white',
    },
    '&:focus-visible': {
        outline: '2px solid #FFB84D',
        outlineOffset: '2px',
    },
    '@media (prefers-reduced-motion: reduce)': {
        transition: 'none',
    },
});

const detailsButtonSx = {
    height: 44,
    boxSizing: 'border-box',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '5px',
    px: 1.25,
    py: 0.5,
    borderRadius: '999px',
    border: '1px solid transparent',
    background: 'transparent',
    color: 'rgba(255,255,255,0.72)',
    fontFamily: 'inherit',
    fontSize: '0.85rem',
    fontWeight: 750,
    lineHeight: 1.2,
    whiteSpace: 'nowrap',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease',
    '&:hover': {
        borderColor: 'rgba(255,255,255,0.18)',
        backgroundColor: 'rgba(255,255,255,0.07)',
        color: 'white',
    },
    '&:focus-visible': {
        outline: '2px solid #FFB84D',
        outlineOffset: '2px',
    },
    '@media (prefers-reduced-motion: reduce)': {
        transition: 'none',
    },
};

const evidenceListSx = {
    m: 0,
    mb: 1.1,
    p: 0,
    listStyle: 'none',
    display: 'grid',
    gap: 0.55,
    '& li': {
        position: 'relative',
        pl: 1.85,
        color: 'rgba(255,255,255,0.8)',
        fontSize: '0.88rem',
        lineHeight: 1.45,
    },
    '& li::before': {
        content: '""',
        position: 'absolute',
        left: 0,
        top: '0.55em',
        width: 7,
        height: 7,
        borderRadius: '50%',
        backgroundColor: '#FFB84D',
    },
};

const inlineEvidenceLinkSx = {
    color: '#FFB84D',
    fontWeight: 700,
    textUnderlineOffset: '3px',
    '&:focus-visible': {
        outline: '2px solid #FFB84D',
        outlineOffset: '3px',
    },
};

const ProjectLinks = ({ project }) => (
    <>
        {project.links.map((link, index) => {
            const Icon = linkIcon(link.type);
            return (
                <Box
                    key={link.href}
                    component="a"
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title}: ${link.label}`}
                    sx={projectLinkSx(link.type === 'live' && index === 0)}
                >
                    <Icon aria-hidden="true" sx={{ fontSize: 16 }} />
                    {link.label}
                </Box>
            );
        })}
    </>
);

const EvidenceText = ({ project, item }) => {
    if (typeof item === 'string') {
        return item;
    }

    return (
        <>
            {item.text}{' '}
            <MuiLink
                href={item.link.href}
                target="_blank"
                rel="noopener noreferrer"
                underline="always"
                aria-label={`${project.title}: ${item.link.label}`}
                sx={inlineEvidenceLinkSx}
            >
                {item.link.label}
            </MuiLink>
        </>
    );
};

const stackListSx = {
    m: 0,
    p: 0,
    listStyle: 'none',
    display: 'flex',
    flexWrap: 'wrap',
    gap: 0.6,
    '& li': {
        px: 0.9,
        py: 0.3,
        borderRadius: '6px',
        backgroundColor: 'rgba(150,165,255,0.16)',
        color: '#D3DAFF',
        fontSize: '0.82rem',
        fontWeight: 600,
        lineHeight: 1.4,
    },
};

const StackList = ({ project }) => (
    <Box component="ul" aria-label={`${project.title} stack`} sx={stackListSx}>
        {project.technologies.map((technology) => (
            <li key={technology}>{technology}</li>
        ))}
    </Box>
);

/* The normal copy stays in the grid cell while hidden, so cards keep their size when the mode changes. */
const SwappableCopy = ({ simple, simpleCopy, children }) => (
    <Box sx={{ display: 'grid', '& > *': { gridArea: '1 / 1', minWidth: 0 } }}>
        <Box sx={{ visibility: simple ? 'hidden' : 'visible' }}>{children}</Box>
        {simple && simpleCopy}
    </Box>
);

const DetailList = ({ project }) => (
    <Box component="dl" sx={{ m: 0, display: 'grid', gap: 1.5 }}>
        {project.details.map((detail) => (
            <Box key={detail.label}>
                <Box component="dt" sx={{ color: '#FFD18A', fontSize: '0.88rem', fontWeight: 750, mb: 0.25 }}>
                    {detail.label}
                </Box>
                <Box component="dd" sx={{ m: 0, color: 'rgba(255,255,255,0.84)', fontSize: '0.92rem', lineHeight: 1.55 }}>
                    {detail.text}
                </Box>
            </Box>
        ))}
    </Box>
);

const DetailsDialog = ({ project }) => {
    const [open, setOpen] = useState(false);
    const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const titleId = useId();
    const close = () => setOpen(false);

    return (
        <>
            <Box
                component="button"
                type="button"
                onClick={() => setOpen(true)}
                aria-label={`${project.title}: Details`}
                aria-haspopup="dialog"
                sx={detailsButtonSx}
            >
                Details
            </Box>
            <Dialog
                open={open}
                onClose={close}
                aria-labelledby={titleId}
                transitionDuration={reducedMotion ? 0 : 180}
                maxWidth="md"
                fullWidth
                sx={{ zIndex: 12000 }}
                PaperProps={{
                    sx: {
                        m: 2,
                        width: 'calc(100% - 32px)',
                        borderRadius: '22px',
                        border: '1px solid rgba(255,255,255,0.16)',
                        backgroundColor: '#100D4A',
                        backgroundImage: 'none',
                        color: 'white',
                    },
                }}
            >
                <Box sx={{ p: { xs: 2, md: 3 } }}>
                    <Box sx={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 2, mb: 2 }}>
                        <Box>
                            <Typography id={titleId} component="h2" variant="h5" sx={{ fontWeight: 750, lineHeight: 1.2 }}>
                                {project.title}
                            </Typography>
                            <Typography sx={{ color: '#FFB84D', fontSize: '0.9rem', fontWeight: 750 }}>
                                {project.tagline}
                            </Typography>
                        </Box>
                        <IconButton
                            onClick={close}
                            aria-label="Close details"
                            sx={{ color: 'white', width: 44, height: 44, mt: -0.75, mr: -0.75, '&:focus-visible': { outline: '2px solid #FFB84D' } }}
                        >
                            <Close />
                        </IconButton>
                    </Box>
                    <Box
                        component="a"
                        href={project.image}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open full-size ${project.title} screenshot in a new tab`}
                        sx={{
                            display: 'block',
                            position: 'relative',
                            mb: 2,
                            borderRadius: 2,
                            overflow: 'hidden',
                            cursor: 'zoom-in',
                            '&:focus-visible': { outline: '2px solid #FFB84D', outlineOffset: '3px' },
                        }}
                    >
                        <img
                            src={project.image}
                            alt={project.imageAlt}
                            width={project.imageWidth}
                            height={project.imageHeight}
                            style={{ display: 'block', width: '100%', height: 'auto' }}
                        />
                        <Box
                            component="span"
                            sx={{
                                position: 'absolute',
                                right: 8,
                                bottom: 8,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 0.5,
                                px: 1,
                                py: 0.5,
                                borderRadius: '999px',
                                backgroundColor: 'rgba(3,0,61,0.86)',
                                color: '#FFD18A',
                                fontSize: '0.78rem',
                                fontWeight: 750,
                                boxShadow: '0 2px 10px rgba(0,0,0,0.28)',
                            }}
                        >
                            <Launch aria-hidden="true" sx={{ fontSize: 14 }} />
                            Open full-size screenshot
                        </Box>
                    </Box>
                    <DetailList project={project} />
                    <Box sx={{ my: 2 }}>
                        <StackList project={project} />
                    </Box>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
                        <ProjectLinks project={project} />
                    </Box>
                </Box>
            </Dialog>
        </>
    );
};

const ProjectImage = ({ project, wide, mirrored, simple }) => (
    <Box
        sx={{
            gridArea: 'image',
            minWidth: 0,
            minHeight: 0,
            position: 'relative',
            aspectRatio: { xs: '2 / 1', md: wide ? 'auto' : '2 / 1' },
            height: { md: wide ? '100%' : 'auto' },
            borderBottom: { xs: '1px solid rgba(255,255,255,0.12)', md: wide ? 0 : '1px solid rgba(255,255,255,0.12)' },
            borderRight: { md: wide && !mirrored ? '1px solid rgba(255,255,255,0.12)' : 0 },
            borderLeft: { md: wide && mirrored ? '1px solid rgba(255,255,255,0.12)' : 0 },
            backgroundColor: '#101416',
            overflow: 'hidden',
        }}
    >
        <img
            src={project.image}
            alt={project.imageAlt}
            width={project.imageWidth}
            height={project.imageHeight}
            loading="lazy"
            decoding="async"
            style={{ position: 'absolute', inset: 0, display: 'block', width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'left top', visibility: simple ? 'hidden' : 'visible' }}
        />
        {simple && <ProjectDoodle title={project.title} />}
    </Box>
);

const FeaturedCard = ({ project, wide, mirrored, simple }) => (
    <Box
        component="article"
        sx={{
            gridColumn: { md: wide ? 'span 12' : 'span 6' },
            minWidth: 0,
            display: 'grid',
            gridTemplateColumns: {
                xs: 'minmax(0, 1fr)',
                md: wide ? (mirrored ? 'minmax(0, 5fr) minmax(0, 7fr)' : 'minmax(0, 7fr) minmax(0, 5fr)') : 'minmax(0, 1fr)',
            },
            gridTemplateAreas: {
                xs: '"image" "content"',
                md: wide
                    ? (mirrored ? '"content image"' : '"image content"')
                    : '"image" "content"',
            },
            borderRadius: '22px',
            overflow: 'hidden',
            background: 'rgba(255,255,255,0.055)',
            border: '1px solid rgba(255,255,255,0.12)',
            transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
            '&:hover': {
                borderColor: 'rgba(255,255,255,0.24)',
                boxShadow: '0 14px 34px rgba(0,0,0,0.22)',
            },
            '@media (prefers-reduced-motion: reduce)': {
                transition: 'none',
            },
        }}
    >
        <ProjectImage project={project} wide={wide} mirrored={mirrored} simple={simple} />
        <Box
            sx={{
                gridArea: 'content',
                minWidth: 0,
                p: { xs: 1.5, md: wide ? 2.25 : 1.75 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
            }}
        >
            <Typography component="h3" variant="h5" sx={{ fontWeight: 750, color: 'white', mb: 0.2, lineHeight: 1.2 }}>
                {project.title}
            </Typography>
            <Typography sx={{ color: '#FFB84D', fontSize: '0.9rem', fontWeight: 750, mb: 0.65 }}>
                {project.tagline}
            </Typography>
            <SwappableCopy
                simple={simple}
                simpleCopy={(
                    <Typography sx={{ color: 'white', fontSize: { xs: '1.08rem', md: '1.12rem' }, lineHeight: 1.55, mb: 1.1 }}>
                        {project.simpleSummary}
                    </Typography>
                )}
            >
                <Typography sx={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.92rem', lineHeight: 1.48, mb: 1 }}>
                    {project.summary}
                </Typography>
                <Box component="ul" aria-label={`Evidence from ${project.title}`} sx={evidenceListSx}>
                    {project.evidence.map((item) => (
                        <li key={typeof item === 'string' ? item : item.text}>
                            <EvidenceText project={project} item={item} />
                        </li>
                    ))}
                </Box>
            </SwappableCopy>
            <StackList project={project} />
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, alignItems: 'center', mt: 'auto', pt: 1.5 }}>
                <ProjectLinks project={project} />
                <DetailsDialog project={project} />
            </Box>
            <Typography
                sx={{
                    color: 'rgba(255,255,255,0.7)',
                    fontSize: '0.82rem',
                    lineHeight: 1.4,
                    mt: 1.75,
                    pt: 1.25,
                    borderTop: '1px solid rgba(255,255,255,0.12)',
                }}
            >
                {project.access}
            </Typography>
        </Box>
    </Box>
);

const ProjectRow = ({ project, simple }) => {
    const [open, setOpen] = useState(false);
    const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)');
    const detailsId = useId();

    return (
        <Box component="article" sx={{ py: 1.5, borderTop: '1px solid rgba(255,255,255,0.14)' }}>
            <Box
                sx={{
                    display: 'grid',
                    gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1fr) auto' },
                    gap: { xs: 1, md: 2.5 },
                    alignItems: 'start',
                }}
            >
                <Box sx={{ minWidth: 0 }}>
                    <Typography component="h4" sx={{ color: 'white', fontSize: '1rem', fontWeight: 750, lineHeight: 1.3, mb: 0.3 }}>
                        {project.title}
                    </Typography>
                    <Typography sx={{ color: 'rgba(255,255,255,0.78)', fontSize: '0.88rem', lineHeight: 1.45, mb: 0.9 }}>
                        {simple ? project.simpleSummary : project.summary}
                    </Typography>
                    <StackList project={project} />
                </Box>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.65, alignItems: 'center', justifyContent: { md: 'flex-end' } }}>
                    <ProjectLinks project={project} />
                    <Box
                        component="button"
                        type="button"
                        onClick={() => setOpen((value) => !value)}
                        aria-label={`${project.title}: Details`}
                        aria-expanded={open}
                        aria-controls={detailsId}
                        sx={detailsButtonSx}
                    >
                        Details
                        <ExpandMore
                            aria-hidden="true"
                            sx={{
                                fontSize: 18,
                                transform: open ? 'rotate(180deg)' : 'none',
                                transition: reducedMotion ? 'none' : 'transform 0.25s ease',
                            }}
                        />
                    </Box>
                </Box>
            </Box>
            <Box id={detailsId}>
                <Collapse in={open} timeout={reducedMotion ? 0 : 200} unmountOnExit>
                    <Box sx={{ pt: 1.5, maxWidth: '760px' }}>
                        <DetailList project={project} />
                    </Box>
                </Collapse>
            </Box>
        </Box>
    );
};

const Projects = ({ simple = false }) => (
    <>
        <Box
            sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(12, minmax(0, 1fr))' },
                alignItems: 'stretch',
                gap: { xs: 2, md: 2 },
                width: '100%',
                maxWidth: '1180px',
                margin: '0 auto',
                px: { xs: 2, md: 6 },
                boxSizing: 'border-box',
            }}
        >
            {featuredProjects.map((project, index) => (
                <FeaturedCard
                    key={project.title}
                    project={project}
                    wide={index === 0 || index === featuredProjects.length - 1}
                    mirrored={index === featuredProjects.length - 1}
                    simple={simple}
                />
            ))}
        </Box>
        <Box sx={{ width: '100%', maxWidth: '1180px', margin: '0 auto', px: { xs: 2, md: 6 }, boxSizing: 'border-box', mt: { xs: 2.5, md: 3 } }}>
            <Typography component="h3" sx={{ color: 'white', fontSize: '1.18rem', fontWeight: 750, letterSpacing: '-0.02em', mb: 1 }}>
                More projects
            </Typography>
            <Box>
                {moreProjects.map((project) => (
                    <ProjectRow key={project.title} project={project} simple={simple} />
                ))}
            </Box>
            <Box
                component="a"
                href="https://github.com/jrudman25?tab=repositories"
                target="_blank"
                rel="noopener noreferrer"
                sx={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    minHeight: 44,
                    mt: 0.5,
                    color: 'rgba(255,255,255,0.64)',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    textDecoration: 'underline',
                    textUnderlineOffset: '4px',
                    '&:hover': { color: '#FFB84D' },
                    '&:focus-visible': { outline: '2px solid #FFB84D', outlineOffset: '3px' },
                }}
            >
                See everything on GitHub
            </Box>
        </Box>
    </>
);

export default Projects;
