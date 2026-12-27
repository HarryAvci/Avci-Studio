// Avci Studio — accessible, full-viewport photography viewer.
(() => {
    const gallery = document.querySelector('#portfolioGallery');
    if (!gallery) return;
    const viewer = document.createElement('dialog');
    if (typeof viewer.showModal !== 'function') return; // Original image links remain a fallback.

    viewer.className = 'photo-viewer';
    viewer.id = 'studioPhotoViewer';
    viewer.setAttribute('aria-label', 'Portfolio photo viewer');
    viewer.innerHTML = `
        <div class="photo-viewer-toolbar">
            <div class="photo-viewer-info" aria-live="polite" aria-atomic="true">
                <p class="photo-viewer-caption"></p>
                <span class="photo-viewer-count"></span>
            </div>
            <button type="button" class="photo-viewer-close" aria-label="Close photo viewer" autofocus>×</button>
        </div>
        <div class="photo-viewer-stage">
            <button class="photo-viewer-arrow photo-viewer-prev" type="button" aria-label="Previous photograph"><svg class="studio-arrow" aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"><path d="M21 12H3m7-7-7 7 7 7"/></svg></button>
            <figure class="photo-viewer-frame">
                <img alt="" draggable="false">
                <p class="photo-viewer-error" hidden>Unable to load this photograph. <a target="_blank" rel="noopener noreferrer">Open original.</a></p>
            </figure>
            <button class="photo-viewer-arrow photo-viewer-next" type="button" aria-label="Next photograph"><svg class="studio-arrow" aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"><path d="M3 12h18m-7-7 7 7-7 7"/></svg></button>
        </div>`;
    document.body.append(viewer);

    const photo = viewer.querySelector('img');
    const caption = viewer.querySelector('.photo-viewer-caption');
    const count = viewer.querySelector('.photo-viewer-count');
    const close = viewer.querySelector('.photo-viewer-close');
    const previous = viewer.querySelector('.photo-viewer-prev');
    const next = viewer.querySelector('.photo-viewer-next');
    const frame = viewer.querySelector('.photo-viewer-frame');
    const error = viewer.querySelector('.photo-viewer-error');
    const originalLink = error.querySelector('a');
    let photos = [];
    let selected = 0;
    let opener = null;
    let pointer = null;
    let swipe = null;
    let nearby = [];

    function imageLinks(anchor) {
        const scope = anchor.closest('#portfolioGallery, .travel-features-grid');
        if (!scope) return [];
        const selector = scope.id === 'portfolioGallery' ? '.portfolio-project > a' : '.travel-feature-image';
        return [...scope.querySelectorAll(selector)].filter(link => link.querySelector('img') && !link.closest('[hidden]'));
    }

    function displayPhoto() {
        const link = photos[selected];
        if (!link) return;
        const image = link.querySelector('img');
        const label = link.closest('figure')?.querySelector('figcaption')?.textContent.trim().replace(/\s+/g, ' ');
        const alt = image.alt || label || 'Avci Studio photograph';
        caption.textContent = label || alt;
        count.textContent = String(selected + 1).padStart(2, '0') + ' / ' + String(photos.length).padStart(2, '0');
        photo.alt = alt;
        error.hidden = true;
        photo.hidden = false;
        originalLink.href = link.href;
        if (photo.src !== link.href) photo.src = link.href;
        previous.hidden = next.hidden = photos.length < 2;

        // Preload only the neighbouring photographs after opening a viewer.
        nearby = [];
        if (photos.length > 1) {
            const neighbours = new Set([(selected + 1) % photos.length, (selected - 1 + photos.length) % photos.length]);
            for (const index of neighbours) {
                const preload = new Image();
                preload.decoding = 'async';
                preload.src = photos[index].href;
                nearby.push(preload);
            }
        }
    }

    function move(step) {
        if (photos.length < 2) return;
        selected = (selected + step + photos.length) % photos.length;
        displayPhoto();
    }

    function restore() {
        document.documentElement.classList.remove('photo-viewer-open');
        if (pointer?.parentElement === viewer) document.body.append(pointer);
        pointer = null;
        nearby = [];
        swipe = null;
        if (opener?.isConnected) opener.focus({ preventScroll: true });
        opener = null;
    }

    function open(anchor) {
        if (viewer.open) return false;
        photos = imageLinks(anchor);
        selected = photos.indexOf(anchor);
        if (selected < 0) return false;
        try {
            displayPhoto();
            viewer.showModal();
        } catch {
            return false;
        }
        opener = anchor;
        document.documentElement.classList.add('photo-viewer-open');
        pointer = document.querySelector('.studio-pointer');
        if (pointer) viewer.append(pointer);
        close.focus({ preventScroll: true });
        return true;
    }

    document.querySelectorAll('#portfolioGallery .portfolio-project > a, .travel-features-grid .travel-feature-image').forEach(anchor => {
        anchor.setAttribute('aria-haspopup', 'dialog');
        anchor.setAttribute('aria-controls', viewer.id);
    });
    document.addEventListener('click', event => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        const anchor = event.target instanceof Element && event.target.closest('#portfolioGallery .portfolio-project > a, .travel-features-grid .travel-feature-image');
        if (anchor && open(anchor)) event.preventDefault();
    });

    close.addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', restore);
    viewer.addEventListener('keydown', event => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
        } else if (event.key === 'Home' || event.key === 'End') {
            event.preventDefault();
            selected = event.key === 'Home' ? 0 : photos.length - 1;
            displayPhoto();
        }
    });
    previous.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));

    photo.addEventListener('error', () => {
        photo.hidden = true;
        error.hidden = false;
    });
    photo.addEventListener('load', () => {
        error.hidden = true;
        photo.hidden = false;
    });

    // Horizontal touch swipes change the photograph; tap controls remain available.
    frame.addEventListener('pointerdown', event => {
        if (event.pointerType !== 'touch') return;
        swipe = { id: event.pointerId, x: event.clientX, y: event.clientY };
        frame.setPointerCapture?.(event.pointerId);
    }, { passive: true });
    frame.addEventListener('pointerup', event => {
        if (!swipe || swipe.id !== event.pointerId) return;
        const dx = event.clientX - swipe.x, dy = event.clientY - swipe.y;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.35) move(dx < 0 ? 1 : -1);
        swipe = null;
    }, { passive: true });
    frame.addEventListener('pointercancel', () => { swipe = null; });
})();
