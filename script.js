(() => {
    const onScroll = () => document.body.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const shots = [...document.querySelectorAll('.figure img, .graphic-card img')];
    if (!shots.length) return;

    const box = document.createElement('div');
    box.className = 'lightbox';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-modal', 'true');
    box.setAttribute('aria-label', 'Скриншот целиком');
    box.innerHTML = '<button class="lightbox-close" type="button" aria-label="Закрыть">✕</button><img alt="">';
    document.body.appendChild(box);

    const big = box.querySelector('img');
    const closeBtn = box.querySelector('.lightbox-close');
    let last = null;

    const open = img => {
        last = img;
        big.src = img.currentSrc || img.src;
        big.alt = img.alt || '';
        box.classList.add('is-open');
        document.body.classList.add('lightbox-lock');
        closeBtn.focus({ preventScroll: true });
    };

    const close = () => {
        box.classList.remove('is-open');
        document.body.classList.remove('lightbox-lock');
        if (last) last.focus({ preventScroll: true });
    };

    shots.forEach(img => {
        img.tabIndex = 0;
        img.setAttribute('role', 'button');
        img.setAttribute('aria-label', img.alt ? `Открыть скриншот: ${img.alt}` : 'Открыть скриншот');
        img.addEventListener('click', () => open(img));
        img.addEventListener('keydown', event => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                open(img);
            }
        });
    });

    closeBtn.addEventListener('click', close);
    box.addEventListener('click', event => {
        if (event.target === box) close();
    });
    document.addEventListener('keydown', event => {
        if (!box.classList.contains('is-open')) return;
        if (event.key === 'Escape') {
            close();
            return;
        }
        if (event.key === 'Tab') {
            event.preventDefault();
            closeBtn.focus({ preventScroll: true });
        }
    });
})();
