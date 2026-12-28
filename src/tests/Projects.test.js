import React from 'react';
import '@testing-library/jest-dom/extend-expect';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import Projects from '../Projects';
import { featuredProjects, moreProjects } from '../projectData';

const mockMatchMedia = () => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
    }));
};

describe('Projects', () => {
    let originalMatchMedia;

    beforeEach(() => {
        originalMatchMedia = window.matchMedia;
        mockMatchMedia();
    });

    afterEach(() => {
        window.matchMedia = originalMatchMedia;
    });

    test('orders featured projects as LivePulse, Proofstack, SyncEngine, Guidepost', () => {
        render(<Projects />);

        const headings = screen.getAllByRole('heading', { level: 3 }).map((heading) => heading.textContent);
        expect(headings.slice(0, 4)).toEqual(['LivePulse', 'Proofstack', 'SyncEngine', 'Guidepost']);
    });

    test('uses accessible project-specific link names and final destinations', () => {
        render(<Projects />);

        expect(screen.getByRole('link', { name: 'LivePulse: Live app' })).toHaveAttribute('href', 'https://livepulse-hq.vercel.app/');
        expect(screen.getByRole('link', { name: 'LivePulse: Source' })).toHaveAttribute('href', 'https://github.com/jrudman25/LivePulse');
        expect(screen.getByRole('link', { name: 'LivePulse: Benchmark' })).toHaveAttribute('href', 'https://github.com/jrudman25/LivePulse/blob/main/BENCHMARK.md');
        expect(screen.getByRole('link', { name: 'Proofstack: My live profile' })).toHaveAttribute('href', 'https://getproofstack.vercel.app/u/jrudman25');
        expect(screen.getByRole('link', { name: 'SyncEngine: Live demo' })).toHaveAttribute('href', 'https://jrudman25.github.io/SyncEngine/');
        expect(screen.getByRole('link', { name: 'Guidepost: Guest demo' })).toHaveAttribute('href', 'https://guidepost-ai.vercel.app/login');
        expect(screen.getByRole('link', { name: 'See everything on GitHub' })).toHaveAttribute('href', 'https://github.com/jrudman25?tab=repositories');
    });

    test('renders the Benchmark link inline in LivePulse evidence', () => {
        render(<Projects />);

        const evidence = screen.getByRole('list', { name: 'Evidence from LivePulse' });
        const benchmark = within(evidence).getByRole('link', { name: 'LivePulse: Benchmark' });
        expect(benchmark).toHaveAttribute('href', 'https://github.com/jrudman25/LivePulse/blob/main/BENCHMARK.md');
        expect(benchmark).toHaveAttribute('target', '_blank');
        expect(benchmark.textContent).toBe('Benchmark');
    });

    test('renders evidence lists, stack lists, access notes, and clean screenshots', () => {
        render(<Projects />);

        featuredProjects.forEach((project) => {
            const evidence = screen.getByRole('list', { name: `Evidence from ${project.title}` });
            expect(within(evidence).getAllByRole('listitem')).toHaveLength(project.evidence.length);
            const stack = screen.getByRole('list', { name: `${project.title} stack` });
            expect(within(stack).getAllByRole('listitem').map((item) => item.textContent)).toEqual(project.technologies);
            expect(screen.getByText(project.access)).toBeInTheDocument();
            const image = screen.getByRole('img', { name: project.imageAlt });
            expect(image).toHaveAttribute('loading', 'lazy');
            expect(image).toHaveAttribute('width', String(project.imageWidth));
            expect(image).toHaveAttribute('height', String(project.imageHeight));
        });
    });

    test('opens featured details in a dialog and restores focus on close', async () => {
        render(<Projects />);

        for (const project of featuredProjects) {
            const button = screen.getByRole('button', { name: `${project.title}: Details` });
            button.focus();
            fireEvent.click(button);

            const dialog = screen.getByRole('dialog', { name: project.title });
            const screenshotLink = within(dialog).getByRole('link', { name: `Open full-size ${project.title} screenshot in a new tab` });
            const screenshotImage = within(screenshotLink).getByRole('img', { name: project.imageAlt });
            expect(screenshotLink).toHaveAttribute('href', screenshotImage.getAttribute('src'));
            expect(screenshotLink).toHaveAttribute('target', '_blank');
            expect(within(screenshotLink).getByText('Open full-size screenshot')).toBeInTheDocument();
            project.details.forEach((detail) => expect(within(dialog).getByText(detail.text)).toBeInTheDocument());

            fireEvent.click(within(dialog).getByRole('button', { name: 'Close details' }));
            // oxlint-disable-next-line no-await-in-loop
            await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument());
            expect(button).toHaveFocus();
        }
    });

    test('expands and collapses details for secondary projects', async () => {
        render(<Projects />);

        for (const project of moreProjects) {
            const detailText = project.details[0].text;
            const button = screen.getByRole('button', { name: `${project.title}: Details` });

            expect(button).toHaveAttribute('aria-expanded', 'false');
            expect(screen.queryByText(detailText)).not.toBeInTheDocument();

            fireEvent.click(button);

            expect(button).toHaveAttribute('aria-expanded', 'true');
            // oxlint-disable-next-line no-await-in-loop
            expect(await screen.findByText(detailText)).toBeInTheDocument();
            expect(document.getElementById(button.getAttribute('aria-controls'))).toBeInTheDocument();

            fireEvent.click(button);

            expect(button).toHaveAttribute('aria-expanded', 'false');
            // oxlint-disable-next-line no-await-in-loop
            await waitFor(() => expect(screen.queryByText(detailText)).not.toBeInTheDocument());
        }
    });

    test('renders more projects as a heading hierarchy with compact rows', () => {
        render(<Projects />);

        expect(screen.getByRole('heading', { level: 3, name: 'More projects' })).toBeInTheDocument();
        moreProjects.forEach((project) => {
            expect(screen.getByRole('heading', { level: 4, name: project.title })).toBeInTheDocument();
            expect(screen.getByText(project.summary)).toBeInTheDocument();
        });
    });
});
