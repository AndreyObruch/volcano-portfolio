(function () {
    const overlay = document.getElementById('modal');
    const box = overlay.querySelector('.modal-box');
    const scroll = document.getElementById('modalScroll');
    const closeBtn = document.getElementById('modalClose');
    const modalNum = document.getElementById('modalNum');
    const cards = document.querySelectorAll('.project-card');
    const templates = {
        history: document.getElementById('pres-history'),
        wms: document.getElementById('pres-wms'),
        volcano: document.getElementById('pres-volcano'),
        summa: document.getElementById('pres-summa'),
        stars: document.getElementById('pres-stars'),
        prompts: document.getElementById('pres-prompts'),
        footprint: document.getElementById('pres-footprint'),
        twin: document.getElementById('pres-twin'),
        crm: document.getElementById('pres-crm')
    };

    function showToast(msg) {
        let t = document.getElementById('toast');
        if (!t) {
            t = document.createElement('div');
            t.id = 'toast';
            t.className = 'toast';
            t.setAttribute('role', 'status');
            document.body.appendChild(t);
        }
        t.textContent = msg;
        t.classList.add('is-on');
        clearTimeout(t._h);
        t._h = setTimeout(() => t.classList.remove('is-on'), 2600);
    }

    function simpleContent(card) {
        const wrap = document.createElement('div');
        wrap.className = 'modal-simple';
        const h = document.createElement('h3');
        h.textContent = card.dataset.title || '';
        const p = document.createElement('p');
        p.textContent = card.dataset.desc || '';
        wrap.append(h, p);
        if (card.dataset.url) {
            const a = document.createElement('a');
            a.className = 'btn-cta';
            a.href = card.dataset.url;
            a.target = '_blank';
            a.rel = 'noopener';
            a.textContent = 'Открыть проект';
            wrap.append(a);
        }
        return wrap;
    }

    function openModal(card) {
        scroll.innerHTML = '';
        const tpl = templates[card.dataset.pres];
        scroll.appendChild(tpl ? tpl.content.cloneNode(true) : simpleContent(card));
        box.style.backgroundImage = "url('" + (card.dataset.bg || 'img/modal-bg.jpg') + "')";
        box.classList.toggle('mode-deck', card.dataset.mode === 'deck');
        if (modalNum) {
            const n = parseInt(card.dataset.num || '0', 10);
            modalNum.textContent = n > 0 ? String(n).padStart(2, '0') : '';
        }
        scroll.scrollTop = 0;
        overlay.classList.add('is-open');
        overlay.setAttribute('aria-hidden', 'false');
        document.body.classList.add('modal-open');
        closeBtn.focus();
    }

    function closeModal() {
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }

    cards.forEach((card) => {
        card.addEventListener('click', () => openModal(card));
    });

    closeBtn.addEventListener('click', closeModal);

    overlay.addEventListener('click', (e) => {
        if (!box.contains(e.target)) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
    });

    document.addEventListener('click', (e) => {
        const stub = e.target.closest('.btn-stub');
        if (stub) {
            e.preventDefault();
            e.stopPropagation();
            showToast(stub.dataset.toast || 'Ссылка появится позже.');
        }
    });
})();