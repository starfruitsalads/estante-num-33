(() => {
    const toggleBtn = document.getElementById('sidebar-toggle');
    if (!toggleBtn) return;

    const setSidebarState = (isOpen) => {
        document.body.dataset.sidebar = isOpen ? 'open' : 'closed';
        toggleBtn.setAttribute('aria-expanded', String(isOpen));
        toggleBtn.setAttribute(
            'aria-label',
            isOpen ? 'Cerrar menú lateral' : 'Abrir menú lateral'
        );
    };

    toggleBtn.addEventListener('click', () => {
        const isCurrentlyClosed = document.body.dataset.sidebar === 'closed';
        setSidebarState(isCurrentlyClosed);
    });
})();
