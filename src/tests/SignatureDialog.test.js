/**
 * SignatureDialog.test.js
 * Behavioral tests for signing the page.
 * @version 2026.12.28
 */
import React, { useState } from 'react';
import '@testing-library/jest-dom/extend-expect';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import Home from '../Home';
import SignHere from '../SignHere';
import { MAX_STROKES, STORAGE_KEY } from '../signatureStrokes';

class PointerEventPolyfill extends MouseEvent {
    constructor(type, init = {}) {
        super(type, init);
        this.pointerId = init.pointerId || 1;
        this.isPrimary = init.isPrimary !== false;
    }
}

const installPointerSupport = () => {
    window.PointerEvent = window.PointerEvent || PointerEventPolyfill;
    if (!SVGElement.prototype.setPointerCapture) {
        SVGElement.prototype.setPointerCapture = jest.fn();
    }
    if (!SVGElement.prototype.releasePointerCapture) {
        SVGElement.prototype.releasePointerCapture = jest.fn();
    }
};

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

const SignHereHarness = () => {
    const [open, setOpen] = useState(false);
    const [signature, setSignature] = useState(null);

    return (
        <SignHere
            open={open}
            onOpen={() => setOpen(true)}
            onClose={() => setOpen(false)}
            signature={signature}
            onSave={setSignature}
            onRemove={() => setSignature(null)}
        />
    );
};

const openDialog = async () => {
    const pill = screen.getByRole('button', { name: /Sign (here|again)/ });
    pill.focus();
    fireEvent.click(pill);
    await screen.findByRole('dialog');
    return pill;
};

const getPad = () => {
    const pad = screen.getByRole('application', { name: 'Signature drawing pad' });
    pad.getBoundingClientRect = jest.fn(() => ({
        left: 0,
        top: 0,
        width: 600,
        height: 260,
        right: 600,
        bottom: 260,
    }));
    return pad;
};

const drawStroke = (pad, points, pointerId = 1, cancel = false) => {
    fireEvent.pointerDown(pad, { pointerId, button: 0, clientX: points[0][0], clientY: points[0][1] });
    points.slice(1).forEach(([x, y]) => fireEvent.pointerMove(pad, { pointerId, clientX: x, clientY: y }));
    if (cancel) {
        fireEvent.pointerCancel(pad, { pointerId });
    } else {
        fireEvent.pointerUp(pad, { pointerId });
    }
};

