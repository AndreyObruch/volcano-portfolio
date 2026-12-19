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
        a.textContent = '\u041e\u0442\u043a\u0440\u044b\u0442\u044c \u043f\u0440\u043e\u0435\u043a\u0442';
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
        showToast(stub.dataset.toast || '\u0421\u0441\u044b\u043b\u043a\u0430 \u043f\u043e\u044f\u0432\u0438\u0442\u0441\u044f \u043f\u043e\u0437\u0436\u0435.');
    }
});
/* ===== order feature (all pages that load scripts.js) ===== */
const YANDEX_ORDER_FORM = 'https://forms.yandex.ru/u/6b229ce71f1eb5556376976c?iframe=1';
const YANDEX_EMBED_JS = 'https://forms.yandex.ru/_static/embed.js';
function loadEmbed() {
    if (document.getElementById('yaFormEmbed')) return;
    const s = document.createElement('script');
    s.id = 'yaFormEmbed';
    s.src = YANDEX_EMBED_JS;
    s.async = true;
    document.head.appendChild(s);
}
function initOrder() {
    if (document.getElementById('ordOverlay')) return;
    const st = document.createElement('style');
    st.id = 'ordStyles';
    st.textContent = ''
        + '#toast{z-index:500;}'
        + '.ord-nav-btn{display:inline-block;padding:.4rem 1.3rem;border:1px solid var(--gold);border-radius:999px;background:linear-gradient(180deg,rgba(240,180,41,.28),rgba(240,180,41,.14));color:#ffe9a8;font-size:.92rem;font-family:var(--font-body);cursor:pointer;box-shadow:0 0 14px rgba(240,180,41,.4),inset 0 0 8px rgba(255,233,168,.2);transition:background .3s,box-shadow .3s,transform .2s;}'
        + '.ord-nav-btn:hover{background:linear-gradient(180deg,rgba(240,180,41,.42),rgba(240,180,41,.2));color:#fff;box-shadow:0 0 20px rgba(255,217,122,.6);transform:translateY(-1px);}'
        + '.btn-cta.ord-hero-btn{border-color:var(--gold);background:linear-gradient(180deg,rgba(240,180,41,.28),rgba(240,180,41,.14));color:#ffe9a8;box-shadow:0 0 14px rgba(240,180,41,.4),inset 0 0 8px rgba(255,233,168,.2);}'
        + '.btn-cta.ord-hero-btn:hover{background:linear-gradient(180deg,rgba(240,180,41,.42),rgba(240,180,41,.2));color:#fff;box-shadow:0 0 20px rgba(255,217,122,.6);transform:translateY(-1px);}'
        + '.ord-overlay{position:fixed;inset:0;z-index:400;display:flex;align-items:center;justify-content:center;padding:4vh 4vw;background:rgba(2,8,5,.86);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s;}'
        + '.ord-overlay.open{opacity:1;visibility:visible;}'
        + '.ord-box{position:relative;width:min(860px,94vw);max-height:88vh;display:flex;flex-direction:column;border:1px solid rgba(255,217,122,.4);border-radius:12px;background:linear-gradient(180deg,rgba(8,30,20,.96),rgba(4,14,9,.96));box-shadow:0 0 50px rgba(0,0,0,.7),0 0 30px rgba(240,180,41,.15);transform:scale(.96);transition:transform .3s;overflow:hidden;}'
        + '.ord-overlay.open .ord-box{transform:scale(1);}'
        + '.ord-head{padding:1.4rem 2rem 1rem;border-bottom:1px solid rgba(255,217,122,.2);flex:0 0 auto;}'
        + '.ord-kicker{font-family:var(--font-mono);font-size:.7rem;letter-spacing:3px;text-transform:uppercase;color:var(--comp);}'
        + '.ord-head h2{font-family:var(--font-display);font-weight:600;font-size:clamp(1.3rem,3vw,1.8rem);margin:.4rem 0 0;background:linear-gradient(180deg,#ffe9a8,#e0a92e);-webkit-background-clip:text;background-clip:text;color:transparent;}'
        + '.ord-close{position:absolute;top:14px;right:16px;width:38px;height:38px;border-radius:999px;border:1px solid rgba(255,217,122,.5);background:rgba(6,26,18,.8);color:#fffdf2;font-size:1.25rem;cursor:pointer;z-index:2;}'
        + '.ord-close:hover{background:rgba(240,180,41,.3);}'
        + '.ord-body{flex:1 1 auto;min-height:0;overflow-y:auto;padding:0;scrollbar-width:thin;scrollbar-color:var(--gold) rgba(255,255,255,.06);}'
        + '.ord-body::-webkit-scrollbar{width:10px;}'
        + '.ord-body::-webkit-scrollbar-track{background:rgba(255,255,255,.05);}'
        + '.ord-body::-webkit-scrollbar-thumb{background:linear-gradient(#f0b429,#8a6a1f);border-radius:8px;border:2px solid rgba(0,0,0,.4);}'
        + '.ord-frame{display:block;width:100%;border:0;background:#0E1411;}'
        + '.ord-top{position:fixed;right:18px;bottom:22px;z-index:350;width:46px;height:46px;display:flex;align-items:center;justify-content:center;border:1px solid var(--gold);border-radius:999px;background:rgba(6,26,18,.86);color:#ffe9a8;font-size:1.2rem;line-height:1;cursor:pointer;box-shadow:0 0 14px rgba(240,180,41,.4),inset 0 0 8px rgba(255,233,168,.18);opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .3s,visibility .3s,transform .3s,background .3s,box-shadow .3s;pointer-events:none;}'
        + '.ord-top.show{opacity:1;visibility:visible;transform:translateY(0);pointer-events:auto;}'
        + '.ord-top:hover{background:rgba(240,180,41,.28);color:#fff;box-shadow:0 0 20px rgba(255,217,122,.6);}'
        + '@media (max-width:720px){.ord-head{padding-left:1.2rem;padding-right:1.2rem;}.btn-cta.ord-hero-btn{margin-top:.7rem;}'
        + '.header{padding:0 4%;}.logo img{height:28px;}'
        + '.nav{flex-wrap:nowrap;overflow-x:auto;overflow-y:hidden;justify-content:flex-start;gap:.4rem;scrollbar-width:none;-webkit-overflow-scrolling:touch;}'
        + '.nav::-webkit-scrollbar{display:none;}'
        + '.nav a,.nav .ord-nav-btn{flex:0 0 auto;padding:.3rem .8rem;font-size:.8rem;white-space:nowrap;}'
        + '.ord-top{right:14px;bottom:16px;width:42px;height:42px;}}';
    document.head.appendChild(st);

    const ov = document.createElement('div');
    ov.className = 'ord-overlay';
    ov.id = 'ordOverlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.setAttribute('aria-label', '\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0437\u0430\u043a\u0430\u0437');
    ov.innerHTML = ''
        + '<div class="ord-box">'
        + '<button class="ord-close" id="ordClose" type="button" aria-label="\u0417\u0430\u043a\u0440\u044b\u0442\u044c">&#215;</button>'
        + '<div class="ord-head"><span class="ord-kicker">Volcano Portfolio &#183; \u0437\u0430\u043a\u0430\u0437</span><h2>\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0437\u0430\u043a\u0430\u0437</h2></div>'
        + '<div class="ord-body" id="ordBody"></div>'
        + '</div>';
    document.body.appendChild(ov);
    const body = ov.querySelector('#ordBody');

    let lastFocus = null;
    let io = null;

    function trimFooter(iframe) {
        if (io) io.disconnect();
        let lastH = null;
        io = new MutationObserver(() => {
            const h = parseFloat(iframe.style.height) || 0;
            if (h <= 0 || h === lastH) return;
            const fh = window.innerWidth <= 720 ? 104 : 64;
            lastH = h - fh > 120 ? h - fh : 120;
            iframe.style.height = lastH + 'px';
        });
        io.observe(iframe, { attributes: true, attributeFilter: ['style'] });
    }

    function renderFrame() {
        body.innerHTML = '<iframe class="ord-frame" id="ordFrame" src="' + YANDEX_ORDER_FORM + '" title="\u042f\u043d\u0434\u0435\u043a\u0441-\u0444\u043e\u0440\u043c\u0430 \u0437\u0430\u043a\u0430\u0437\u0430" allowtransparency="true"></iframe>';
        const iframe = body.querySelector('#ordFrame');
        trimFooter(iframe);
        loadEmbed();
        body.scrollTop = 0;
    }
    function open() {
        lastFocus = document.activeElement;
        renderFrame();
        ov.classList.add('open');
        document.body.style.overflow = 'hidden';
        const c = ov.querySelector('#ordClose');
        if (c) c.focus();
    }
    function close() {
        ov.classList.remove('open');
        document.body.style.overflow = '';
        if (io) { io.disconnect(); io = null; }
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
        b.textContent = '\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0437\u0430\u043a\u0430\u0437';
        b.addEventListener('click', open);
        nav.appendChild(b);
    }
    const hero = document.querySelector('.hl-content');
    if (hero) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn-cta ord-hero-btn';
        b.textContent = '\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0437\u0430\u043a\u0430\u0437';
        b.addEventListener('click', open);
        hero.appendChild(b);
    }
    const cta = document.querySelector('.cta-row');
    if (cta) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'btn-cta ord-hero-btn';
        b.style.marginLeft = '0';
        b.textContent = '\u0421\u0434\u0435\u043b\u0430\u0442\u044c \u0437\u0430\u043a\u0430\u0437';
        b.addEventListener('click', open);
        cta.appendChild(b);
    }
}
function initTop() {
    if (document.getElementById('ordTop')) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.id = 'ordTop';
    b.className = 'ord-top';
    b.setAttribute('aria-label', '\u041d\u0430\u0432\u0435\u0440\u0445');
    b.innerHTML = '&#8593;';
    b.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
    document.body.appendChild(b);
    const onScroll = () => b.classList.toggle('show', window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
}
/* project-modal contact links -> open order form instead of navigating away */
document.addEventListener('click', function (e) {
    const a = e.target && e.target.closest ? e.target.closest('#modal a[href="contact.html"]') : null;
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    const navBtn = document.querySelector('.ord-nav-btn');
    if (navBtn) navBtn.click();
});

initOrder();
initTop();
})();