// Avci Studio — shared scroll progress.
(() => {
    // Preserve the champagne-gold reading progress indicator across the site.
    let progressFrame = 0;
    function updateProgress() {
        progressFrame = 0;
        const range = document.documentElement.scrollHeight - window.innerHeight;
        const fraction = range > 0 ? Math.max(0, Math.min(1, window.scrollY / range)) : 0;
        document.documentElement.style.setProperty('--page-progress', fraction);
    }
    function scheduleProgress() {
        if (!progressFrame) progressFrame = requestAnimationFrame(updateProgress);
    }
    window.addEventListener('scroll', scheduleProgress, { passive: true });
    window.addEventListener('resize', scheduleProgress, { passive: true });
    window.addEventListener('load', scheduleProgress, { once: true });
    window.addEventListener('pageshow', scheduleProgress);
    if ('ResizeObserver' in window) new ResizeObserver(scheduleProgress).observe(document.body);
    updateProgress();
})();
