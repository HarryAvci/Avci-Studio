/* Avci Studio — live Melbourne local time (including daylight saving). */
(() => {
    const clocks = [...document.querySelectorAll("[data-melbourne-clock]")];
    if (!clocks.length) return;

    const format = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Australia/Melbourne",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hourCycle: "h23"
    });
    let timer;

    function updateClock() {
        clearTimeout(timer);
        const now = new Date();
        const time = format.format(now);

        for (const clock of clocks) {
            clock.textContent = time;
            clock.dateTime = time;
            clock.closest(".studio-clock").hidden = false;
        }

        // Synchronise with the next real second, not a drifting counter.
        // Refresh immediately when visitors return to the page.
        if (!document.hidden) {
            timer = setTimeout(updateClock, 1000 - now.getMilliseconds());
        }
    }

    document.addEventListener("visibilitychange", updateClock);
    window.addEventListener("pageshow", updateClock);
    updateClock();
})();
