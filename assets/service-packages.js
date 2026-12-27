/* Native package dialog with the original expandable lists as a no-JavaScript fallback. */
(() => {
    'use strict';
    const dialog = document.getElementById('servicePackageDialog');
    const services = document.getElementById('services');
    if (!dialog || !services || typeof dialog.showModal !== 'function') return;

    const title = dialog.querySelector('#packageDialogTitle');
    const options = dialog.querySelector('.package-dialog-options');
    const close = dialog.querySelector('.package-dialog-close');
    const enquire = dialog.querySelector('.package-dialog-enquire');
    if (!title || !options || !close || !enquire) return;
    let activeEnquiry = null;
    let pointerOnBackdrop = false;
    let studioPointer = null;

    function syncPackagePointer(event) {
        // Use the event target rather than reading layout on every movement.
        if (!studioPointer) return;
        const target = event.target;
        const overLightPanel = target instanceof Element && Boolean(target.closest('.package-dialog-content')) && !target.closest('.package-dialog-enquire');
        studioPointer.classList.toggle('is-over-panel', overLightPanel);
    }

    function restoreStudioPointer() {
        if (studioPointer) studioPointer.classList.remove('is-over-panel');
        if (studioPointer?.parentElement === dialog) document.body.append(studioPointer);
        studioPointer = null;
        document.documentElement.classList.remove('package-dialog-open');
    }

    function closePackages() {
        if (dialog.open) dialog.close();
        restoreStudioPointer();
    }

    services.querySelectorAll('.service').forEach(article => {
        const details = article.querySelector('.service-packages');
        const packageList = details?.querySelector('.package-list');
        const enquiryButton = article.querySelector('button[data-service]');
        const heading = article.querySelector('h3');
        if (!details || !packageList || !enquiryButton || !heading) return;

        const serviceName = heading.textContent.trim().replace(/\.$/, '');
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'package-trigger';
        button.setAttribute('aria-haspopup', 'dialog');
        button.setAttribute('aria-controls', dialog.id);
        button.setAttribute('aria-label', 'Explore ' + serviceName + ' packages');
        button.textContent = 'Explore packages';
        const arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.innerHTML = '<svg class="studio-arrow" aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter"><path d="M4 20 20 4M12 4h8v8"/></svg>';
        button.append(arrow);

        button.addEventListener('click', event => {
            if (dialog.open) return;
            const list = packageList.cloneNode(true);
            list.className = 'package-dialog-list';
            title.textContent = (serviceName === 'Events' ? 'Event' : serviceName) + ' packages';
            options.replaceChildren(list);
            activeEnquiry = enquiryButton;
            try {
                dialog.showModal();
                document.documentElement.classList.add('package-dialog-open');
                studioPointer = document.querySelector('.studio-pointer');
                if (studioPointer) {
                    dialog.append(studioPointer);
                    // One hit test when opening; subsequent moves use the event target.
                    const initialTarget = document.elementFromPoint(event.clientX, event.clientY);
                    studioPointer.classList.toggle('is-over-panel', Boolean(initialTarget?.closest('.package-dialog-content')) && !initialTarget?.closest('.package-dialog-enquire'));
                }
            } catch {
                // If a browser cannot open the native dialog, retain the original disclosure.
                details.hidden = false;
                details.open = true;
                button.hidden = true;
            }
        });

        const actions = document.createElement('div');
        actions.className = 'service-actions';
        article.insertBefore(actions, details);
        actions.append(button, enquiryButton);
        details.hidden = true;
    });

    close.addEventListener('click', closePackages);
    dialog.addEventListener('close', () => {
        if (!dialog.open) restoreStudioPointer();
    });
    dialog.addEventListener('pointermove', syncPackagePointer, { passive: true });
    dialog.addEventListener('pointerdown', event => {
        pointerOnBackdrop = event.target === dialog;
    });
    dialog.addEventListener('click', event => {
        if (pointerOnBackdrop && event.target === dialog) closePackages();
        pointerOnBackdrop = false;
    });
    enquire.addEventListener('click', () => {
        const selected = activeEnquiry;
        closePackages();
        // Re-use the existing enquiry action, preserving the form's service selection.
        if (selected) selected.click();
    });
})();
