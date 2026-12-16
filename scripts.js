(function () {
    /* ===== shared modal (projects page only) ===== */
    const overlay = document.getElementById('modal');
    const box = overlay ? overlay.querySelector('.modal-box') : null;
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

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy(text));
        }
        return Promise.resolve(legacyCopy(text));
    }
    function legacyCopy(text) {
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.setAttribute('readonly', '');
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            document.body.appendChild(ta);
            ta.select();
            const ok = document.execCommand('copy');
            document.body.removeChild(ta);
            return ok;
        } catch (e) { return false; }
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
        if (!overlay || !box || !scroll) return;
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
        if (closeBtn) closeBtn.focus();
    }

    function closeModal() {
        if (!overlay) return;
        overlay.classList.remove('is-open');
        overlay.setAttribute('aria-hidden', 'true');
        document.body.classList.remove('modal-open');
    }

    if (overlay && box && scroll && closeBtn) {
        cards.forEach((card) => card.addEventListener('click', () => openModal(card)));
        closeBtn.addEventListener('click', closeModal);
        overlay.addEventListener('click', (e) => { if (!box.contains(e.target)) closeModal(); });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
        });
    }

    document.addEventListener('click', (e) => {
        const stub = e.target.closest('.btn-stub');
        if (stub) {
            e.preventDefault();
            e.stopPropagation();
            showToast(stub.dataset.toast || 'Ссылка появится позже.');
        }
    });

    /* ===== order feature (all pages that load scripts.js) ===== */
    const ORDER_MAIL = 'obruch-andrey@yandex.ru';
    const YANDEX_ORDER_FORM = ''; // embed-ссылка Яндекс-формы вшивается отдельным шагом
    const ORDER_TYPES = [
        { id: 'landing', name: 'Лендинг', hint: 'Одностраничный сайт под задачу', icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 13h6M7 16h9"/>' },
        { id: 'multipage', name: 'Многостраничник', hint: 'Разделы, навигация, контент', icon: '<rect x="3" y="3" width="13" height="13" rx="2"/><rect x="8" y="8" width="13" height="13" rx="2"/>' },
        { id: 'shop', name: 'Интернет-магазин', hint: 'Каталог, корзина, оплата', icon: '<circle cx="9" cy="20" r="1.6"/><circle cx="17" cy="20" r="1.6"/><path d="M3 4h2l2.4 12h10.2L20 8H6"/>' },
        { id: 'design', name: 'Дизайн любой сложности', hint: 'Figma / Tilda, макеты, прототипы', icon: '<path d="M12 19l7-7-4-4-7 7-1 5z"/><path d="M15 8l1.5-1.5a2.1 2.1 0 0 1 3 3L18 11"/><path d="M4 20h16"/>' },
        { id: 'app', name: 'Приложение', hint: 'Веб-приложение, агент, MVP', icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 8h18M8 12l-2 2 2 2M13 12l2 2-2 2"/>' },
        { id: 'research', name: 'Исследование', hint: 'Поиск, анализ, проверяемые источники', icon: '<circle cx="10" cy="10" r="6"/><path d="M14.5 14.5L20 20M8 10h4M10 8v4"/>' },
        { id: 'image', name: 'Генерация изображения', hint: 'Обложки, иллюстрации, концепты', icon: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M3 17l6-5 4 3 4-4 4 4"/>' },
        { id: 'video', name: 'Генерация видео', hint: 'Ролики, аватары, монтаж', icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>' },
        { id: 'audio', name: 'Генерация аудио', hint: 'Озвучка, TTS, джинглы', icon: '<path d="M4 10v4M8 7v10M12 4v16M16 7v10M20 10v4"/>' },
        { id: 'text', name: 'Генерация текста', hint: 'Статьи, сценарии, промпты', icon: '<path d="M6 3h9l4 4v14H6z"/><path d="M9 9h7M9 13h7M9 17h5"/>' }
    ];

    function initOrder() {
        if (document.getElementById('ordOverlay')) return;
        const st = document.createElement('style');
        st.id = 'ordStyles';
        st.textContent = ''
            + '#toast{z-index:500;}'
            + '.ord-nav-btn{display:inline-block;padding:.4rem 1.3rem;border:1px solid var(--gold);border-radius:999px;background:linear-gradient(180deg,rgba(240,180,41,.28),rgba(240,180,41,.14));color:#ffe9a8;font-size:.92rem;font-family:var(--font-body);cursor:pointer;box-shadow:0 0 14px rgba(240,180,41,.4),inset 0 0 8px rgba(255,233,168,.2);transition:background .3s,box-shadow .3s,transform .2s;}'
            + '.ord-nav-btn:hover{background:linear-gradient(180deg,rgba(240,180,41,.42),rgba(240,180,41,.2));color:#fff;box-shadow:0 0 20px rgba(255,217,122,.6);transform:translateY(-1px);}'
            + '.ord-hero-btn{margin-left:.9rem;background:rgba(240,180,41,.16);border-color:rgba(255,217,122,.8);color:#ffe9a8;}'
            + '.ord-overlay{position:fixed;inset:0;z-index:400;display:flex;align-items:center;justify-content:center;padding:4vh 4vw;background:rgba(2,8,5,.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s;}'
            + '.ord-overlay.open{opacity:1;visibility:visible;}'
            + '.ord-box{position:relative;width:min(860px,94vw);max-height:88vh;display:flex;flex-direction:column;border:1px solid rgba(255,217,122,.4);border-radius:12px;background:linear-gradient(180deg,rgba(8,30,20,.96),rgba(4,14,9,.96));box-shadow:0 0 50px rgba(0,0,0,.7),0 0 30px rgba(240,180,41,.15);transform:scale(.96);transition:transform .3s;overflow:hidden;}'
            + '.ord-overlay.open .ord-box{transform:scale(1);}'
            + '.ord-head{padding:1.6rem 2rem 1rem;border-bottom:1px solid rgba(255,217,122,.2);}'
            + '.ord-kicker{font-family:var(--font-mono);font-size:.7rem;letter-spacing:3px;text-transform:uppercase;color:var(--comp);}'
            + '.ord-head h2{font-family:var(--font-display);font-weight:600;font-size:clamp(1.3rem,3vw,1.8rem);margin:.4rem 0 0;background:linear-gradient(180deg,#ffe9a8,#e0a92e);-webkit-background-clip:text;background-clip:text;color:transparent;}'
            + '.ord-close{position:absolute;top:14px;right:16px;width:38px;height:38px;border-radius:999px;border:1px solid rgba(255,217,122,.5);background:rgba(6,26,18,.8);color:#fffdf2;font-size:1.25rem;cursor:pointer;z-index:2;}'
            + '.ord-close:hover{background:rgba(240,180,41,.3);}'
            + '.ord-body{padding:1.4rem 2rem 1.8rem;overflow-y:auto;scrollbar-width:thin;scrollbar-color:var(--gold) rgba(255,255,255,.06);}'
            + '.ord-body::-webkit-scrollbar{width:10px;}'
            + '.ord-body::-webkit-scrollbar-track{background:rgba(255,255,255,.05);border-radius:8px;}'
            + '.ord-body::-webkit-scrollbar-thumb{background:linear-gradient(#f0b429,#8a6a1f);border-radius:8px;border:2px solid rgba(0,0,0,.4);}'
            + '.ord-label{font-family:var(--font-mono);font-size:.72rem;letter-spacing:2px;text-transform:uppercase;color:var(--comp);margin:0 0 .7rem;}'
            + '.ord-types{display:grid;grid-template-columns:repeat(2,1fr);gap:.7rem;margin-bottom:1.4rem;}'
            + '.ord-type{display:flex;gap:.7rem;align-items:flex-start;text-align:left;padding:.8rem .9rem;border:1px solid rgba(255,217,122,.25);border-radius:8px;background:rgba(6,26,18,.5);color:#cfe0d6;cursor:pointer;font:inherit;transition:border-color .25s,box-shadow .25s,transform .2s,background .25s;}'
            + '.ord-type svg{width:22px;height:22px;flex:0 0 auto;stroke:var(--gold-light);fill:none;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round;margin-top:.1rem;}'
            + '.ord-type b{display:block;color:#fff;font-size:.92rem;font-weight:600;}'
            + '.ord-type span{display:block;font-size:.76rem;color:#9fb3bd;margin-top:.15rem;line-height:1.4;}'
            + '.ord-type:hover{border-color:rgba(255,217,122,.6);transform:translateY(-2px);}'
            + '.ord-type.sel{border-color:var(--gold);background:rgba(240,180,41,.14);box-shadow:0 0 16px rgba(240,180,41,.3),inset 0 0 10px rgba(255,233,168,.12);}'
            + '.ord-type.sel svg{stroke:#ffe9a8;}'
            + '.ord-grid{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;margin-bottom:.8rem;}'
            + '.ord-field{display:flex;flex-direction:column;gap:.3rem;}'
            + '.ord-field.full{grid-column:1/-1;}'
            + '.ord-field label{font-family:var(--font-mono);font-size:.7rem;letter-spacing:1px;text-transform:uppercase;color:#9fb3bd;}'
            + '.ord-field input,.ord-field textarea{padding:.6rem .8rem;border:1px solid rgba(255,217,122,.3);border-radius:6px;background:rgba(4,14,9,.7);color:#eafff3;font-family:var(--font-body);font-size:.95rem;transition:border-color .25s,box-shadow .25s;}'
            + '.ord-field textarea{min-height:84px;resize:vertical;}'
            + '.ord-field input:focus,.ord-field textarea:focus{outline:none;border-color:var(--gold);box-shadow:0 0 12px rgba(240,180,41,.3);}'
            + '.ord-field.err input{border-color:rgba(255,77,141,.7);box-shadow:0 0 10px rgba(255,77,141,.3);}'
            + '.ord-err{display:none;font-family:var(--font-mono);font-size:.74rem;color:#ff9db8;margin:.2rem 0 .8rem;}'
            + '.ord-err.on{display:block;}'
            + '.ord-actions{display:flex;flex-wrap:wrap;gap:.8rem;align-items:center;margin-top:1rem;}'
            + '.ord-submit{padding:.7rem 1.8rem;border:1px solid var(--gold);border-radius:999px;background:linear-gradient(180deg,rgba(240,180,41,.3),rgba(240,180,41,.16));color:#ffe9a8;font-size:.95rem;font-family:var(--font-body);cursor:pointer;box-shadow:0 0 16px rgba(240,180,41,.35);transition:background .3s,box-shadow .3s;}'
            + '.ord-submit:hover{background:linear-gradient(180deg,rgba(240,180,41,.45),rgba(240,180,41,.24));color:#fff;box-shadow:0 0 22px rgba(255,217,122,.55);}'
            + '.ord-copy{padding:.7rem 1.4rem;border:1px solid rgba(255,217,122,.5);border-radius:999px;background:transparent;color:var(--gold-light);font-size:.9rem;font-family:var(--font-mono);cursor:pointer;transition:background .3s;}'
            + '.ord-copy:hover{background:rgba(255,217,122,.12);color:#fff;}'
            + '.ord-done{display:none;margin-top:1.1rem;padding:1rem 1.2rem;border:1px solid rgba(47,224,138,.5);border-radius:8px;background:rgba(47,224,138,.1);color:#d2f5e2;font-size:.92rem;line-height:1.6;}'
            + '.ord-done.on{display:block;}'
            + '.ord-done b{color:#7ef0b0;}'
            + '.ord-done .ord-channels{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:.7rem;}'
            + '.ord-done .ord-channels a{font-family:var(--font-mono);font-size:.74rem;padding:.35rem .9rem;border:1px solid rgba(47,224,138,.5);border-radius:999px;color:#7ef0b0;text-decoration:none;transition:background .25s;}'
            + '.ord-done .ord-channels a:hover{background:rgba(47,224,138,.16);color:#fff;}'
            + '.ord-frame{width:100%;height:62vh;border:1px solid rgba(255,217,122,.3);border-radius:8px;background:#0b160f;}'
            + '@media (max-width:720px){.ord-types{grid-template-columns:1fr;}.ord-grid{grid-template-columns:1fr;}.ord-head,.ord-body{padding-left:1.2rem;padding-right:1.2rem;}.ord-hero-btn{margin-left:0;margin-top:.7rem;}}';
        document.head.appendChild(st);

        const ov = document.createElement('div');
        ov.className = 'ord-overlay';
        ov.id = 'ordOverlay';
        ov.setAttribute('role', 'dialog');
        ov.setAttribute('aria-modal', 'true');
        ov.setAttribute('aria-label', 'Сделать заказ');
        ov.innerHTML = ''
            + '<div class="ord-box">'
            + '<button class="ord-close" id="ordClose" type="button" aria-label="Закрыть">&#215;</button>'
            + '<div class="ord-head"><span class="ord-kicker">Volcano Portfolio &#183; заказ</span><h2>Сделать заказ</h2></div>'
            + '<div class="ord-body" id="ordBody"></div>'
            + '</div>';
        document.body.appendChild(ov);
        const body = ov.querySelector('#ordBody');

        let selected = null;
        let lastFocus = null;

        function fieldHtml(id, label, type, ph, full) {
            return '<div class="ord-field' + (full ? ' full' : '') + '" id="fw-' + id + '"><label for="of-' + id + '">' + label + '</label>'
                + (type === 'textarea'
                    ? '<textarea id="of-' + id + '" placeholder="' + ph + '"></textarea>'
                    : '<input id="of-' + id + '" type="' + type + '" placeholder="' + ph + '" autocomplete="off">')
                + '</div>';
        }

        function renderForm() {
            body.innerHTML = ''
                + '<p class="ord-label">Вид заказа</p>'
                + '<div class="ord-types" id="ordTypes" role="radiogroup" aria-label="Вид заказа">'
                + ORDER_TYPES.map(t => '<button class="ord-type" type="button" role="radio" aria-checked="false" data-id="' + t.id + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + t.icon + '</svg><span><b>' + t.name + '</b><span>' + t.hint + '</span></span></button>').join('')
                + '</div>'
                + '<p class="ord-label">Контакты</p>'
                + '<div class="ord-grid">'
                + fieldHtml('name', 'ФИО *', 'text', 'Как к вам обращаться', true)
                + fieldHtml('phone', 'Телефон', 'tel', '+7 ...')
                + fieldHtml('email', 'Почта', 'email', 'you@mail.ru')
                + fieldHtml('max', 'MAX', 'text', 'ссылка или имя в MAX')
                + fieldHtml('tg', 'Telegram', 'text', '@username')
                + fieldHtml('vk', 'ВКонтакте', 'text', 'vk.ru/...')
                + fieldHtml('details', 'Детали задачи', 'textarea', 'Сроки, референсы, объём — всё, что поможет оценить работу', true)
                + '</div>'
                + '<p class="ord-err" id="ordErr"></p>'
                + '<div class="ord-actions">'
                + '<button class="ord-submit" id="ordSubmit" type="button">Отправить заказ</button>'
                + '<button class="ord-copy" id="ordCopy" type="button">Скопировать заявку</button>'
                + '</div>'
                + '<div class="ord-done" id="ordDone"></div>';
            body.querySelectorAll('.ord-type').forEach(btn => {
                btn.addEventListener('click', () => {
                    selected = btn.dataset.id;
                    body.querySelectorAll('.ord-type').forEach(b => {
                        const on = b === btn;
                        b.classList.toggle('sel', on);
                        b.setAttribute('aria-checked', on ? 'true' : 'false');
                    });
                    clearErr();
                });
            });
            body.querySelector('#ordSubmit').addEventListener('click', submit);
            body.querySelector('#ordCopy').addEventListener('click', () => {
                copyText(buildText()).then(ok => showToast(ok ? 'Заявка скопирована — отправьте удобным каналом' : 'Не удалось скопировать'));
            });
            ['name', 'phone', 'email', 'max', 'tg', 'vk'].forEach(id => {
                const el = body.querySelector('#of-' + id);
                if (el) el.addEventListener('input', clearErr);
            });
        }

        function renderFrame() {
            body.innerHTML = '<iframe class="ord-frame" src="' + YANDEX_ORDER_FORM + '" title="Яндекс-форма заказа" loading="lazy"></iframe>';
        }

        function val(id) {
            const el = body.querySelector('#of-' + id);
            return el ? el.value.trim() : '';
        }
        function typeName() {
            const t = ORDER_TYPES.find(x => x.id === selected);
            return t ? t.name : '';
        }
        function buildText() {
            const lines = ['Заказ с сайта Volcano Portfolio', 'Вид заказа: ' + (typeName() || '—'), 'ФИО: ' + (val('name') || '—')];
            if (val('phone')) lines.push('Телефон: ' + val('phone'));
            if (val('email')) lines.push('Почта: ' + val('email'));
            if (val('max')) lines.push('MAX: ' + val('max'));
            if (val('tg')) lines.push('Telegram: ' + val('tg'));
            if (val('vk')) lines.push('ВКонтакте: ' + val('vk'));
            if (val('details')) lines.push('Детали: ' + val('details'));
            return lines.join('\n');
        }
        function clearErr() {
            const e = body.querySelector('#ordErr');
            if (e) { e.classList.remove('on'); e.textContent = ''; }
            body.querySelectorAll('.ord-field.err').forEach(f => f.classList.remove('err'));
        }
        function fail(msg, ids) {
            const e = body.querySelector('#ordErr');
            e.textContent = msg;
            e.classList.add('on');
            (ids || []).forEach(id => {
                const w = body.querySelector('#fw-' + id);
                if (w) w.classList.add('err');
            });
        }
        function submit() {
            clearErr();
            if (!selected) { fail('Выберите вид заказа.', []); return; }
            if (!val('name')) { fail('Укажите ФИО.', ['name']); return; }
            if (!val('phone') && !val('email') && !val('max') && !val('tg') && !val('vk')) {
                fail('Оставьте хотя бы один канал связи: телефон, почту или мессенджер.', ['phone', 'email', 'max', 'tg', 'vk']);
                return;
            }
            const text = buildText();
            copyText(text);
            const href = 'mailto:' + ORDER_MAIL + '?subject=' + encodeURIComponent('Заказ: ' + typeName() + ' — ' + val('name')) + '&body=' + encodeURIComponent(text);
            window.location.href = href;
            const done = body.querySelector('#ordDone');
            done.innerHTML = '<b>Заявка собрана и скопирована в буфер.</b> Открылся почтовый клиент с готовым письмом. Если он не открылся — отправьте заявку любым каналом: текст уже в буфере обмена.'
                + '<div class="ord-channels">'
                + '<a href="https://max.ru/u/f9LHodD0cOKWcntss65WVoA8o01KDEMvTbo-1hdPmdqGAmrMUkt2fN1V4Ew" target="_blank" rel="noopener">MAX</a>'
                + '<a href="https://t.me/Volcano1965" target="_blank" rel="noopener">Telegram</a>'
                + '<a href="https://vk.ru/andrey_obruch" target="_blank" rel="noopener">ВКонтакте</a>'
                + '<a href="' + href + '">Открыть почту ещё раз</a>'
                + '</div>';
            done.classList.add('on');
            showToast('Заявка скопирована — отправьте удобным каналом');
        }

        function open() {
            lastFocus = document.activeElement;
            if (YANDEX_ORDER_FORM) renderFrame(); else renderForm();
            ov.classList.add('open');
            document.body.style.overflow = 'hidden';
            const c = ov.querySelector('#ordClose');
            if (c) c.focus();
        }
        function close() {
            ov.classList.remove('open');
            document.body.style.overflow = '';
            if (lastFocus && lastFocus.focus) lastFocus.focus();
        }
        ov.querySelector('#ordClose').addEventListener('click', close);
        ov.addEventListener('click', (e) => { if (e.target === ov) close(); });
        document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && ov.classList.contains('open')) close(); });

        const nav = document.querySelector('.header .nav');
        if (nav) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'ord-nav-btn';
            b.textContent = 'Сделать заказ';
            b.addEventListener('click', open);
            nav.appendChild(b);
        }
        const hero = document.querySelector('.hl-content');
        if (hero) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'btn-cta ord-hero-btn';
            b.textContent = 'Сделать заказ';
            b.addEventListener('click', open);
            hero.appendChild(b);
        }
        const cta = document.querySelector('.cta-row');
        if (cta) {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'btn-cta ord-hero-btn';
            b.style.marginLeft = '0';
            b.textContent = 'Сделать заказ';
            b.addEventListener('click', open);
            cta.appendChild(b);
        }
    }

    initOrder();
})();