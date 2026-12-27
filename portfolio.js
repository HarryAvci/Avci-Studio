/*
  AVCI STUDIO — INDIVIDUAL PORTFOLIO GALLERIES

  Main and detail photos from images.js automatically appear in their category.

  Add as many additional photos as you like:
  1. Save your JPG/WebP/PNG in assets/photos/.
  2. Add one entry to the appropriate list below, for example:
     { file: "events-03.jpg", alt: "Describe the event photo", caption: "Event photography." },
  3. Save and refresh. No other HTML needs changing.

  Only publish photos you have permission to use.
*/
const additionalPortfolioPhotos = {
    events: [
        {"file":"web-events-formal-portrait.jpg","alt":"Man in a white dress shirt and black tie posing in a warmly lit interior","position":"50% 50%","width":1269,"height":1900,"caption":"Event portrait."},
        {"file":"web-events-themed-celebration-portrait.jpg","alt":"Two guests in vintage-inspired attire at a celebration","position":"60% 48%","width":1900,"height":1269,"caption":"Celebration portrait."},
        {"file":"web-events-live-music-group.jpg","alt":"Musicians and audience gathered for a group photograph","position":"50% 45%","width":1900,"height":1266,"caption":"Live music event."},
        {"file":"web-events-taekwondo-competition.jpg","alt":"Two taekwondo athletes sparring during a sporting event","position":"50% 50%","width":1900,"height":1269,"caption":"Taekwondo competition."},
        {"file":"web-events-candid-conversation.jpg","alt":"Guest laughing during a conversation at an evening function","position":"55% 45%","width":1900,"height":1269,"caption":"Candid moments."},
        {"file":"web-events-dancing-couple.jpg","alt":"Couple dancing hand in hand in front of guests","position":"50% 50%","width":1900,"height":1269,"caption":"Dancing."},
        {"file":"web-events-group-portrait-colour.jpg","alt":"Guests posing together against festive lighting","position":"50% 45%","width":1900,"height":1269,"caption":"Group portrait."},
        {"file":"web-events-live-performance-behind-drums.jpg","alt":"View of a live music performance from behind the drum kit","position":"50% 50%","width":1900,"height":1266,"caption":"Behind the drums."},
        {"file":"web-events-vintage-themed-group.jpg","alt":"Guests in vintage-inspired dress posing at a function","position":"50% 42%","width":1900,"height":1269,"caption":"Vintage attire."},
        {"file":"web-events-themed-celebration-cake.jpg","alt":"Decorated celebration cake featuring a character sculpture","position":"50% 50%","width":1900,"height":1266,"caption":"Celebration cake."},
        {"file":"web-events-friends-group-portrait.jpg","alt":"Four guests posing together during an evening event","position":"50% 42%","width":1900,"height":1269,"caption":"Guest portrait."},
        {"file":"web-events-candid-guest-interaction.jpg","alt":"Guests talking around a table during a celebration","position":"50% 45%","width":1900,"height":1269,"caption":"Guest interactions."},
        {"file":"web-events-evening-group-portrait.jpg","alt":"Group of guests posing under decorative evening lights","position":"50% 45%","width":1900,"height":1269,"caption":"Evening function."},
        {"file":"web-events-drum-kit-performance.jpg","alt":"Drummer beside his kit under red stage curtains","position":"50% 43%","width":1900,"height":1266,"caption":"Live performance."},
        {"file":"web-events-dance-floor-movement.jpg","alt":"Guests watching two dancers in motion","position":"50% 50%","width":1900,"height":1269,"caption":"Dance floor moments."},
    ],
    travel: [
        {"file":"web-travel-coastal-cliffs-beach.jpg","alt":"Dramatic green coastal cliffs above a sheltered turquoise beach","position":"50% 55%","width":1520,"height":1900,"caption":"Coastal cliffs."},
        {"file":"web-travel-dubai-aquarium.jpg","alt":"Person standing in a blue aquarium tunnel with rays overhead","caption":"Dubai Aquarium.","position":"50% 50%","width":1520,"height":1900},
        {"file":"web-travel-mountain-fjord-boat.jpg","alt":"Boat on a fjord framed by steep forested and snow-capped mountains","position":"50% 56%","width":1520,"height":1900,"caption":"New Zealand cruise."},
        {"file":"web-travel-snow-covered-old-town.jpg","alt":"Snow-covered historic city rooftops and a clock tower","position":"50% 42%","width":1520,"height":1900,"caption":"Winter cityscape."},
        {"file":"web-travel-shoreline-sunset.jpg","alt":"Orange sunset reflected across a calm shoreline","caption":"Sunset.","position":"50% 55%","width":1520,"height":1900},
        {"file":"web-travel-ornate-domed-interior.jpg","alt":"Ornate domed interior illuminated by golden chandeliers","position":"50% 50%","width":1520,"height":1900,"caption":"Historic architecture."},
        {"file":"web-travel-desert-quad-bike.jpg","alt":"Quad bike rider on orange sand dunes under a clear sky","position":"50% 60%","width":1519,"height":1900,"caption":"Desert adventure."},
        {"file":"web-travel-mountain-reflections.jpg","alt":"Snowy peaks reflected in still water","caption":"Mountain reflections.","position":"50% 53%","width":1520,"height":1900},
        {"file":"web-travel-winter-architecture.jpg","alt":"Snow-covered historic building with blue window shutters","caption":"Winter architecture.","position":"50% 50%","width":1520,"height":1900},
        {"file":"web-travel-coastal-lookout.jpg","alt":"Rocky island and coastal lookout beneath a cloudy sky","caption":"Coastal lookout.","position":"50% 60%","width":1519,"height":1900},
        {"file":"web-travel-snowy-mountain-range.jpg","alt":"Snow-covered mountain peaks seen across a forested landscape","position":"50% 45%","width":1520,"height":1900,"caption":"Mountain peaks."},
        {"file":"web-travel-historic-courtyard.jpg","alt":"Person standing in a historic Gothic courtyard","caption":"Historic courtyard.","position":"50% 50%","width":1520,"height":1900},
        {"file":"web-travel-winter-lake.jpg","alt":"Quiet lake framed by snow-dusted trees and misty mountains","position":"50% 53%","width":1520,"height":1900,"caption":"Winter lake."},
        {"file":"web-travel-alpine-valley.jpg","alt":"Snow-capped mountain slopes surrounding a green valley","caption":"Mountain valley.","position":"50% 50%","width":1520,"height":1900},
    ],
    commercial: [
        {"file":"web-commercial-braveheart-gym-apparel.jpg","alt":"Muay Thai athlete wearing a Braveheart gym shirt","position":"50% 36%","width":1269,"height":1900,"caption":"Braveheart Muay Thai."},
        {"file":"web-commercial-stage-portrait.jpg","alt":"Performer in a yellow jacket standing beside a microphone under red stage lights","position":"50% 50%","width":1269,"height":1900,"caption":"On stage."},
        {"file":"web-commercial-braveheart-pad-training.jpg","alt":"Athletes practising Muay Thai strikes and pad work in the ring","position":"50% 52%","width":1269,"height":1900,"caption":"Pad work."},
        {"file":"web-commercial-braveheart-heavy-bag.jpg","alt":"Muay Thai athlete training with a heavy punching bag","position":"50% 50%","width":1269,"height":1900,"caption":"Heavy bag training."},
        {"file":"web-commercial-braveheart-coach-ring.jpg","alt":"Coach with training pads at the corner of a boxing ring","position":"50% 53%","width":1269,"height":1900,"caption":"Training session."},
        {"file":"web-commercial-production-portrait.jpg","alt":"Performer posing in front of a camera on a warmly lit stage","position":"50% 50%","width":1269,"height":1900,"caption":"Behind the scenes."},
        {"file":"web-commercial-braveheart-team-portrait.jpg","alt":"Braveheart Muay Thai team at the gym","position":"50% 55%","width":1269,"height":1900,"caption":"Team portrait."},
    ],
    hospitality: [
        {"file":"web-hospitality-shared-dining.jpg","alt":"Guests enjoying shared food during a catered function","position":"50% 55%","width":1900,"height":1269,"caption":"Shared dining."},
        {"file":"web-hospitality-celebration-cake-detail.jpg","alt":"Floral cake and decorated cookies at a celebration dessert table","position":"48% 50%","width":1900,"height":1269,"caption":"Celebration details."},
    ]
};

