/**
 * scrollToSection.js
 * Scrolls a page section into view while respecting reduced motion.
 * @version 2026.10.21
 */
const scrollToSection = (id, prefersReducedMotion) => {
    const target = document.getElementById(id);
    if (!target) return;
    target.focus({ preventScroll: true });
    target.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
};

export default scrollToSection;
