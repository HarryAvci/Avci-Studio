// Avci Studio — discreet photo fades and a one-time, spring-like text entrance.
(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches || !('IntersectionObserver' in window)) return;

    const headings = '#workTitle, #services .services-header h2, #processTitle, #reviewsTitle, #travelFeaturesTitle, #portfolioOfferTitle, #spotlightTitle, #faqTitle';
    // Motion applies to text itself, not entire cards, the gallery layout or the form.
    const typography = [
        headings,
        '.work-heading-copy > p',
        '.services-header .lead',
        '#services .service-intro > h3',
        '.process-steps > li > h3',
        '#founderName',
        '.studio-text',
        '#why-us-title',
        '.why-us-copy > p',
        '.contact-intro h2',
        '.contact-intro .lead',
        '.instagram-heading h2',
        '.portfolio-offer-grid > article > h3',
        '.portfolio-cta h2'
    ].join(',');
    const photosAndDetails = [
        '.proof-item',
        '#services .service-intro > p:not(.eyebrow)',
        '.process-steps > li > p',
        '.founder-figure',
        '.why-us-photo',
        '.client-review',
        '.instagram-grid',
        '.portfolio-project > a',
        '.travel-feature-image',
        '.featured-project-figure'
    ].join(',');
    const pending = new Set();
    const lead = 64;

    function show(element) {
        if (!pending.delete(element)) return;
        observer.unobserve(element);
        typeObserver.unobserve(element);
        element.classList.remove('studio-scroll-wait');

        // Once text settles, restore its original styling and hover behaviour.
        if (element.classList.contains('studio-scroll-type')) {
            const clean = () => {
                element.classList.remove('studio-scroll-type', 'studio-scroll-soft');
                element.removeEventListener('transitionend', settled);
            };
            function settled(event) {
                if (event.target === element && event.propertyName === 'translate') clean();
            }
            element.addEventListener('transitionend', settled);
            window.setTimeout(clean, 520);
        }
    }

    function handleEntries(entries) {
        for (const entry of entries) if (entry.isIntersecting) show(entry.target);
    }
    // Leave the existing gallery fade timing untouched. Trigger typography slightly
    // closer to the viewport so the restrained spring is visible as you scroll.
    const observer = new IntersectionObserver(handleEntries,
        { rootMargin: '0px 0px ' + lead + 'px 0px', threshold: 0 });
    const typeObserver = new IntersectionObserver(handleEntries,
        { rootMargin: '0px 0px 32px 0px', threshold: 0 });

    // Prepare text/photographs only while still completely below the viewport.
    // The content is always readable, and no animation modifies document geometry.
    // Batch all geometry reads before applying classes to avoid forced reflow.
    const belowViewport = [...document.querySelectorAll(typography + ',' + photosAndDetails)]
        .filter(element => element.getBoundingClientRect().top > window.innerHeight + lead);
    for (const element of belowViewport) {
        const isType = element.matches(typography);
        element.classList.add('studio-scroll-soft', 'studio-scroll-wait');
        if (isType) element.classList.add('studio-scroll-type');
        if (element.matches(headings)) element.classList.add('studio-scroll-accent');
        pending.add(element);
        (isType ? typeObserver : observer).observe(element);
        element.addEventListener('focusin', () => show(element), { once: true });
    }

    reduced.addEventListener('change', event => {
        if (!event.matches) return;
        observer.disconnect();
        typeObserver.disconnect();
        for (const element of pending) {
            element.classList.remove('studio-scroll-wait', 'studio-scroll-soft', 'studio-scroll-type');
        }
        pending.clear();
    });
})();