// Editorial spreads are applied in photo order. Additional photos flow into new spreads.
const portfolioSpreads = {
    events: [["row",2],["story",3],["row",3],["row",2],["row",3],["row",2],["row",2]],
    travel: [["row",3],["row",4],["row",2],["row",4],["row",3]],
    commercial: [["row",2],["row",3],["row",4]],
    hospitality: [["mosaic",4]]
};

(() => {
    const category = document.body.dataset.portfolio;
    const gallery = document.getElementById('portfolioGallery');
    const empty = document.getElementById('portfolioEmpty');
    if (!gallery || !empty || !Object.hasOwn(additionalPortfolioPhotos, category)) return;

    const shared = typeof studioPhotos === 'object' ? studioPhotos : {};
    const photos = [
        shared[category + '-main'],
        shared[category + '-detail'],
        ...additionalPortfolioPhotos[category]
    ].filter(photo => photo && typeof photo.file === 'string' && photo.file.trim());

    // Reuse the static gallery as a no-JavaScript fallback. Keep the configuration in sync
    // when photos are added or replaced; never hide lazy-loaded images before they load.
    const existing = new Map([...gallery.querySelectorAll('[data-photo-file]')].map(figure => [figure.dataset.photoFile, figure]));
    const figures = new Map();
    const refreshEmpty = () => { empty.hidden = figures.size > 0; };
    let layoutReady = false;
    let layoutFrame = 0;

    // Build visually varied spreads without cropping, reordering, or duplicating the photos.
    function arrangeGallery() {
        layoutFrame = 0;
        const items = [...figures.values()];
        const rows = [];
        let offset = 0;
        function addSpread(kind, count) {
            const row = items.slice(offset, offset + count);
            if (!row.length) return;
            if (row.length < count) kind = row.length === 1 ? 'single' : 'row';
            rows.push({ kind, row });
            offset += row.length;
        }
        for (const [kind, count] of portfolioSpreads[category] || []) addSpread(kind, count);
        // Keep future additions balanced, even when the final spread contains only one image.
        while (offset < items.length) {
            const remaining = items.length - offset;
            if (remaining === 1) addSpread('single', 1);
            else if (remaining === 2 || remaining === 4) addSpread('row', 2);
            else addSpread('row', 3);
        }
        gallery.classList.add('editorial-gallery');
        const existingRows = [...gallery.querySelectorAll(':scope > .portfolio-spread')];
        const alreadyArranged = existingRows.length === rows.length &&
            gallery.querySelectorAll('.portfolio-project').length === items.length &&
            rows.every(({ kind, row }, index) => {
                const spread = existingRows[index];
                return spread.classList.contains('portfolio-spread--' + kind) &&
                    spread.children.length === row.length &&
                    row.every((figure, position) => spread.children[position] === figure);
            });
        // Static HTML already has the curated composition: don't move images unnecessarily.
        if (!alreadyArranged) {
            const spreads = document.createDocumentFragment();
            for (const { kind, row } of rows) {
                const spread = document.createElement('div');
                spread.className = 'portfolio-spread portfolio-spread--' + kind;
                spread.append(...row);
                spreads.append(spread);
            }
            gallery.replaceChildren(spreads, empty);
        }
        // Ratio-based columns keep the photographs' top and bottom edges aligned.
        // For a stacked spread, account for both the gutters and caption space.
        [...gallery.querySelectorAll(':scope > .portfolio-spread')].forEach((spread, index) => {
            const { kind, row } = rows[index];
            const ratios = row.map(figure => {
                const img = figure.querySelector('img');
                const width = Number(img.getAttribute('width')) || img.naturalWidth;
                const height = Number(img.getAttribute('height')) || img.naturalHeight;
                return width > 0 && height > 0 ? width / height : 1.5;
            });
            let columns = ratios.map(ratio => 'minmax(0, ' + ratio.toFixed(7) + 'fr)').join(' ');
            if (kind === 'story' || kind === 'mosaic') {
                const n = ratios.length - 1;
                const r = ratios[0];
                const d = 1 + r * ratios.slice(1).reduce((sum, ratio) => sum + 1 / ratio, 0);
                columns = 'minmax(0,1fr) minmax(0,calc(' + (100/d).toFixed(7) + '% - ' +
                    ((1 + r*(n-1))/d).toFixed(7) + ' * var(--gallery-gap) - ' +
                    (r*(n-1)/d).toFixed(7) + ' * var(--gallery-caption-height)))';
            }
            spread.style.setProperty('--spread-columns', columns);
        });
        refreshEmpty();
    }
    function scheduleLayout() {
        if (layoutReady && !layoutFrame) layoutFrame = requestAnimationFrame(arrangeGallery);
    }
    const imagePath = file => 'assets/photos/' + encodeURIComponent(file);

    for (const photo of photos) {
        const file = photo.file.trim();
        if (figures.has(file)) continue;
        const alt = typeof photo.alt === 'string' ? photo.alt.trim() : '';
        const label = typeof photo.caption === 'string' ? photo.caption.trim() : alt;
        const figure = existing.get(file) || document.createElement('figure');
        figure.className = 'portfolio-project';
        figure.dataset.photoFile = file;
        figure.hidden = false;

        const link = figure.querySelector('a') || document.createElement('a');
        link.href = imagePath(file);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const img = link.querySelector('img') || document.createElement('img');
        img.alt = alt || 'Avci Studio portfolio photograph';
        img.decoding = 'async';
        img.loading = figures.size < 3 ? 'eager' : 'lazy';
        if (Number.isInteger(photo.width) && Number.isInteger(photo.height)) {
            img.width = photo.width;
            img.height = photo.height;
        }
        const removeBroken = () => {
            figure.remove();
            figures.delete(file);
            refreshEmpty();
            scheduleLayout();
            console.warn('Portfolio photo not found: ' + file);
        };
        img.addEventListener('error', removeBroken, { once: true });
        if (!photo.width || !photo.height) img.addEventListener('load', scheduleLayout, { once: true });
        if (!img.parentElement) link.append(img);
        if (!link.parentElement) figure.append(link);
        const caption = figure.querySelector('figcaption') || document.createElement('figcaption');
        if (label) {
            caption.textContent = label;
            if (!caption.parentElement) figure.append(caption);
        } else caption.remove();

        figures.set(file, figure);
        if (img.getAttribute('src') !== imagePath(file)) img.src = imagePath(file);
    }

    arrangeGallery();
    let removed = false;
    for (const [file, figure] of figures) {
        const img = figure.querySelector('img');
        if (img.complete && !img.naturalWidth) {
            figure.remove();
            figures.delete(file);
            removed = true;
        }
    }
    layoutReady = true;
    if (removed) arrangeGallery();
})();
