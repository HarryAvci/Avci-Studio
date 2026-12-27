// AVCI STUDIO — native swipe momentum, one settling motion, idle autoplay.
(() => {
    'use strict';
    const track = document.getElementById('portfolioTrack');
    const work = document.getElementById('work');
    if (!track || !work) return;
    const originals = [...track.querySelectorAll('.portfolio-slide')];
    const tabs = [...work.querySelectorAll('.reel-tab')];
    const prev = document.getElementById('reelPrev');
    const next = document.getElementById('reelNext');
    const counter = document.getElementById('reelCount');
    const progress = document.getElementById('reelProgress');
    const controls = work.querySelector('.reel-controls');
    const tabBar = work.querySelector('.reel-tabs');
    const n = originals.length;
    if (n < 2 || tabs.length !== n || !prev || !next || !counter || !progress || !controls) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const SPEED = 100;
    const RESUME_DELAY = 450;
    const clamp = (x, min, max) => Math.max(min, Math.min(max, x));
    const logical = i => ((i % n) + n) % n;
    const now = () => performance.now();
    track.classList.add('reel-ready', 'is-continuous');

    function readyPhoto(img) {
        img.loading = 'lazy';
        img.fetchPriority = 'low';
        const slot = img.closest('.media');
        const loaded = () => {
            if (!img.naturalWidth) return;
            slot?.classList.add('has-image');
            slot?.removeAttribute('role');
            slot?.removeAttribute('aria-label');
        };
        if (img.complete) loaded();
        else img.addEventListener('load', loaded, { once: true });
        img.addEventListener('error', () => {
            slot?.classList.remove('has-image');
            img.remove();
        }, { once: true });
    }
    originals.forEach(s => s.querySelectorAll('img').forEach(readyPhoto));
    function copy(slide) {
        const clone = slide.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        clone.querySelectorAll('a').forEach(a => { a.tabIndex = -1; });
        clone.querySelectorAll('img').forEach(readyPhoto);
        return clone;
    }
    const before = originals.map(copy), after = originals.map(copy);
    track.prepend(...before);
    track.append(...after);
    const slides = [...before, ...originals, ...after];

    const pause = document.createElement('button');
    pause.type = 'button';
    pause.className = 'reel-autoplay';
    pause.textContent = 'Pause';
    pause.setAttribute('aria-label', 'Pause automatic portfolio movement');
    pause.hidden = reduced.matches;
    controls.insertBefore(pause, prev);
    prev.disabled = next.disabled = false;

    let offsets = [], loopWidth = 0, max = 0;
    let active = -1, visible = false, hovering = false, paused = false;
    let autoFrame = 0, uiFrame = 0, resumeTimer = 0, settleTimer = 0, snapFrame = 0;
    let auto = false, position = 0, lastFrame = 0;
    let mouse = null, touchCount = 0, lastInput = 0, lastScroll = 0;
    let pending = null, gesture = null, suppressClickUntil = 0;

    function measure() {
        const left = track.getBoundingClientRect().left;
        const x = track.scrollLeft;
        offsets = slides.map(s => x + s.getBoundingClientRect().left - left);
        loopWidth = offsets[n * 2] - offsets[n];
        max = Math.max(0, track.scrollWidth - track.clientWidth);
    }
    function nearest(x = track.scrollLeft) {
        let best = 0;
        for (let i = 1; i < offsets.length; i++)
            if (Math.abs(offsets[i] - x) < Math.abs(offsets[best] - x)) best = i;
        return best;
    }
    function update(i, automatic = false) {
        const category = logical(i);
        if (active === category) return;
        active = category;
        counter.setAttribute('aria-live', automatic ? 'off' : 'polite');
        counter.textContent = `${String(category + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}`;
        tabs.forEach((t, j) => t.setAttribute('aria-pressed', String(j === category)));
        // The captions are always visible; do not animate all the duplicate slides.
        progress.style.width = `${100 / n}%`;
        progress.style.transform = `translateX(${category * 100}%)`;
        const a = tabs[category].offsetLeft, b = a + tabs[category].offsetWidth;
        if (a < tabBar.scrollLeft) tabBar.scrollLeft = Math.max(0, a - 6);
        else if (b > tabBar.scrollLeft + tabBar.clientWidth) tabBar.scrollLeft = b - tabBar.clientWidth + 6;
    }
    function instant(x) {
        track.scrollLeft = clamp(x, 0, max);
    }
    function normalize(i) {
        const center = n + logical(i);
        if (i !== center) instant(offsets[center]);
        update(center);
    }
    function focusStopsAuto() {
        const focused = document.activeElement;
        return focused && focused !== work && work.contains(focused) && focused.matches(':focus-visible');
    }
    function canAuto() {
        return visible && !document.hidden && !reduced.matches && !hovering && !paused &&
            !mouse && !touchCount && !pending && !gesture && !focusStopsAuto() && loopWidth > 0;
    }
    function stopAuto() {
        clearTimeout(resumeTimer);
        if (!auto) return false;
        auto = false;
        cancelAnimationFrame(autoFrame);
        autoFrame = 0;
        track.classList.remove('is-auto-moving');
        return true;
    }
    function scheduleAuto() {
        clearTimeout(resumeTimer);
        if (!canAuto()) return;
        const wait = Math.max(0, RESUME_DELAY - (now() - Math.max(lastInput, lastScroll)));
        resumeTimer = setTimeout(startAuto, wait);
    }
    function startAuto() {
        if (auto || !canAuto()) return;
        if (now() - Math.max(lastInput, lastScroll) < RESUME_DELAY - 5) {
            scheduleAuto();
            return;
        }
        track.classList.add('is-auto-moving');
        auto = true;
        position = track.scrollLeft;
        lastFrame = 0;
        autoFrame = requestAnimationFrame(tick);
    }
    function tick(time) {
        if (!auto) return;
        if (!canAuto()) { stopAuto(); return; }
        if (!lastFrame) lastFrame = time;
        position += SPEED * Math.min(time - lastFrame, 50) / 1000;
        const beginning = offsets[n], end = beginning + loopWidth;
        if (position >= end) position -= loopWidth;
        if (position < beginning) position += loopWidth;
        instant(position);
        update(nearest(position), true);
        lastFrame = time;
        autoFrame = requestAnimationFrame(tick);
    }

    function settle() {
        clearTimeout(settleTimer);
        if (auto || snapFrame || mouse || touchCount) return;
        // Never reposition the gallery while native trackpad momentum is arriving.
        const age = now() - Math.max(lastInput, lastScroll);
        if (age < 85) { settleTimer = setTimeout(settle, 90 - age); return; }
        let i = nearest();
        if (gesture) {
            // Let the native input move freely. A short deliberate flick which
            // would otherwise fall back to its starting slide advances once.
            const g = gesture;
            gesture = null;
            const travel = track.scrollLeft - g.from;
            const direction = Math.sign(Math.abs(g.delta) >= 24 ? g.delta : travel);
            if (direction && Math.max(Math.abs(travel), Math.abs(g.delta)) >= 24 &&
                (i - g.base) * direction <= 0)
                i = clamp(g.base + direction, 0, slides.length - 1);
            if (Math.abs(track.scrollLeft - offsets[i]) > 2) { go(i); return; }
        }
        if (pending !== null && Math.abs(track.scrollLeft - offsets[pending]) <= 2) i = pending;
        pending = null;
        if (Math.abs(track.scrollLeft - offsets[i]) > 2) { go(i); return; }
        normalize(i);
        scheduleAuto();
    }
    function scheduleSettle() {
        clearTimeout(settleTimer);
        if (!snapFrame) settleTimer = setTimeout(settle, 95);
    }
    track.addEventListener('scroll', () => {
        if (auto) return;
        lastScroll = now();
        if (snapFrame) return;
        if (!uiFrame) uiFrame = requestAnimationFrame(() => {
            uiFrame = 0;
            if (!auto && pending === null) update(nearest());
        });
        scheduleSettle();
    }, { passive: true });
    track.addEventListener('scrollend', scheduleSettle, { passive: true });

    function stopSnap() {
        if (snapFrame) cancelAnimationFrame(snapFrame);
        snapFrame = 0;
        pending = null;
    }

    // A single bounded settling motion. No browser smooth-scroll requests
    // compete with native wheel momentum or an earlier button animation.
    function go(index, smooth = true) {
        stopAuto();
        stopSnap();
        clearTimeout(settleTimer);
        lastInput = now();
        gesture = null;
        const i = clamp(index, 0, slides.length - 1);
        const from = track.scrollLeft, to = clamp(offsets[i], 0, max);
        const distance = to - from;
        pending = i;
        update(i);
        function finish() {
            snapFrame = 0;
            pending = null;
            instant(to);
            normalize(i);
            scheduleAuto();
        }
        if (!smooth || reduced.matches || Math.abs(distance) < 2) { finish(); return; }
        const duration = clamp(150 + Math.abs(distance) / 7, 180, 260);
        const start = now();
        function animate(time) {
            const t = clamp((time - start) / duration, 0, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            instant(from + distance * eased);
            if (t < 1) snapFrame = requestAnimationFrame(animate);
            else finish();
        }
        snapFrame = requestAnimationFrame(animate);
    }
    function base() { return pending ?? nearest(); }
    function step(direction) {
        let i = base();
        if (i + direction < 0 || i + direction >= slides.length) {
            normalize(i);
            i = n + logical(i);
        }
        go(i + direction);
    }
    function select(category) {
        const i = base();
        const candidates = [category, n + category, 2 * n + category];
        go(candidates.reduce((a, b) => Math.abs(a - i) <= Math.abs(b - i) ? a : b));
    }
    prev.addEventListener('click', () => step(-1));
    next.addEventListener('click', () => step(1));
    tabs.forEach((tab, i) => tab.addEventListener('click', () => select(i)));
    track.addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        switch (e.key) {
            case 'ArrowRight': e.preventDefault(); step(1); break;
            case 'ArrowLeft': e.preventDefault(); step(-1); break;
            case 'Home': e.preventDefault(); select(0); break;
            case 'End': e.preventDefault(); select(n - 1); break;
        }
    });
    track.addEventListener('focusin', e => {
        if (!e.target.matches(':focus-visible')) return;
        stopAuto();
        const slide = e.target.closest('.portfolio-slide');
        if (originals.includes(slide)) go(n + originals.indexOf(slide));
    });
    work.addEventListener('focusout', scheduleAuto);
    pause.addEventListener('click', () => {
        paused = !paused;
        pause.textContent = paused ? 'Play' : 'Pause';
        pause.setAttribute('aria-label', paused ? 'Play automatic portfolio movement' : 'Pause automatic portfolio movement');
        if (paused) { stopAuto(); if (!gesture) go(nearest()); } else scheduleAuto();
    });
    track.addEventListener('pointerenter', e => {
        if (e.pointerType !== 'mouse') return;
        hovering = true;
        if (stopAuto()) go(nearest());
    });
    track.addEventListener('pointerleave', e => {
        if (e.pointerType !== 'mouse') return;
        hovering = false;
        scheduleAuto();
    });

    // Trackpad and touch use the browser's compositor and native momentum/snap.
    // This listener only suspends autoplay. It never cancels a wheel gesture.
    track.addEventListener('wheel', e => {
        if (e.ctrlKey || !(e.shiftKey || Math.abs(e.deltaX) > 0)) return;
        const units = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? track.clientWidth : 1;
        const delta = (e.deltaX || (e.shiftKey ? e.deltaY : 0)) * units;
        if (!delta || (!e.shiftKey && Math.abs(e.deltaY) > Math.abs(e.deltaX))) return;
        if (!gesture) {
            stopSnap();
            // Start from the image actually visible, not an unfinished target.
            gesture = { base: nearest(), from: track.scrollLeft, delta: 0 };
        }
        gesture.delta += delta;
        lastInput = now();
        pending = null;
        stopAuto();
        scheduleSettle();
    }, { passive: true });
    track.addEventListener('touchstart', e => {
        touchCount = e.touches.length;
        if (!gesture) {
            stopSnap();
            gesture = { base: nearest(), from: track.scrollLeft, delta: 0 };
        }
        lastInput = now();
        pending = null;
        stopAuto();
    }, { passive: true });
    function endTouch(e) {
        touchCount = e.touches.length;
        lastInput = now();
        scheduleSettle();
    }
    track.addEventListener('touchend', endTouch, { passive: true });
    track.addEventListener('touchcancel', endTouch, { passive: true });

    // Only click-and-drag needs a custom handler; never hijack a finger swipe.
    track.addEventListener('pointerdown', e => {
        if (e.pointerType !== 'mouse' || e.button !== 0 || !e.isPrimary) return;
        stopAuto();
        stopSnap();
        gesture = null;
        suppressClickUntil = 0;
        mouse = { id: e.pointerId, x: e.clientX, y: e.clientY,
            from: track.scrollLeft, base: nearest(), moved: false };
        lastInput = now();
    });
    track.addEventListener('pointermove', e => {
        if (!mouse || mouse.id !== e.pointerId) return;
        const dx = e.clientX - mouse.x;
        if (!mouse.moved) {
            if (Math.abs(dx) < 5 || Math.abs(dx) < Math.abs(e.clientY - mouse.y)) return;
            mouse.moved = true;
            track.classList.add('is-dragging');
            track.setPointerCapture(e.pointerId);
        }
        instant(clamp(mouse.from - dx, offsets[Math.max(0, mouse.base - 1)], offsets[Math.min(slides.length - 1, mouse.base + 1)]));
    });
    function endMouse(e, cancelled = false) {
        if (!mouse || mouse.id !== e.pointerId) return;
        const start = mouse;
        mouse = null;
        lastInput = now();
        if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId);
        track.classList.remove('is-dragging');
        if (start.moved) {
            suppressClickUntil = now() + 350;
            const distance = e.clientX - start.x;
            go(!cancelled && Math.abs(distance) >= 24 ? start.base + (distance < 0 ? 1 : -1) : start.base);
        } else scheduleSettle();
    }
    window.addEventListener('pointerup', e => endMouse(e));
    window.addEventListener('pointercancel', e => endMouse(e, true));
    track.addEventListener('dragstart', e => e.preventDefault());
    track.addEventListener('click', e => {
        if (e.detail && now() < suppressClickUntil) { e.preventDefault(); e.stopPropagation(); }
    }, true);

    if ('IntersectionObserver' in window) {
        // Fetch the eight unique reel images only when the gallery approaches.
        // Clones share the same URLs and stay lazy.
        const preload = new IntersectionObserver(entries => {
            if (!entries[0].isIntersecting) return;
            originals.forEach(slide => slide.querySelectorAll('img').forEach(img => { img.loading = 'eager'; }));
            preload.disconnect();
        }, { rootMargin: '400px' });
        preload.observe(track);
        new IntersectionObserver(entries => {
            visible = entries[0].isIntersecting;
            if (visible) scheduleAuto(); else stopAuto();
        }, { threshold: 0.05 }).observe(track);
    } else { visible = true; }
    let resizeTimer = 0;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        stopAuto();
        stopSnap();
        resizeTimer = setTimeout(() => {
            const category = Math.max(active, 0);
            measure();
            pending = gesture = null;
            instant(offsets[n + category]);
            scheduleAuto();
        }, 100);
    });
    reduced.addEventListener('change', () => { pause.hidden = reduced.matches; stopAuto(); if (reduced.matches && pending !== null) go(pending, false); scheduleAuto(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) stopAuto(); else scheduleAuto(); });

    measure();
    instant(offsets[n]);
    update(n);
    scheduleAuto();
})();
