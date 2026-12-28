import React from 'react';
import '@testing-library/jest-dom/extend-expect';
import { render, screen, waitFor, fireEvent, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import { ThemeProvider } from '@mui/material/styles';
import NavBar from '../NavBar';
import theme from '../theme';

const mockMatchMedia = (reducedMotion, mobile = false) => {
    window.matchMedia = jest.fn().mockImplementation((query) => ({
        matches: query.includes('prefers-reduced-motion') ? reducedMotion : query.includes('max-width') && mobile,
        media: query,
        onchange: null,
        addListener: jest.fn(),
        removeListener: jest.fn(),
        addEventListener: jest.fn(),
        removeEventListener: jest.fn(),
        dispatchEvent: jest.fn(),
    }));
};

const renderNavBar = () => render(<NavBar />);

describe('NavBar Component', () => {
    let target;
    let originalMatchMedia;
    let originalScrollIntoView;
    let originalScrollTo;

    beforeEach(() => {
        originalMatchMedia = window.matchMedia;
        originalScrollIntoView = Element.prototype.scrollIntoView;
        originalScrollTo = window.scrollTo;
        Element.prototype.scrollIntoView = jest.fn();
        window.scrollTo = jest.fn();
        target = document.createElement('section');
        target.id = 'projects';
        target.tabIndex = -1;
        target.scrollIntoView = jest.fn();
        document.body.appendChild(target);
    });

    afterEach(() => {
        document.body.removeChild(target);
        Element.prototype.scrollIntoView = originalScrollIntoView;
        window.matchMedia = originalMatchMedia;
        window.scrollTo = originalScrollTo;
    });

    test('exposes section navigation and external blog as links', () => {
        mockMatchMedia(false);
        renderNavBar();

        ['Projects', 'About', 'Skills', 'Contact'].forEach((label) => {
            expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', `#${label.toLowerCase()}`);
        });
        expect(screen.getByRole('link', { name: /Blog/i })).toHaveAttribute('href', 'https://dev.to/jrud25');
        expect(screen.getByText('Jordan Rudman')).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Jordan Rudman, home' })).toContainElement(screen.getByText('Jordan Rudman'));
    });

    test('reaches the first section link after the logo with the keyboard', () => {
        mockMatchMedia(false);
        renderNavBar();

        userEvent.tab();
        expect(screen.getByRole('link', { name: 'Jordan Rudman, home' })).toHaveFocus();

        userEvent.tab();
        expect(screen.getByRole('link', { name: 'Projects' })).toHaveFocus();
    });

    test('activates a section link with Enter and scrolls smoothly by default', () => {
        mockMatchMedia(false);
        renderNavBar();

        const projects = screen.getByRole('link', { name: 'Projects' });
        projects.focus();
        userEvent.keyboard('{enter}');

        expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' });
    });

    test('does not intercept modified clicks on section links or the logo', () => {
        mockMatchMedia(false);
        renderNavBar();

        fireEvent.click(screen.getByRole('link', { name: 'Projects' }), { ctrlKey: true });
        fireEvent.click(screen.getByRole('link', { name: 'Jordan Rudman, home' }), { metaKey: true });

        expect(target.scrollIntoView).not.toHaveBeenCalled();
        expect(window.scrollTo).not.toHaveBeenCalled();
    });

    test('scrolls without animation when reduced motion is preferred', () => {
        mockMatchMedia(true);
        renderNavBar();

        fireEvent.click(screen.getByRole('link', { name: 'Projects' }));

        expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'auto' });
    });

    test('scrolls the logo to the top only on the home page', () => {
        mockMatchMedia(false);
        renderNavBar();

        fireEvent.click(screen.getByRole('link', { name: 'Jordan Rudman, home' }));

        expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    });

    test('opens the mobile menu with linked aria state and closes after selecting a section', async () => {
        mockMatchMedia(false, true);
        renderNavBar();

        const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
        expect(menuButton).not.toHaveAttribute('aria-expanded');

        fireEvent.click(menuButton);

        await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'true'));
        const menu = document.getElementById(menuButton.getAttribute('aria-controls'));
        expect(menu).toBeInTheDocument();

        fireEvent.click(await screen.findByRole('menuitem', { name: 'Projects' }));

        expect(target.scrollIntoView).not.toHaveBeenCalled();
        await waitFor(() => expect(menuButton).not.toHaveAttribute('aria-expanded'));
        await waitFor(() => expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth' }));
        expect(target).toHaveFocus();
    });

    test('closes the mobile menu when clicking the external Blog link', async () => {
        mockMatchMedia(false, true);
        renderNavBar();

        const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
        fireEvent.click(menuButton);
        await waitFor(() => expect(menuButton).toHaveAttribute('aria-expanded', 'true'));

        fireEvent.click(await screen.findByRole('menuitem', { name: /Blog/i }));

        await waitFor(() => expect(menuButton).not.toHaveAttribute('aria-expanded'));
        expect(target.scrollIntoView).not.toHaveBeenCalled();
    });

    test('clears the url hash and scrolls to top when the logo is clicked with a hash present', () => {
        mockMatchMedia(false);
        window.location.hash = '#projects';
        renderNavBar();

        fireEvent.click(screen.getByRole('link', { name: 'Jordan Rudman, home' }));

        expect(window.location.hash).toBe('');
        expect(window.scrollTo).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });
    });

    test('defines a focus-visible outline for MUI button bases in the theme', () => {
        const root = theme.components?.MuiButtonBase?.styleOverrides?.root;
        const focusRule = root?.['&.Mui-focusVisible, &:focus-visible'];

        expect(focusRule).toBeDefined();
        expect(focusRule.outline).toBe('2px solid #FFB84D');
    });
});

