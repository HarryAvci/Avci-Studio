/*
  AVCI STUDIO — ADD YOUR PHOTOGRAPHY HERE

  1. Put a JPG, WebP or PNG into assets/photos/.
  2. Enter its exact filename in the corresponding "file" field below.
  3. Use "caption" for the visible gallery label; "alt" describes the photo for screen readers.
  4. Refresh your browser. Leave file: "" to keep a portfolio placeholder.
  The homepage hero is loaded directly in index.html so it appears before JavaScript.

  Example:
    "travel-main": { file: "coastal-campaign.jpg", alt: "Coastal landscape at sunrise", position: "50% 50%" },
  position: "50% 20%" moves the crop upwards; "50% 50%" centres it.
  Keep filenames simple (lowercase, hyphens, no spaces).
*/
const studioPhotos = {
  "commercial-main": {"file":"web-commercial-automotive-mountain-backdrop.jpg","alt":"Mercedes SUV parked against a mountain and lake backdrop","caption":"Automotive photography.","position":"50% 66%","width":1520,"height":1900},
  "commercial-detail": {"file":"web-commercial-braveheart-athlete-portrait.jpg","alt":"Muay Thai athlete in a fighting stance inside the ring","position":"50% 35%","width":1269,"height":1900,"caption":"Athlete portrait."},
  "hospitality-main": {"file":"web-hospitality-dessert-table.jpg","alt":"Styled dessert table with decorated cakes, cookies and flowers","position":"50% 51%","width":1900,"height":1269,"caption":"Dessert table."},
  "hospitality-detail": {"file":"web-hospitality-catered-sliders.jpg","alt":"Artfully arranged mini sliders and catered refreshments","position":"50% 55%","width":1900,"height":1266,"caption":"Event catering."},
  "travel-main": {"file":"web-travel-phillip-island.jpg","alt":"Night sky over Phillip Island, Australia","position":"50% 60%","width":1469,"height":2200,"caption":"Phillip Island, Australia."},
  "travel-detail": {"file":"web-travel-dubai.jpg","alt":"Dubai cityscape, United Arab Emirates","position":"50% 50%","width":1600,"height":2000,"caption":"Dubai, UAE."},
  "advertising-main": {"file":"","alt":"","position":"50% 50%"},
  "advertising-detail": {"file":"","alt":"","position":"50% 50%"},
  "events-main": {"file":"web-events-dance-floor-celebration.jpg","alt":"Couple dancing as guests gather around the dance floor","position":"50% 55%","width":1900,"height":1269,"caption":"Dance floor."},
  "events-detail": {"file":"web-events-live-music-drummer.jpg","alt":"Smiling drummer performing on stage beneath warm red lighting","position":"50% 40%","width":1900,"height":1266,"caption":"Live music."},
  "founder-headshot": {"file":"web-headshot.jpg","alt":"Harry Avci, Founder of Avci Studio","position":"50% 50%","width":935,"height":1400},
};

// Image loading. The homepage has real static photographs for instant first paint.
for (const [slotName, photo] of Object.entries(studioPhotos)) {
  const slot = document.querySelector('[data-media-slot="' + slotName + '"]');
  if (!slot) continue;
  let image = slot.querySelector('img.slot-photo');
  if (!photo.file.trim()) {
    image?.remove();
    slot.classList.remove('has-image');
    continue;
  }
  if (!image) image = document.createElement('img');
  image.className = 'slot-photo';
  image.alt = photo.alt.trim() || (slot.getAttribute('aria-label') || '').replace(/ placeholder$/, '');
  image.style.objectPosition = photo.position || '50% 50%';
  image.loading = 'lazy';
  image.decoding = 'async';
  if (photo.width && photo.height) {
    image.width = photo.width;
    image.height = photo.height;
  }
  const reveal = () => {
    if (!image.naturalWidth) return;
    slot.classList.add('has-image');
    slot.removeAttribute('role');
    slot.removeAttribute('aria-label');
  };
  const broken = () => {
    image.remove();
    slot.classList.remove('has-image');
    console.warn('Avci Studio: image not found in assets/photos/ — ' + photo.file);
  };
  image.addEventListener('load', reveal, {once: true});
  image.addEventListener('error', broken, {once: true});
  if (!image.parentElement) slot.append(image);
  const url = 'assets/photos/' + encodeURIComponent(photo.file.trim());
  if (image.getAttribute('src') !== url) image.src = url;
  else if (image.complete) {
    if (image.naturalWidth) reveal(); else broken();
  }
}
