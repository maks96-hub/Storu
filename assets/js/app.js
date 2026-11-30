/* STORU — логика сайта: каталог, фильтры, корзина, избранное, поиск, модальное окно. */
(function () {
  const art = window.StoruArt;
  const PRODUCTS = window.STORU_PRODUCTS;
  const CATS = window.STORU_CATEGORIES;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const fmt = n => n.toLocaleString('ru-RU') + ' ₽';
  const FREE_SHIP = 50000;
  const PAGE = 8;

  /* ---------- Хранилище (с защитой от приватного режима) ---------- */
  const store = {
    get(k, d) { try { return JSON.parse(localStorage.getItem('storu:' + k)) ?? d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('storu:' + k, JSON.stringify(v)); } catch (e) { /* ignore */ } }
  };
  let cart = store.get('cart', []).filter(i => byId[i.id]);
  let favs = new Set(store.get('favs', []).filter(id => byId[id]));
  const state = { cat: 'all', sort: 'pop', shown: PAGE, color: {} };

  const render = (p, ci = 0) => art[p.art](p.colors[ci][1]);

  /* ---------- Hero ---------- */
  $('#scene').innerHTML = art.room();
  $$('.hotspot').forEach(b => b.addEventListener('click', () => openModal(b.dataset.product)));
  $('#collectionArt').innerHTML = art.lounge('#E2D8C6');

  /* ---------- Комнаты ---------- */
  const rooms = [
    { name: 'Гостиная', cat: 'sofas', a: art.sofa('#CBB89A'), bg: '#DCD3C2', big: true },
    { name: 'Спальня', cat: 'beds', a: art.bed('#9AA3A1', '#D9C9AE'), bg: '#D9DCD5' },
    { name: 'Столовая', cat: 'tables', a: art.table('#B4865A'), bg: '#E5D6C2' },
    { name: 'Кресла', cat: 'chairs', a: art.armchair('#C29A43'), bg: '#E3DCCB' },
    { name: 'Свет', cat: 'light', a: art.pendant('#2F3A33'), bg: '#D6D1C4' }
  ];
  $('#roomsGrid').innerHTML = rooms.map(r => {
    const n = PRODUCTS.filter(p => p.cat === r.cat).length;
    return `<button class="room reveal${r.big ? ' room--big' : ''}" style="background:${r.bg}" data-filter="${r.cat}">
      <span><span class="room__name">${r.name}</span><span class="room__count" style="display:block">${n} ${plural(n, 'предмет', 'предмета', 'предметов')}</span></span>
      <span class="room__art" aria-hidden="true">${r.a}</span></button>`;
  }).join('');

  function plural(n, one, few, many) {
    const m10 = n % 10, m100 = n % 100;
    if (m10 === 1 && m100 !== 11) return one;
    if (m10 >= 2 && m10 <= 4 && (m100 < 10 || m100 >= 20)) return few;
    return many;
  }

  /* ---------- Каталог ---------- */
  const chips = $('#chips');
  chips.innerHTML = CATS.map(c => {
    const n = c.id === 'all' ? PRODUCTS.length : PRODUCTS.filter(p => p.cat === c.id).length;
    return `<button class="chip" role="tab" data-cat="${c.id}" aria-selected="${c.id === state.cat}">${c.name}<small>${n}</small></button>`;
  }).join('');
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip'); if (!b) return;
    setCat(b.dataset.cat);
  });
  $('#sort').addEventListener('change', e => { state.sort = e.target.value; state.shown = PAGE; renderGrid(); });
  $('#moreBtn').addEventListener('click', () => { state.shown += PAGE; renderGrid(); });

  function setCat(cat, scroll) {
    state.cat = cat; state.shown = PAGE;
    $$('.chip', chips).forEach(c => c.setAttribute('aria-selected', c.dataset.cat === cat));
    renderGrid();
    if (scroll) $('#catalog').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  }

  document.addEventListener('click', e => {
    const f = e.target.closest('[data-filter]');
    if (f) { e.preventDefault(); setCat(f.dataset.filter, true); closeAll(); }
  });

  function listFiltered() {
    let list = PRODUCTS.filter(p => state.cat === 'all' || p.cat === state.cat);
    if (state.sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    if (state.sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
    if (state.sort === 'new') list = [...list].sort((a, b) => (b.badge === 'Новинка') - (a.badge === 'Новинка'));
    return list;
  }

  function cardHTML(p) {
    const ci = state.color[p.id] || 0;
    const sale = p.badge && p.badge.startsWith('−');
    return `<article class="card-p" data-id="${p.id}">
      <div class="card-p__media" style="background:${p.bg}">
        <div class="art" data-open="${p.id}">${render(p, ci)}</div>
        ${p.badge ? `<span class="card-p__badge${sale ? ' card-p__badge--sale' : ''}">${p.badge}</span>` : ''}
        <button class="icon-btn card-p__fav${favs.has(p.id) ? ' is-on' : ''}" data-fav="${p.id}" aria-label="В избранное" aria-pressed="${favs.has(p.id)}">
          <svg viewBox="0 0 24 24"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg></button>
        <button class="card-p__add" data-add="${p.id}">В корзину</button>
      </div>
      <div class="card-p__body">
        <div class="card-p__row">
          <h3 class="card-p__name"><button data-open="${p.id}">${p.name}</button></h3>
          <span class="card-p__price">${fmt(p.price)}${p.old ? `<s>${fmt(p.old)}</s>` : ''}</span>
        </div>
        <p class="card-p__type">${p.type}</p>
        <div class="dots" role="group" aria-label="Цвет">
          ${p.colors.map((c, i) => `<button style="background-color:${c[1]}" data-color="${i}" aria-pressed="${i === ci}" aria-label="${c[0]}" title="${c[0]}"></button>`).join('')}
        </div>
      </div>
    </article>`;
  }

  function renderGrid() {
    const list = listFiltered();
    $('#catalogCount').textContent = list.length;
    $('#grid').innerHTML = list.slice(0, state.shown).map(cardHTML).join('');
    $('#moreBtn').parentElement.hidden = list.length <= state.shown;
  }

  $('#grid').addEventListener('click', e => {
    const card = e.target.closest('.card-p'); if (!card) return;
    const p = byId[card.dataset.id];
    const dot = e.target.closest('[data-color]');
    if (dot) {
      const ci = +dot.dataset.color; state.color[p.id] = ci;
      $$('[data-color]', card).forEach(d => d.setAttribute('aria-pressed', d === dot));
      $('.art', card).innerHTML = render(p, ci);
      return;
    }
    if (e.target.closest('[data-fav]')) return toggleFav(p.id);
    if (e.target.closest('[data-add]')) return addToCart(p.id, state.color[p.id] || 0);
    if (e.target.closest('[data-open]')) openModal(p.id);
  });

  /* ---------- Избранное ---------- */
  function toggleFav(id) {
    favs.has(id) ? favs.delete(id) : favs.add(id);
    store.set('favs', [...favs]);
    $$(`[data-fav="${id}"]`).forEach(b => { b.classList.toggle('is-on', favs.has(id)); b.setAttribute('aria-pressed', favs.has(id)); });
    if (current && current.id === id) $('#mFav').classList.toggle('is-on', favs.has(id));
    updateCounts('fav');
    toast(favs.has(id) ? `«${byId[id].name}» в избранном` : 'Удалено из избранного');
  }
  $('#favBtn').addEventListener('click', () => {
    if (!favs.size) return toast('В избранном пока пусто — нажмите ♡ на карточке');
    const names = [...favs].map(id => byId[id].name).join(', ');
    toast('Избранное: ' + names);
  });

  /* ---------- Корзина ---------- */
  function addToCart(id, ci = 0) {
    const ex = cart.find(i => i.id === id && i.ci === ci);
    ex ? ex.qty++ : cart.push({ id, ci, qty: 1 });
    saveCart(); updateCounts('cart');
    toast(`«${byId[id].name}» добавлен в корзину`, 'Открыть', openCart);
  }
  function saveCart() { store.set('cart', cart); renderCart(); }
  function cartTotal() { return cart.reduce((s, i) => s + byId[i.id].price * i.qty, 0); }

  function renderCart() {
    const total = cartTotal();
    const left = FREE_SHIP - total;
    $('#ship').innerHTML = cart.length
      ? `${left > 0 ? `До бесплатной доставки осталось <b>${fmt(left)}</b>` : '<b>Доставка бесплатная</b> 🎉'.replace(' 🎉', '')}
         <div class="bar"><i style="width:${Math.min(100, total / FREE_SHIP * 100)}%"></i></div>`
      : '';
    $('#ship').hidden = !cart.length;
    $('#cartList').innerHTML = cart.length ? cart.map((i, k) => {
      const p = byId[i.id];
      return `<li class="citem" data-k="${k}">
        <div class="citem__img" style="background:${p.bg}">${render(p, i.ci)}</div>
        <div><b>${p.name}</b><small>${p.type} · ${p.colors[i.ci][0]}</small>
          <div class="qty"><button data-q="-1" aria-label="Меньше">−</button><span>${i.qty}</span><button data-q="1" aria-label="Больше">+</button></div></div>
        <div><span class="citem__price">${fmt(p.price * i.qty)}</span><button class="citem__rm" data-rm>Удалить</button></div>
      </li>`;
    }).join('') : `<li class="empty"><p>Корзина пуста</p><p>Начните с дивана — с него начинается любая гостиная.</p>
        <a href="#catalog" class="btn btn--primary" data-filter="sofas">Перейти к диванам</a></li>`;
    $('#cartFoot').innerHTML = cart.length ? `
      <div class="drawer__total"><span>Итого</span><b>${fmt(total)}</b></div>
      <button class="btn btn--primary btn--full" id="checkout">Оформить заказ</button>
      <p class="form__note">Рассрочка 0% — от ${fmt(Math.ceil(total / 12))} в месяц</p>` : '';
    $('#cartFoot').hidden = !cart.length;
  }
  $('#cartList').addEventListener('click', e => {
    const li = e.target.closest('.citem'); if (!li) return;
    const item = cart[+li.dataset.k];
    const q = e.target.closest('[data-q]');
    if (q) { item.qty += +q.dataset.q; if (item.qty < 1) cart.splice(+li.dataset.k, 1); }
    if (e.target.closest('[data-rm]')) cart.splice(+li.dataset.k, 1);
    saveCart(); updateCounts();
  });
  $('#cartFoot').addEventListener('click', e => {
    if (e.target.id !== 'checkout') return;
    cart = []; saveCart(); updateCounts(); closeAll();
    toast('Спасибо! Менеджер свяжется с вами в течение 15 минут');
  });

  function updateCounts(bump) {
    const c = cart.reduce((s, i) => s + i.qty, 0);
    const cc = $('#cartCount'), fc = $('#favCount');
    cc.textContent = c; cc.hidden = !c;
    fc.textContent = favs.size; fc.hidden = !favs.size;
    const el = bump === 'cart' ? cc : bump === 'fav' ? fc : null;
    if (el) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }

  /* ---------- Оверлеи ---------- */
  const overlay = $('#overlay'), drawer = $('#cart'), modal = $('#modal');
  let lastFocus = null;
  function openCart() {
    closeAll(true); lastFocus = document.activeElement;
    overlay.hidden = false; drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    setTimeout(() => $('[data-close]', drawer).focus(), 50);
  }
  function closeAll(silent) {
    overlay.hidden = true; modal.hidden = true;
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden', 'true');
    $('#mnav').hidden = true; $('#burger').setAttribute('aria-expanded', 'false');
    document.body.classList.remove('lock'); current = null;
    if (!silent && lastFocus) lastFocus.focus?.();
  }
  $('#cartBtn').addEventListener('click', openCart);
  overlay.addEventListener('click', () => closeAll());
  $$('[data-close]').forEach(b => b.addEventListener('click', () => closeAll()));
  modal.addEventListener('click', e => { if (e.target === modal) closeAll(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { closeAll(); closeSearch(); }
    if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(); }
  });

  $('#burger').addEventListener('click', () => {
    const nav = $('#mnav'), open = nav.hidden;
    closeAll(true); closeSearch();
    nav.hidden = !open; $('#burger').setAttribute('aria-expanded', open);
    document.body.classList.toggle('lock', open);
  });
  $$('#mnav a').forEach(a => a.addEventListener('click', () => closeAll(true)));

  /* ---------- Модальное окно товара ---------- */
  let current = null;
  function openModal(id) {
    const p = byId[id]; if (!p) return;
    closeAll(true); lastFocus = document.activeElement;
    current = { id, ci: state.color[id] || 0 };
    $('#mType').textContent = p.type;
    $('#mTitle').textContent = p.name;
    $('#mRating').textContent = `★ ${p.rating.toFixed(1)} · изготовление ${p.lead}`;
    $('#mPrice').innerHTML = fmt(p.price) + (p.old ? `<s>${fmt(p.old)}</s>` : '');
    $('#mInstall').textContent = fmt(Math.ceil(p.price / 12));
    $('#mSpecs').innerHTML = `<dt>Размер</dt><dd>${p.size}</dd><dt>Материалы</dt><dd>${p.material}</dd><dt>Срок</dt><dd>${p.lead}</dd><dt>Гарантия</dt><dd>5 лет</dd>`;
    $('#mArt').style.background = p.bg;
    $('#mFav').classList.toggle('is-on', favs.has(id));
    paintModal();
    modal.hidden = false; overlay.hidden = false; document.body.classList.add('lock');
    setTimeout(() => $('#mAdd').focus(), 50);
  }
  function paintModal() {
    const p = byId[current.id];
    $('#mArt').innerHTML = render(p, current.ci);
    $('#mColor').textContent = p.colors[current.ci][0];
    $('#mColors').innerHTML = p.colors.map((c, i) =>
      `<button style="background:${c[1]}" data-ci="${i}" aria-pressed="${i === current.ci}" aria-label="${c[0]}" title="${c[0]}"></button>`).join('');
  }
  $('#mColors').addEventListener('click', e => {
    const b = e.target.closest('[data-ci]'); if (!b) return;
    current.ci = +b.dataset.ci; state.color[current.id] = current.ci; paintModal(); renderGrid();
  });
  $('#mAdd').addEventListener('click', () => { const { id, ci } = current; closeAll(); addToCart(id, ci); });
  $('#mFav').addEventListener('click', () => toggleFav(current.id));

  /* ---------- Поиск ---------- */
  const search = $('#search'), sInput = $('#searchInput'), sRes = $('#searchResults');
  function openSearch() { closeAll(true); search.hidden = false; sInput.focus(); doSearch(); }
  function closeSearch() { search.hidden = true; }
  $('#searchBtn').addEventListener('click', () => search.hidden ? openSearch() : closeSearch());
  sInput.addEventListener('input', doSearch);
  function doSearch() {
    const q = sInput.value.trim().toLowerCase();
    const list = q ? PRODUCTS.filter(p => [p.name, p.type, p.material, CATS.find(c => c.id === p.cat).name].join(' ').toLowerCase().includes(q)) : PRODUCTS.filter(p => p.badge === 'Хит');
    sRes.innerHTML = list.length ? list.slice(0, 8).map(p =>
      `<button class="search__item" data-open-s="${p.id}"><span class="thumb" style="background:${p.bg}">${render(p)}</span>
        <span><b>${p.name}</b><small>${p.type} · ${fmt(p.price)}</small></span></button>`).join('')
      : `<p class="search__empty">Ничего не нашли по запросу «${sInput.value.replace(/[<>&"]/g, '')}». Попробуйте «диван» или «дуб».</p>`;
  }
  sRes.addEventListener('click', e => { const b = e.target.closest('[data-open-s]'); if (b) { closeSearch(); openModal(b.dataset.openS); } });

  /* ---------- Шоурумы ---------- */
  const SR = window.STORU_SHOWROOMS, cities = Object.keys(SR);
  $('#cities').innerHTML = cities.map((c, i) => `<button class="city" role="tab" aria-selected="${i === 0}" data-city="${c}">${c}</button>`).join('');
  function renderStores(city) {
    $('#stores').innerHTML = SR[city].map(s => `<li class="store"><h3>${s[0]}</h3><p>${city}, ${s[1]}</p>
      <div class="store__meta"><span>${s[2]}</span><span>${s[3]}</span></div>
      <a href="https://yandex.ru/maps/?text=${encodeURIComponent(city + ', ' + s[1])}" target="_blank" rel="noopener">Как добраться →</a></li>`).join('');
  }
  $('#cities').addEventListener('click', e => {
    const b = e.target.closest('.city'); if (!b) return;
    $$('.city').forEach(c => c.setAttribute('aria-selected', c === b));
    renderStores(b.dataset.city);
  });
  renderStores(cities[0]);

  /* ---------- Формы ---------- */
  const messages = {
    consult: 'Заявка принята — дизайнер перезвонит в течение 15 минут',
    b2b: 'Запрос отправлен — менеджер ответит в течение рабочего дня',
    news: 'Готово! Промокод на −10% отправили на почту'
  };
  $$('form[data-form]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    let ok = true;
    $$('input[required]', f).forEach(inp => {
      const bad = !inp.value.trim() || (inp.type === 'email' && !/^\S+@\S+\.\S+$/.test(inp.value)) || (inp.type === 'tel' && inp.value.replace(/\D/g, '').length < 10);
      (inp.closest('.field') || inp).classList.toggle('is-error', bad);
      if (bad && ok) { inp.focus(); ok = false; }
    });
    if (!ok) return toast('Проверьте, пожалуйста, заполненные поля');
    f.reset(); toast(messages[f.dataset.form]);
  }));
  $$('input[type="tel"]').forEach(inp => inp.addEventListener('input', () => {
    let d = inp.value.replace(/\D/g, '');
    if (!d) { inp.value = ''; return; }
    if (d[0] === '8') d = '7' + d.slice(1);
    if (d[0] !== '7') d = '7' + d;
    d = d.slice(0, 11);
    const p = [d.slice(1, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)];
    inp.value = '+7' + (p[0] ? ` (${p[0]}` : '') + (p[0].length === 3 ? ')' : '') + (p[1] ? ` ${p[1]}` : '') + (p[2] ? `-${p[2]}` : '') + (p[3] ? `-${p[3]}` : '');
  }));
  $('[data-open="samples"]').addEventListener('click', () => toast('Набор образцов добавлен — менеджер уточнит адрес доставки'));

  /* ---------- Тост ---------- */
  let tt;
  function toast(msg, action, fn) {
    const t = $('#toast');
    t.innerHTML = '';
    t.append(msg);
    if (action) {
      const b = document.createElement('button');
      b.textContent = action;
      b.style.cssText = 'margin-left:16px;border:0;background:none;color:#E7B79A;font-weight:700;pointer-events:auto;padding:4px 0';
      b.onclick = fn; t.append(b);
    }
    t.classList.add('is-on'); clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('is-on'), 3200);
  }

  /* ---------- Шапка и появление блоков ---------- */
  const header = $('#header');
  addEventListener('scroll', () => header.classList.toggle('is-scrolled', scrollY > 8), { passive: true });
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
  }), { threshold: 0.12 }) : null;
  $$('.reveal').forEach(el => io ? io.observe(el) : el.classList.add('is-in'));

  renderGrid(); renderCart(); updateCounts();
})();
