/**
 * Home.test.js
 * Tests the portfolio home content and hero behavior.
 * @version 2026.12.23
 */
import React from 'react';
import '@testing-library/jest-dom/extend-expect';
import { fireEvent, render, screen, within } from '@testing-library/react';
import Home from '../Home';
import { featuredProjects, moreProjects } from '../projectData';

const mockMatchMedia = (reducedMotion) => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
        matches: query.includes('prefers-reduced-motion') && reducedMotion,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
    }));
};

describe('Home', () => {
    let originalMatchMedia;
    let originalScrollIntoView;

    beforeEach(() => {
        originalMatchMedia = window.matchMedia;
        originalScrollIntoView = Element.prototype.scrollIntoView;
        Element.prototype.scrollIntoView = jest.fn();
        window.history.replaceState({}, '', '/');
        mockMatchMedia(false);
    });

    afterEach(() => {
        Element.prototype.scrollIntoView = originalScrollIntoView;
        window.matchMedia = originalMatchMedia;
    });

    test('renders the hero copy, portrait, credentials, and actions', () => {
        render(<Home />);

        expect(screen.getByRole('heading', { level: 1, name: 'Software engineer' })).toBeInTheDocument();
        expect(screen.getByText('I build real-time and AI-assisted products with TypeScript, React, Go, and Postgres. My background in human-computer interaction shapes how I approach engineering.')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /View projects/i })).toHaveAttribute('href', '#projects');
        expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('href', '/Jordan-Rudman-Software-Engineer.pdf');
        expect(screen.getByRole('link', { name: 'Resume' })).toHaveAttribute('target', '_blank');
        expect(screen.getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', 'https://github.com/jrudman25');
        expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute('href', 'mailto:jrud25@outlook.com');
        ['Seattle, WA', 'BS Computer Science + HCI minor, Virginia Tech', 'Open to software engineering roles'].forEach((label) => {
            expect(screen.getByText(label)).toBeInTheDocument();
        });
        expect(screen.getByRole('img', { name: 'Jordan Rudman' })).toBeInTheDocument();
        expect(screen.queryByText('How I build')).not.toBeInTheDocument();
        expect(screen.queryByText('I start with what people see, then work back to the API and data behind it.')).not.toBeInTheDocument();
    });

    test('exposes a stable greeting while hiding the animated greeting from assistive technology', () => {
        render(<Home />);

        const staticGreeting = screen.getByText("Hello, I'm Jordan");
        expect(staticGreeting).not.toHaveAttribute('aria-hidden');
        const animatedGreeting = staticGreeting.parentElement.querySelector('[aria-hidden="true"]');
        expect(animatedGreeting).toBeInTheDocument();
        expect(animatedGreeting.textContent).toContain("I'm Jordan");
    });

    test('smoothly scrolls to projects without changing the URL hash', () => {
        render(<Home />);

        fireEvent.click(screen.getByRole('link', { name: /View projects/i }));

        expect(document.getElementById('projects').scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
        expect(document.getElementById('projects')).toHaveFocus();
        expect(window.location.hash).toBe('');
    });

    test('does not intercept a modified click on the hero projects link', () => {
        render(<Home />);

        fireEvent.click(screen.getByRole('link', { name: /View projects/i }), { ctrlKey: true });

        expect(document.getElementById('projects').scrollIntoView).not.toHaveBeenCalled();
    });

    test('scrolls to projects without animation when reduced motion is preferred', () => {
        mockMatchMedia(true);
        render(<Home />);

        fireEvent.click(screen.getByRole('link', { name: /View projects/i }));

        expect(document.getElementById('projects').scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto' });
    });

    test('keeps the section order projects, about, skills, contact', () => {
        render(<Home />);

        const projects = screen.getByRole('heading', { level: 2, name: 'Selected work' });
        const about = screen.getByRole('heading', { level: 2, name: 'About me' });
        const skills = screen.getByRole('heading', { level: 2, name: 'Tools I reach for' });
        const contact = screen.getByRole('heading', { level: 2, name: "Let's talk about your team" });
        const follows = (first, second) => first.compareDocumentPosition(second) & Node.DOCUMENT_POSITION_FOLLOWING;

        expect(follows(projects, about)).toBeTruthy();
        expect(follows(about, skills)).toBeTruthy();
        expect(follows(skills, contact)).toBeTruthy();
    });

    test('uses the unified about copy and coding-agent rules link', () => {
        render(<Home />);

        expect(screen.getByRole('heading', { level: 3, name: 'Building and teaching' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 3, name: 'How I work with AI' })).toBeInTheDocument();
        expect(screen.getByRole('heading', { level: 3, name: 'Owning the whole thing' })).toBeInTheDocument();
        expect(screen.getByText(/I like working directly with the people who use what I build/)).toBeInTheDocument();
        expect(screen.getByText(/I teach about 50 students a week/)).toBeInTheDocument();
        expect(screen.getByText(/I also run a Linux cloud server/)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'rules and skills for coding agents' })).toHaveAttribute('href', 'https://github.com/jrudman25/Agent-Skills');
    });

    test('renders the expected compact skill groups without an intro sentence', () => {
        render(<Home />);

        const region = screen.getByRole('region', { name: 'Tools I reach for' });
        ['Languages', 'Frontend', 'Backend & data', 'Testing', 'Cloud & delivery', 'AI & automation'].forEach((title) => {
            expect(within(region).getByRole('heading', { level: 3, name: title })).toBeInTheDocument();
        });
        expect(within(region).queryByText('The languages and tools behind this work.')).not.toBeInTheDocument();
        expect(within(region).getByText('Vue')).toBeInTheDocument();
        expect(within(region).getByText('Kubernetes (K3s)')).toBeInTheDocument();
        expect(within(region).getByText('Linux')).toBeInTheDocument();
        expect(within(region).getByText('Go testing (Testify)')).toBeInTheDocument();
        expect(within(region).getByText('Agent skills')).toBeInTheDocument();
    });

    test('renders contact copy and actions', () => {
        render(<Home />);

        expect(screen.getByText("I'm looking for software engineering roles in the Seattle area or remote. Tell me about your team and the problem you're working on.")).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Email Jordan/i })).toHaveAttribute('href', 'mailto:jrud25@outlook.com');
        expect(screen.getByRole('link', { name: /LinkedIn/i })).toHaveAttribute('href', 'https://www.linkedin.com/in/jordan-rudman/');
        expect(screen.getByRole('link', { name: /Download Resume/i })).toHaveAttribute('href', '/Jordan-Rudman-Software-Engineer.pdf');
    });

    test('switches every project to plain-language copy and back while keeping links', () => {
        render(<Home />);
        const projects = [...featuredProjects, ...moreProjects];
        const toggle = screen.getByRole('switch', { name: "Explain it like I'm 10" });

        expect(toggle).toHaveAttribute('aria-checked', 'false');
        projects.forEach((project) => {
            expect(screen.getByText(project.summary)).toBeVisible();
            expect(screen.queryByText(project.simpleSummary)).not.toBeInTheDocument();
        });

        fireEvent.click(toggle);

        expect(toggle).toHaveAttribute('aria-checked', 'true');
        projects.forEach((project) => expect(screen.getByText(project.simpleSummary)).toBeVisible());
        featuredProjects.forEach((project) => {
            expect(screen.getByText(project.summary)).not.toBeVisible();
            expect(screen.queryByRole('list', { name: `Evidence from ${project.title}` })).not.toBeInTheDocument();
            expect(screen.queryByRole('img', { name: project.imageAlt })).not.toBeInTheDocument();
            expect(screen.getByRole('button', { name: `${project.title}: Details` })).toBeVisible();
        });
        expect(screen.getByRole('link', { name: 'LivePulse: Live app' })).toBeVisible();

        fireEvent.click(toggle);

        projects.forEach((project) => {
            expect(screen.getByText(project.summary)).toBeVisible();
            expect(screen.queryByText(project.simpleSummary)).not.toBeInTheDocument();
        });
    });
});
