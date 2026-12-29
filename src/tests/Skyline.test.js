/**
 * Skyline.test.js
 * Behavioral tests for the interactive Seattle skyline.
 * @version 2026.12.28
 */
import React from 'react';
import '@testing-library/jest-dom/extend-expect';
import { act, fireEvent, render, screen } from '@testing-library/react';
import Skyline from '../Skyline';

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

const litPaths = (container) => Array.from(container.querySelectorAll('.window-lit'));
const litValues = (container) => litPaths(container).map((path) => path.getAttribute('opacity'));

describe('Skyline', () => {
    let originalMatchMedia;

    beforeEach(() => {
        originalMatchMedia = window.matchMedia;
        mockMatchMedia(false);
        jest.useFakeTimers();
        jest.setSystemTime(new Date('2026-06-21T08:00:00Z'));
    });

    afterEach(() => {
        jest.useRealTimers();
        window.matchMedia = originalMatchMedia;
    });

    test('shows the live Seattle caption', () => {
        render(<Skyline />);

        expect(screen.getByText('Seattle, 1:00 AM')).toBeInTheDocument();
        expect(screen.getByRole('group', { name: 'Seattle skyline' })).toBeInTheDocument();
    });

    test('cycles time phases and returns to live', () => {
        render(<Skyline />);
        const celestial = screen.getByRole('button', { name: 'Change the time of day' });

        fireEvent.click(celestial);
        expect(screen.getByText('Seattle at dawn')).toBeInTheDocument();
        fireEvent.keyDown(celestial, { key: 'Enter' });
        expect(screen.getByText('Seattle at midday')).toBeInTheDocument();
        fireEvent.keyDown(celestial, { key: ' ' });
        expect(screen.getByText('Seattle at dusk')).toBeInTheDocument();
        fireEvent.click(celestial);
        expect(screen.getByText('Seattle, 1:00 AM')).toBeInTheDocument();
        fireEvent.click(celestial);
        expect(screen.getByText('Seattle at dawn')).toBeInTheDocument();
    });

    test('turns every building light off and on', () => {
        const { container } = render(<Skyline />);

        fireEvent.click(screen.getByRole('button', { name: 'Lights off' }));
        expect(new Set(litValues(container))).toEqual(new Set(['0']));
        expect(screen.getByRole('button', { name: 'Lights on' })).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Lights on' }));
        expect(new Set(litValues(container))).toEqual(new Set(['0.9']));
    });

    test('clicking one building toggles only that building', () => {
        const { container } = render(<Skyline />);
        const building = screen.getByTestId('building-columbia-center');
        const before = litValues(container);

        fireEvent.click(building.querySelector('path'));

        expect(litValues(building)).toEqual(['0', '0', '0']);
        expect(litValues(container).filter((value, index) => value !== before[index])).toHaveLength(3);

        fireEvent.click(building.querySelector('path'));
        expect(litValues(container)).toEqual(before);
    });

    test('one building can be lit on its own after Lights off', () => {
        const { container } = render(<Skyline />);

        fireEvent.click(screen.getByRole('button', { name: 'Lights off' }));
        fireEvent.click(screen.getByTestId('building-columbia-center'));

        expect(litValues(screen.getByTestId('building-columbia-center'))).toEqual(['0.9', '0.9', '0.9']);
        expect(litValues(container).filter((value) => value === '0.9')).toHaveLength(3);
    });

    test('lights more windows at night than at midday', () => {
        const { container } = render(<Skyline />);
        const countLit = () => litValues(container).filter((value) => value !== '0').length;
        const atNight = countLit();
        const orb = screen.getByRole('button', { name: 'Change the time of day' });

        fireEvent.click(orb);
        fireEvent.click(orb);

        expect(screen.getByText('Seattle at midday')).toBeInTheDocument();
        expect(countLit()).toBeLessThan(atNight / 3);
    });

    test('keeps the clock current', () => {
        render(<Skyline />);

        act(() => jest.advanceTimersByTime(120000));

        expect(screen.getByText('Seattle, 1:02 AM')).toBeInTheDocument();
    });

    test('Space Needle launches fireworks by click or Enter and relaunching extends them', () => {
        render(<Skyline />);
        const needle = screen.getByRole('button', { name: 'Light up the Space Needle' });

        fireEvent.click(needle);
        expect(screen.getAllByTestId('firework').length).toBeGreaterThan(0);
        act(() => jest.advanceTimersByTime(2000));
        fireEvent.keyDown(needle, { key: 'Enter' });
        act(() => jest.advanceTimersByTime(2000));
        expect(screen.getAllByTestId('firework').length).toBeGreaterThan(0);
        act(() => jest.advanceTimersByTime(1000));
        expect(screen.queryByTestId('firework')).not.toBeInTheDocument();
    });

    test('pause control toggles motion state', () => {
        render(<Skyline />);

        fireEvent.click(screen.getByRole('button', { name: 'Pause skyline motion' }));

        expect(screen.getByRole('button', { name: 'Play skyline motion' })).toBeInTheDocument();
        expect(screen.getByRole('group', { name: 'Seattle skyline' })).toHaveClass('skyline-paused');
    });

    test('reduced motion hides the pause control and plane', () => {
        mockMatchMedia(true);
        render(<Skyline />);

        expect(screen.queryByRole('button', { name: 'Pause skyline motion' })).not.toBeInTheDocument();
        expect(screen.queryByTestId('plane')).not.toBeInTheDocument();
        expect(screen.getByTestId('ferry')).toBeInTheDocument();
    });
});
