import { useEffect, useRef, useState } from 'react';

const ACTIVATION_OFFSET = 120;
const ACTIVATION_TOLERANCE = 1;
const BOTTOM_TOLERANCE = 2;
const SECTION_SCROLL_MARGIN_TOP = 96;
const REQUESTED_SECTION_MIN_TOP = SECTION_SCROLL_MARGIN_TOP - BOTTOM_TOLERANCE;

const useActiveSection = (sectionIds) => {
    const [activeId, setActiveId] = useState(null);
    const activeRef = useRef(null);

    useEffect(() => {
        let frame = null;
        let requestedId = null;
        let wasAtBottom = false;

        const update = () => {
            frame = null;
            const available = sectionIds
                .map((id) => document.getElementById(id))
                .filter(Boolean);
            let next = null;

            available.forEach((element) => {
                if (element.getBoundingClientRect().top <= ACTIVATION_OFFSET + ACTIVATION_TOLERANCE) {
                    next = element.id;
                }
            });

            const documentHeight = Math.max(document.documentElement.scrollHeight, document.body?.scrollHeight || 0);
            const atBottom = documentHeight > window.innerHeight
                && window.scrollY + window.innerHeight >= documentHeight - BOTTOM_TOLERANCE;
            const requested = available.find((element) => element.id === requestedId);

            if (requested && requested.getBoundingClientRect().top < REQUESTED_SECTION_MIN_TOP) {
                requestedId = null;
            }

            if (atBottom && available.length > 0) {
                const activeRequest = available.find((element) => element.id === requestedId);
                next = activeRequest && activeRequest.getBoundingClientRect().top >= REQUESTED_SECTION_MIN_TOP
                    ? activeRequest.id
                    : available[available.length - 1].id;
                wasAtBottom = true;
            } else {
                if (wasAtBottom) {
                    requestedId = null;
                }
                wasAtBottom = false;
            }

            if (next !== activeRef.current) {
                activeRef.current = next;
                setActiveId(next);
            }
        };

        const schedule = () => {
            if (frame === null) {
                frame = requestAnimationFrame(update);
            }
        };

        const onFocus = (event) => {
            if (sectionIds.includes(event.target.id)) {
                requestedId = event.target.id;
                schedule();
            }
        };

        document.addEventListener('focusin', onFocus);
        window.addEventListener('scroll', schedule, { passive: true });
        window.addEventListener('resize', schedule);

        let observer = null;
        if (typeof ResizeObserver !== 'undefined') {
            observer = new ResizeObserver(schedule);
            observer.observe(document.documentElement);
            sectionIds.forEach((id) => {
                const element = document.getElementById(id);
                if (element) {
                    observer.observe(element);
                }
            });
        }

        schedule();

        return () => {
            document.removeEventListener('focusin', onFocus);
            window.removeEventListener('scroll', schedule);
            window.removeEventListener('resize', schedule);
            if (observer) {
                observer.disconnect();
            }
            if (frame !== null) {
                cancelAnimationFrame(frame);
            }
        };
    }, [sectionIds]);

    return activeId;
};

export default useActiveSection;
