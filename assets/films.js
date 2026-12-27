/*
  AVCI STUDIO — FILM PREVIEWS

  Paste a YouTube video link between the quotation marks for each category.
  Regular video links, youtu.be links, Shorts, live links and video IDs work.
  Leave an entry empty until your own film is ready.
*/
const studioFilms = {
    showreel: "",
    events: "",
    travel: "",
    commercial: "",
    hospitality: ""
};

(() => {
    const validId = /^[A-Za-z0-9_-]{11}$/;

    function youtubeId(value) {
        const input = typeof value === "string" ? value.trim() : "";
        if (validId.test(input)) return input;
        if (!input) return null;

        try {
            const url = new URL(input);
            if (url.protocol !== "https:" && url.protocol !== "http:") return null;
            const host = url.hostname.toLowerCase();
            const parts = url.pathname.split("/").filter(Boolean);
            let id = null;

            if (host === "youtu.be" || host === "www.youtu.be") {
                id = parts[0];
            } else if (["youtube.com", "www.youtube.com", "m.youtube.com", "youtube-nocookie.com", "www.youtube-nocookie.com"].includes(host)) {
                if (parts[0] === "watch") id = url.searchParams.get("v");
                else if (["embed", "shorts", "live"].includes(parts[0])) id = parts[1];
            }

            return typeof id === "string" && validId.test(id) ? id : null;
        } catch {
            return null;
        }
    }

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const configured = [];

    for (const frame of document.querySelectorAll("[data-film-slot]")) {
        const value = studioFilms[frame.dataset.filmSlot];
        const id = youtubeId(value);

        if (!id) {
            if (typeof value === "string" && value.trim()) console.warn("Avci Studio: check the YouTube video link for " + frame.dataset.filmSlot + ".");
            continue;
        }

        // A direct link is also available if YouTube disables embedding.
        const watchLink = document.createElement("a");
        watchLink.href = "https://www.youtube.com/watch?v=" + id;
        watchLink.target = "_blank";
        watchLink.rel = "noopener noreferrer";
        watchLink.textContent = "Watch on YouTube ";
        watchLink.insertAdjacentHTML("beforeend", '<svg class="studio-arrow" aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 20 20 4M12 4h8v8"/></svg>');
        frame.closest("figure")?.querySelector("figcaption")?.append(watchLink);

        configured.push({ frame, id });
    }

    function loadFilm(frame, id) {
        if (frame.classList.contains("has-film")) return;

        const params = new URLSearchParams({
            autoplay: reducedMotion.matches ? "0" : "1",
            mute: "1",
            playsinline: "1",
            loop: reducedMotion.matches ? "0" : "1",
            playlist: id,
            controls: "1",
            rel: "0"
        });
        const player = document.createElement("iframe");
        player.title = frame.dataset.filmTitle || "Avci Studio film";
        player.src = "https://www.youtube-nocookie.com/embed/" + id + "?" + params;
        player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
        player.allowFullscreen = true;
        player.referrerPolicy = "strict-origin-when-cross-origin";

        frame.classList.add("has-film");
        frame.replaceChildren(player);
    }

    // Wait until each player is on screen before loading YouTube or autoplaying.
    if ("IntersectionObserver" in window) {
        const ids = new Map(configured.map(({ frame, id }) => [frame, id]));
        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                loadFilm(entry.target, ids.get(entry.target));
                observer.unobserve(entry.target);
            }
        }, { threshold: 0.15 });

        configured.forEach(({ frame }) => observer.observe(frame));
    } else {
        configured.forEach(({ frame, id }) => loadFilm(frame, id));
    }
})();
