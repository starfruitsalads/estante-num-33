(() => {
    const links = [...document.querySelectorAll('.navigation-link')];
    const sections = links.map((link) => document.querySelector(link.hash)).filter(Boolean);
    const edition = document.querySelector('#detalles');
    let selectedSection = null;
    let selectedScrollPosition = null;
    let framePending = false;

    function markCurrent(id) {
        links.forEach((link) => {
            if (link.hash === `#${id}`) {
                link.setAttribute('aria-current', 'location');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    }

    function updateCurrent() {
        framePending = false;

        if (selectedSection) {
            if (selectedScrollPosition === null || Math.abs(window.scrollY - selectedScrollPosition) < 2) {
                markCurrent(selectedSection.id);
                return;
            }
            selectedSection = null;
        }

        const topLine = Math.min(160, window.innerHeight * 0.25);
        let current = sections[0];
        sections.forEach((section) => {
            if (section.getBoundingClientRect().top <= topLine) current = section;
        });

        const atBottom = window.scrollY > 0 &&
            window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
        if (atBottom) current = sections[sections.length - 1];
        if (current) markCurrent(current.id);
    }

    function scheduleUpdate() {
        if (!framePending) {
            framePending = true;
            requestAnimationFrame(updateCurrent);
        }
    }

    function selectSection(section, scrollToSection = false) {
        selectedSection = section;
        selectedScrollPosition = null;
        markCurrent(section.id);
        requestAnimationFrame(() => {
            if (selectedSection !== section) return;
            if (scrollToSection) section.scrollIntoView({block: 'start', behavior: 'instant'});
            selectedScrollPosition = window.scrollY;
        });
    }

    function followHash(hash) {
        const section = sections.find((item) => `#${item.id}` === hash);
        if (!section) {
            selectedSection = null;
            scheduleUpdate();
            return;
        }
        if (section === edition) edition.open = true;
        selectSection(section, true);
    }

    document.addEventListener('click', (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        const anchor = event.target.closest('a[href^="#"]');
        if (anchor && sections.some((section) => `#${section.id}` === anchor.hash)) {
            followHash(anchor.hash);
        } else if (event.target.closest('#edition-toggle')) {
            selectSection(edition);
        }
    });

    // eso es comentario nuevo para commit
    document.querySelector('#search-input')?.addEventListener('focus', () => {
        const search = document.querySelector('#buscar');
        if (search) selectSection(search);
    });

    window.addEventListener('scroll', scheduleUpdate, {passive: true});
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', () => followHash(window.location.hash));
    edition?.addEventListener('toggle', scheduleUpdate);
    if (window.location.hash) followHash(window.location.hash);
    else updateCurrent();
})();
