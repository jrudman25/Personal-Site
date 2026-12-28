/**
 * App.test.js
 * Tests the single-page app shell and hash restoration behavior.
 * @version 2026.12.23
 */
import React from 'react';
import '@testing-library/jest-dom/extend-expect';
import { render, screen, waitFor } from '@testing-library/react';
import App from '../App';

const mockMatchMedia = () => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
    }));
};

describe('App shell', () => {
    let originalMatchMedia;
    let originalScrollIntoView;

    beforeEach(() => {
        originalMatchMedia = window.matchMedia;
        originalScrollIntoView = Element.prototype.scrollIntoView;
        Element.prototype.scrollIntoView = jest.fn();
        window.history.replaceState({}, '', '/');
        mockMatchMedia();
    });

    afterEach(() => {
        Element.prototype.scrollIntoView = originalScrollIntoView;
        window.matchMedia = originalMatchMedia;
    });

    test('renders the main landmark, navigation, footer, and skip link', () => {
        render(<App />);

        expect(screen.getByRole('heading', { level: 1, name: 'Software engineer' })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Skip to main content' })).toHaveAttribute('href', '#main-content');
        expect(screen.getByRole('main')).toHaveAttribute('id', 'main-content');
        expect(screen.getByRole('main')).toHaveAttribute('tabindex', '-1');
        expect(screen.getByRole('navigation')).toBeInTheDocument();
        expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    });

    test('renders only the GitHub, LinkedIn, and email social links', () => {
        render(<App />);

        expect(screen.getByRole('link', { name: /GitHub profile/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /LinkedIn profile/i })).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Email Jordan directly/i })).toBeInTheDocument();
        expect(screen.queryByRole('link', { name: /X profile/i })).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: /Ko-fi profile/i })).not.toBeInTheDocument();
        expect(screen.queryByRole('link', { name: /Spotify profile/i })).not.toBeInTheDocument();
    });

    test('restores an allowed section hash without animation', async () => {
        window.history.replaceState({}, '', '/#projects');
        render(<App />);

        await waitFor(() => {
            expect(document.getElementById('projects').scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto' });
        });
    });

    test.each(['#about', '#skills', '#contact'])('restores the allowed %s hash', async (hash) => {
        window.history.replaceState({}, '', `/${hash}`);
        render(<App />);

        await waitFor(() => {
            expect(document.getElementById(hash.slice(1)).scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto' });
        });
    });

    test('ignores an unknown hash', async () => {
        window.history.replaceState({}, '', '/#not-a-section');
        render(<App />);

        await waitFor(() => expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument());
        expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
    });
});
