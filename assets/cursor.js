// AVCI STUDIO — INTERACTIVE CURSOR

(() => {

    const supported = window.matchMedia(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
    );

    const pointer = document.createElement("div");

    pointer.className = "studio-pointer";
    pointer.setAttribute("aria-hidden", "true");

    document.body.appendChild(pointer);

    let frame = 0;
    let pending = null;
    function hideCursor() {
        if (frame) cancelAnimationFrame(frame);
        frame = 0;
        pending = null;
        document.documentElement.classList.remove(
            "studio-cursor-active"
        );
    }

    window.addEventListener("pointermove", event => {

        if (!supported.matches || event.pointerType !== "mouse") {
            hideCursor();
            return;
        }

        const target = event.target;

        if (!(target instanceof Element)) {
            hideCursor();
            return;
        }

        // Keep the normal cursor when typing

        if (target.closest("input, textarea, select, [contenteditable], .film-preview-frame.has-film")) {
            hideCursor();
            return;
        }

        const gallery = target.closest(".portfolio-track");
        pending = {
            x: event.clientX, y: event.clientY,
            interactive: Boolean(target.closest("a, button, summary")),
            gallery: Boolean(gallery && (!target.closest("a") || gallery.classList.contains("is-dragging")))
        };
        // At most one visual update per frame, even on high-rate trackpads.
        if (!frame) frame = requestAnimationFrame(() => {
            frame = 0;
            if (!pending) return;
            const {x, y, interactive, gallery} = pending;
            pointer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
            pointer.classList.toggle("is-interactive", interactive);
            pointer.classList.toggle("is-gallery", gallery);
            document.documentElement.classList.add("studio-cursor-active");
        });

    }, { passive: true });

    document.addEventListener("pointerout", event => {
        if (!event.relatedTarget) hideCursor();
    });

    // Embedded players have their own native controls and cursor.
    document.querySelectorAll(".film-preview-frame").forEach(frame => {
        frame.addEventListener("pointerenter", () => {
            if (frame.classList.contains("has-film")) hideCursor();
        });
    });

    window.addEventListener("blur", hideCursor);

    supported.addEventListener("change", hideCursor);

})();