describe('SignatureDialog', () => {
    let originalMatchMedia;

    beforeEach(() => {
        installPointerSupport();
        originalMatchMedia = window.matchMedia;
        mockMatchMedia(false);
        window.localStorage.clear();
        Element.prototype.scrollIntoView = jest.fn();
    });

    afterEach(() => {
        window.matchMedia = originalMatchMedia;
    });

    test('opens from the Sign here pill with signing disabled while empty', async () => {
        render(<Home />);

        await openDialog();

        expect(screen.getByRole('heading', { name: 'Your turn.' })).toBeInTheDocument();
        expect(screen.getByText('Your signature stays in this browser.')).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Sign it' })).toBeDisabled();
    });

    test('supports drawing, undo, clear, and ink choice', async () => {
        render(<SignHereHarness />);
        await openDialog();
        const pad = getPad();
        const signButton = screen.getByRole('button', { name: 'Sign it' });
        const undoButton = screen.getByRole('button', { name: 'Undo' });

        drawStroke(pad, [[20, 40], [70, 90], [130, 45], [180, 90]]);
        drawStroke(pad, [[220, 50], [270, 100], [320, 55]], 2);
        fireEvent.click(undoButton);
        expect(signButton).toBeEnabled();
        fireEvent.click(undoButton);
        expect(signButton).toBeDisabled();

        drawStroke(pad, [[20, 40], [70, 90], [130, 45]], 3);
        fireEvent.click(screen.getByRole('button', { name: 'Clear' }));
        expect(signButton).toBeDisabled();

        fireEvent.click(screen.getByRole('radio', { name: /Sky/i }));
        drawStroke(pad, [[25, 45], [80, 100], [140, 55], [190, 95]], 4);
        fireEvent.click(signButton);

        expect(await screen.findByText('Signed. Nice to meet you.')).toBeInTheDocument();
        expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)).ink).toBe('sky');
        expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)).strokes).toHaveLength(1);
    });

    test('signing adds the signature to the portrait and returns focus to the pill', async () => {
        render(<Home />);
        const pill = await openDialog();

        drawStroke(getPad(), [[25, 45], [80, 100], [140, 55], [190, 95]]);
        fireEvent.click(screen.getByText('Sign it'));
        fireEvent.click(await screen.findByText('Done'));

        await waitFor(() => expect(pill).toHaveFocus());
        expect(pill).toHaveTextContent('Sign again');
        expect(screen.getByRole('img', { name: 'Your signature' })).toBeInTheDocument();
    });

    test('reopens on the result state and Remove returns to an empty pad', async () => {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
            ink: 'coral',
            strokes: [{ points: [[30, 30], [60, 80], [100, 35]], duration: 400 }],
        }));
        render(<Home />);

        expect(screen.getByRole('button', { name: 'Sign again' })).toBeInTheDocument();
        await openDialog();
        expect(await screen.findByText('Signed. Nice to meet you.')).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: 'Remove' }));

        expect(screen.getByRole('application', { name: 'Signature drawing pad' })).toBeInTheDocument();
        expect(screen.getByRole('button', { name: 'Sign it' })).toBeDisabled();
        expect(window.localStorage.getItem(STORAGE_KEY)).toBeNull();
        fireEvent.click(screen.getByRole('button', { name: 'Close signature dialog' }));
        await waitFor(() => expect(screen.queryByRole('img', { name: 'Your signature' })).not.toBeInTheDocument());
    });

    test('ends a cancelled stroke cleanly and accepts the next stroke', async () => {
        render(<SignHereHarness />);
        await openDialog();
        const pad = getPad();

        drawStroke(pad, [[20, 40], [60, 90]], 4, true);
        drawStroke(pad, [[120, 40], [180, 90], [230, 45]], 5);

        expect(screen.getByRole('button', { name: 'Sign it' })).toBeEnabled();
    });

    test('caps a recorded stroke at sixty seconds', async () => {
        let now = 1000;
        const nowSpy = jest.spyOn(Date, 'now').mockImplementation(() => now);
        render(<SignHereHarness />);
        await openDialog();
        const pad = getPad();

        fireEvent.pointerDown(pad, { pointerId: 8, button: 0, clientX: 30, clientY: 60 });
        fireEvent.pointerMove(pad, { pointerId: 8, clientX: 100, clientY: 100 });
        now += 65000;
        fireEvent.pointerUp(pad, { pointerId: 8 });
        fireEvent.click(screen.getByRole('button', { name: 'Sign it' }));
        await screen.findByText('Signed. Nice to meet you.');

        expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)).strokes[0].duration).toBe(60000);
        nowSpy.mockRestore();
    });

    test('ignores new strokes after the stroke cap', async () => {
        render(<SignHereHarness />);
        await openDialog();
        const pad = getPad();

        for (let index = 0; index < MAX_STROKES + 3; index += 1) {
            drawStroke(pad, [[20 + index, 40]], 20 + index);
        }

        expect(pad.querySelectorAll('path[stroke-width="7"]')).toHaveLength(MAX_STROKES);
        fireEvent.click(screen.getByRole('button', { name: 'Sign it' }));
        await screen.findByText('Signed. Nice to meet you.');
        expect(JSON.parse(window.localStorage.getItem(STORAGE_KEY)).strokes).toHaveLength(MAX_STROKES);
    }, 15000);

    test('downloads a blob object URL and revokes it', async () => {
        const createObjectURL = jest.fn(() => 'blob:signature');
        const revokeObjectURL = jest.fn();
        URL.createObjectURL = createObjectURL;
        URL.revokeObjectURL = revokeObjectURL;
        render(<SignHereHarness />);
        await openDialog();
        drawStroke(getPad(), [[20, 40], [70, 90], [130, 45]]);
        fireEvent.click(screen.getByRole('button', { name: 'Sign it' }));
        await screen.findByText('Signed. Nice to meet you.');

        fireEvent.click(screen.getByRole('button', { name: 'Download SVG' }));

        expect(createObjectURL).toHaveBeenCalledWith(expect.any(Blob));
        expect(revokeObjectURL).toHaveBeenCalledWith('blob:signature');
    });
});
