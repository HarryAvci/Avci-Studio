/* Shared cross-document navigation. Native viewport crossfade where supported;
   brief opacity-only fallback otherwise. Never uses a solid overlay. */
(() => {
    'use strict';
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const current = new URL(location.href);
    const directory = new URL('.', current).pathname;
    const portfolios = new Set(['events.html', 'travel.html', 'commercial.html', 'hospitality.html']);
    const name = url => {
        if (url.pathname === directory) return 'index.html';
        const page = url.pathname.slice(directory.length);
        // Cloudflare may serve portfolio pages at extensionless URLs.
        return portfolios.has(page + '.html') ? page + '.html' : page;
    };
    function allowed(from, to) {
        if (!from || !to || [from, to].some(url => url.origin !== current.origin || new URL('.', url).pathname !== directory)) return false;
        return (name(from) === 'index.html' && portfolios.has(name(to))) ||
               (portfolios.has(name(from)) && name(to) === 'index.html');
    }
    function parse(value) { try { return value ? new URL(value, current) : null; } catch { return null; } }
    const previous = parse(document.referrer);
    const type = performance.getEntriesByType('navigation')[0]?.type;
    const arriving = type !== 'reload' && type !== 'back_forward' && allowed(previous, current);
    const native = 'onpageswap' in window && 'onpagereveal' in window &&
        CSS.supports('view-transition-name: root');
    const initialHash = current.hash;
    let arrived = false, leaving = false, anchorAligned = false, activeTransition = null;

    // Direct links into a new page must land in place before the first visible
    // frame. Ordinary on-page navigation still uses smooth scrolling.
    if (initialHash && type !== 'back_forward' && type !== 'reload') {
        root.classList.add('studio-direct-anchor');
        function align() {
            if (anchorAligned) return;
            let id;
            try { id = decodeURIComponent(initialHash.slice(1)); } catch { id = initialHash.slice(1); }
            const target = document.getElementById(id);
            if (!target) { root.classList.remove('studio-direct-anchor'); return; }
            anchorAligned = true;
            target.scrollIntoView({block: 'start', behavior: 'instant'});
            requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('studio-direct-anchor')));
        }
        document.addEventListener('DOMContentLoaded', align, {once: true});
        window.addEventListener('pagereveal', align, {once: true});
    }

    function fadeIn() {
        if (arrived || !arriving || reduced.matches) return;
        arrived = true;
        root.classList.add('avci-fade-in');
        setTimeout(() => root.classList.remove('avci-fade-in'), 420);
    }

    function handleTransition(transition, recover) {
        // Skipping or aborting a native transition intentionally rejects ready.
        // Handle that promise, and use an ordinary fade if the incoming snapshot fails.
        transition.ready?.catch(() => { if (recover) fadeIn(); });
        transition.finished?.catch(() => {});
        transition.updateCallbackDone?.catch(() => {});
    }

    if (native) {
        window.addEventListener('pageswap', event => {
            const transition = event.viewTransition;
            if (!transition) return;
            handleTransition(transition, false);
            const destination = parse(event.activation?.entry?.url);
            if (reduced.matches || !allowed(current, destination)) {
                transition.skipTransition();
                return;
            }
            // Don't freeze the old cursor position into the departing snapshot.
            root.classList.remove('studio-cursor-active');
        });
        window.addEventListener('pagereveal', event => {
            const transition = event.viewTransition;
            if (transition) {
                handleTransition(transition, arriving && !reduced.matches);
                if (!arriving || reduced.matches) transition.skipTransition();
                else {
                    activeTransition = transition;
                    const release = () => { if (activeTransition === transition) activeTransition = null; };
                    transition.finished.then(release, release);
                }
            } else fadeIn();
        });
        // A quick subsequent click or key press should never have to wait for
        // a nonessential visual transition to finish.
        const interrupt = () => {
            if (!activeTransition) return;
            activeTransition.skipTransition();
            activeTransition = null;
        };
        window.addEventListener('pointerdown', interrupt, {capture: true, passive: true});
        window.addEventListener('keydown', interrupt, {capture: true});
    } else {
        document.addEventListener('DOMContentLoaded', fadeIn, {once: true});
        document.addEventListener('click', event => {
            if (event.defaultPrevented || reduced.matches || event.button !== 0 ||
                event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
            const link = event.target instanceof Element ? event.target.closest('a[href]') : null;
            if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
            const destination = parse(link.href);
            if (!allowed(current, destination)) return;
            event.preventDefault();
            if (leaving) return;
            leaving = true;
            const main = document.querySelector('main');
            if (!main) { location.assign(destination.href); return; }
            let navigated = false;
            const navigate = () => {
                if (navigated) return;
                navigated = true;
                main.removeEventListener('animationend', end);
                location.assign(destination.href);
                // If the next page is slow, don't hold a dimmed old page.
                setTimeout(() => { root.classList.remove('avci-fade-out'); leaving = false; }, 200);
            };
            const end = event => {
                if (event.target === main && event.animationName === 'avci-fade-out') navigate();
            };
            main.addEventListener('animationend', end);
            root.classList.add('avci-fade-out');
            setTimeout(navigate, 165);
        });
    }
    window.addEventListener('pageshow', event => {
        if (event.persisted) {
            root.classList.remove('avci-fade-in', 'avci-fade-out', 'studio-direct-anchor', 'studio-cursor-active');
            leaving = false;
        }
    });
})();