describe('NavBar active section indicator', () => {
    const sectionIds = ['projects', 'about', 'skills', 'contact'];
    let sections;
    let tops;
    let metrics;
    let originalMatchMedia;
    let originalResizeObserver;
    let scrollYDescriptor;
    let innerHeightDescriptor;
    let scrollHeightDescriptor;

    const renderNav = () => render(<NavBar />);

    const scrollWindow = async () => {
        await act(async () => {
            fireEvent.scroll(window);
            await new Promise((resolve) => setTimeout(resolve, 25));
        });
    };

    const currentLabels = () => screen.queryAllByRole('link')
        .filter((link) => link.getAttribute('aria-current') === 'location')
        .map((link) => link.textContent);

    const setScrollState = async ({ nextTops, scrollY = 0, scrollHeight = 3000 }) => {
        tops = { ...tops, ...nextTops };
        metrics.scrollY = scrollY;
        metrics.scrollHeight = scrollHeight;
        await scrollWindow();
    };

    beforeEach(() => {
        originalMatchMedia = window.matchMedia;
        originalResizeObserver = window.ResizeObserver;
        scrollYDescriptor = Object.getOwnPropertyDescriptor(window, 'scrollY');
        innerHeightDescriptor = Object.getOwnPropertyDescriptor(window, 'innerHeight');
        scrollHeightDescriptor = Object.getOwnPropertyDescriptor(document.documentElement, 'scrollHeight');
        mockMatchMedia(false);
        metrics = { scrollY: 0, innerHeight: 800, scrollHeight: 3000 };
        tops = { projects: 900, about: 1500, skills: 2100, contact: 2700 };
        Object.defineProperty(window, 'scrollY', { configurable: true, get: () => metrics.scrollY });
        Object.defineProperty(window, 'innerHeight', { configurable: true, get: () => metrics.innerHeight });
        Object.defineProperty(document.documentElement, 'scrollHeight', { configurable: true, get: () => metrics.scrollHeight });
        sections = sectionIds.map((id) => {
            const section = document.createElement('section');
            section.id = id;
            section.tabIndex = -1;
            section.scrollIntoView = jest.fn();
            section.getBoundingClientRect = () => ({ top: tops[id], bottom: tops[id] + 500, left: 0, right: 1000, width: 1000, height: 500 });
            document.body.appendChild(section);
            return section;
        });
    });

    afterEach(() => {
        sections.forEach((section) => document.body.removeChild(section));
        window.matchMedia = originalMatchMedia;
        window.ResizeObserver = originalResizeObserver;
        if (scrollYDescriptor) Object.defineProperty(window, 'scrollY', scrollYDescriptor);
        if (innerHeightDescriptor) Object.defineProperty(window, 'innerHeight', innerHeightDescriptor);
        if (scrollHeightDescriptor) Object.defineProperty(document.documentElement, 'scrollHeight', scrollHeightDescriptor);
    });

    test('marks no section while the hero is in view', async () => {
        renderNav();
        await scrollWindow();

        expect(currentLabels()).toEqual([]);
    });

    test('tracks window scrolling through exactly one section and clears it back at the hero', async () => {
        renderNav();

        await setScrollState({ nextTops: { projects: -100, about: 500, skills: 1100, contact: 1700 }, scrollY: 1000 });
        await waitFor(() => expect(currentLabels()).toEqual(['Projects']));

        await setScrollState({ nextTops: { projects: -700, about: 50, skills: 600, contact: 1200 }, scrollY: 1600 });
        await waitFor(() => expect(currentLabels()).toEqual(['About']));

        await setScrollState({ nextTops: { projects: -1300, about: -600, skills: 100, contact: 700 }, scrollY: 2000 });
        await waitFor(() => expect(currentLabels()).toEqual(['Skills']));

        await setScrollState({ nextTops: { projects: 900, about: 1500, skills: 2100, contact: 2700 }, scrollY: 0 });
        await waitFor(() => expect(currentLabels()).toEqual([]));
    });

    test('keeps a fractional section top within one pixel of the activation line active', async () => {
        renderNav();

        await setScrollState({ nextTops: { projects: -700, about: 120.4, skills: 600, contact: 1200 }, scrollY: 1600 });
        await waitFor(() => expect(currentLabels()).toEqual(['About']));

        await setScrollState({ nextTops: { about: 120 } });
        await waitFor(() => expect(currentLabels()).toEqual(['About']));

        await setScrollState({ nextTops: { about: 121.1 } });
        await waitFor(() => expect(currentLabels()).toEqual(['Projects']));
    });

    test('marks the last section at the bottom even when its top is below the activation line', async () => {
        renderNav();

        await setScrollState({
            nextTops: { projects: -1800, about: -1200, skills: -600, contact: 500 },
            scrollY: 2200,
            scrollHeight: 3000,
        });

        await waitFor(() => expect(currentLabels()).toEqual(['Contact']));
    });

    test('keeps the requested section while switching between Skills and Contact at the bottom', async () => {
        renderNav();

        await setScrollState({
            nextTops: { projects: -1800, about: -1200, skills: 129, contact: 620 },
            scrollY: 2200,
            scrollHeight: 3000,
        });
        await waitFor(() => expect(currentLabels()).toEqual(['Contact']));

        fireEvent.click(screen.getByRole('link', { name: 'Skills' }));
        await waitFor(() => expect(currentLabels()).toEqual(['Skills']));

        fireEvent.click(screen.getByRole('link', { name: 'Contact' }));
        await waitFor(() => expect(currentLabels()).toEqual(['Contact']));

        fireEvent.click(screen.getByRole('link', { name: 'Skills' }));
        await waitFor(() => expect(currentLabels()).toEqual(['Skills']));

        await setScrollState({ scrollY: 1000 });
        await setScrollState({ scrollY: 2200 });
        await waitFor(() => expect(currentLabels()).toEqual(['Contact']));
    });

    test('shows the active section beside the mobile menu button and selects it in the menu', async () => {
        mockMatchMedia(false, true);
        renderNav();

        await setScrollState({ nextTops: { projects: -700, about: 50, skills: 600, contact: 1200 }, scrollY: 1600 });

        const menuButton = screen.getByRole('button', { name: 'Open navigation menu' });
        await waitFor(() => expect(screen.getByText('About')).toBeInTheDocument());

        fireEvent.click(menuButton);
        const item = await screen.findByRole('menuitem', { name: 'About' });

        expect(item).toHaveAttribute('aria-current', 'location');
        expect(item).toHaveClass('Mui-selected');
        expect(screen.getByRole('menuitem', { name: 'Projects' })).not.toHaveAttribute('aria-current');
    });

    test('removes its listeners and observers on unmount', () => {
        const disconnect = jest.fn();
        const observe = jest.fn();
        window.ResizeObserver = jest.fn().mockImplementation(() => ({ observe, disconnect, unobserve: jest.fn() }));
        const windowRemoveSpy = jest.spyOn(window, 'removeEventListener');

        const { unmount } = renderNav();
        expect(observe).toHaveBeenCalled();
        unmount();

        expect(windowRemoveSpy).toHaveBeenCalledWith('scroll', expect.any(Function));
        expect(windowRemoveSpy).toHaveBeenCalledWith('resize', expect.any(Function));
        expect(disconnect).toHaveBeenCalled();
        windowRemoveSpy.mockRestore();
    });

    test('works without ResizeObserver support', async () => {
        window.ResizeObserver = undefined;
        renderNav();

        await setScrollState({ nextTops: { projects: -100, about: 500, skills: 1100, contact: 1700 }, scrollY: 1000 });

        await waitFor(() => expect(currentLabels()).toEqual(['Projects']));
    });
});

describe('MUI theme typography', () => {
    test('applies the shared font family to typography and buttons', () => {
        render(
            <ThemeProvider theme={theme}>
                <Typography>Body copy</Typography>
                <Button>Action</Button>
            </ThemeProvider>
        );

        expect(screen.getByText('Body copy')).toHaveStyle({ fontFamily: 'var(--font-sans)' });
        expect(screen.getByRole('button', { name: 'Action' })).toHaveStyle({ fontFamily: 'var(--font-sans)' });
    });
});
