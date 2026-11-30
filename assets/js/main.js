/* STORU Maison — interactions, animations, 3D studio, bag. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const money = n => '$' + n.toLocaleString('en-US');
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* ---------------- Data ---------------- */
  const PRODUCTS = [
    { id: 'windsor', name: 'Windsor Chesterfield', cat: 'living', img: 'sofa1', price: 14800, tag: 'Bestseller', note: 'Oxblood aniline leather',
      desc: 'Deep-buttoned by hand over a kiln-dried beech frame, with rolled arms and a feather-wrapped seat. Each sofa takes 62 hours to finish.', size: '240 × 98 × 76 cm', mat: 'Aniline leather, beech', lead: '10–12 weeks' },
    { id: 'nuvola', name: 'Nuvola Channel Sofa', cat: 'living', img: 'sofa3', price: 11200, tag: 'New', note: 'Ivory bouclé',
      desc: 'Generous channel-quilted cushions in Italian bouclé that soften every room they enter.', size: '252 × 104 × 72 cm', mat: 'Wool bouclé, plywood', lead: '8–10 weeks' },
    { id: 'atelier', name: 'Atelier Lounge Chair', cat: 'living', img: 'chair2', price: 4850, note: 'Cognac leather, swivel',
      desc: 'A low swivel lounge chair with a cantilevered side shelf, upholstered in cognac leather.', size: '84 × 88 × 74 cm', mat: 'Full-grain leather, bronze', lead: '6–8 weeks' },
    { id: 'pietra', name: 'Pietra Coffee Table', cat: 'living', img: 'ctable2', price: 3450, note: 'Travertine & fluted base',
      desc: 'A honed travertine top floating on a fluted stone pedestal. Every slab is unique.', size: 'Ø 110 × 38 cm', mat: 'Roman travertine', lead: '6 weeks' },
    { id: 'dune', name: 'Dune Curved Sofa', cat: 'living', img: 'sofa2', price: 9600, note: 'Sand ribbed velvet',
      desc: 'Soft ribbing and a gentle curve make Dune as beautiful from behind as from the front.', size: '228 × 96 × 74 cm', mat: 'Ribbed velvet, ash', lead: '8–10 weeks' },
    { id: 'milano', name: 'Milano Sling Chair', cat: 'living', img: 'chair6', price: 3900, tag: 'Limited', note: 'Nero leather, polished steel',
      desc: 'A 1970s-inspired sling of saddle leather stretched over a hand-polished steel frame.', size: '72 × 90 × 76 cm', mat: 'Saddle leather, steel', lead: '6–8 weeks' },
    { id: 'lune', name: 'Lune Oval Dining Table', cat: 'dining', img: 'dtable3', price: 8700, note: 'Seats eight',
      desc: 'An oval top of book-matched oak on a sculpted pedestal. Seats eight comfortably.', size: '240 × 110 × 75 cm', mat: 'Solid oak, oil finish', lead: '10 weeks' },
    { id: 'olive', name: 'Olive Dining Chair', cat: 'dining', img: 'diningchair5', price: 1250, note: 'Moss velvet, walnut',
      desc: 'A gently curved back in moss velvet on a solid walnut frame. Sold individually.', size: '50 × 56 × 80 cm', mat: 'Velvet, walnut', lead: '6 weeks' },
    { id: 'aurelia', name: 'Aurelia Bed', cat: 'bedroom', img: 'bed3', price: 12300, tag: 'New', note: 'Upholstered, with bench',
      desc: 'A tall upholstered headboard and a matching end bench, finished in stone-grey linen velvet.', size: 'King · 214 × 228 cm', mat: 'Linen velvet, beech', lead: '10 weeks' },
    { id: 'halden', name: 'Halden Nightstand', cat: 'bedroom', img: 'nstand6', price: 2150, note: 'Smoked oak & glass',
      desc: 'One soft-close drawer and an open shelf in smoked oak, with a fluted glass front.', size: '55 × 42 × 52 cm', mat: 'Smoked oak, glass', lead: '6 weeks' },
    { id: 'noir', name: 'Noir Sideboard', cat: 'storage', img: 'sideboard1', price: 7900, note: 'Ebonised oak & bronze',
      desc: 'A long, low sideboard in ebonised oak with an inset bronze panel and push-to-open doors.', size: '240 × 48 × 72 cm', mat: 'Ebonised oak, bronze', lead: '8 weeks' },
    { id: 'vela', name: 'Vela Walnut Credenza', cat: 'storage', img: 'sideboard6', price: 6400, note: 'Walnut, lit interior',
      desc: 'Solid walnut with a glass-fronted, softly lit interior for your most treasured objects.', size: '200 × 46 × 80 cm', mat: 'Solid walnut, glass', lead: '8 weeks' },
    { id: 'velluto', name: 'Velluto Sofa', cat: 'hidden', img: 'sofa5', price: 9850, note: 'Como velvet',
      desc: '', size: '218 × 92 × 84 cm', mat: 'Velvet, brass', lead: '8–10 weeks' }
  ];
  const byId = Object.fromEntries(PRODUCTS.map(p => [p.id, p]));
  const IMG = n => `assets/img/${n}.jpg`;

  /* ---------------- Preloader ---------------- */
  const loader = $('#loader'), bar = $('#loaderBar'), cnt = $('#loaderCount');
  const heroImg = $('#heroImg');
  let shown = 0, target = 0, start = performance.now();
  const heroReady = new Promise(res => heroImg.complete ? res() : (heroImg.onload = heroImg.onerror = res));
  (function tick() {
    const t = (performance.now() - start) / 1700;
    target = Math.max(target, Math.min(t, .9) * 100);
    shown = lerp(shown, target, .12);
    bar.style.width = shown + '%'; cnt.textContent = Math.round(shown);
    if (shown < 99.5) requestAnimationFrame(tick);
  })();
  Promise.all([heroReady, new Promise(r => setTimeout(r, reduce ? 200 : 1700))]).then(() => {
    target = 100;
    setTimeout(() => {
      loader.classList.add('is-done');
      document.body.classList.remove('is-loading');
      document.body.classList.add('is-ready');
      setTimeout(() => loader.remove(), 1200);
    }, reduce ? 0 : 450);
  });

  /* ---------------- Cursor & magnetic ---------------- */
  if (fine && !reduce) {
    const c = $('#cursor'), d = $('#cursorDot'), lab = $('#cursorLabel');
    let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; d.style.transform = `translate(${mx}px,${my}px)`; }, { passive: true });
    (function loop() { cx = lerp(cx, mx, .18); cy = lerp(cy, my, .18); c.style.transform = `translate(${cx}px,${cy}px)`; requestAnimationFrame(loop); })();
    document.addEventListener('mouseover', e => {
      const l = e.target.closest('[data-cursor]');
      if (l) { lab.textContent = l.dataset.cursor; c.classList.add('is-label'); c.classList.remove('is-link'); return; }
      c.classList.remove('is-label');
      c.classList.toggle('is-link', !!e.target.closest('a, button, .glist li, .prod__img'));
    });
    $$('.magnetic').forEach(b => {
      b.addEventListener('mousemove', e => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .25}px, ${(e.clientY - r.top - r.height / 2) * .35}px)`;
      });
      b.addEventListener('mouseleave', () => { b.style.transition = 'transform .6s cubic-bezier(.22,.8,.2,1)'; b.style.transform = ''; setTimeout(() => b.style.transition = '', 600); });
    });
  }

  /* ---------------- Header & menu ---------------- */
  const header = $('#header');
  let lastY = 0;
  const menuBtn = $('#menuBtn'), menu = $('#menu');
  function setMenu(open) {
    menu.classList.toggle('is-open', open); menu.setAttribute('aria-hidden', !open);
    menuBtn.setAttribute('aria-expanded', open); document.body.classList.toggle('lock', open);
  }
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));

  /* ---------------- Statement word reveal ---------------- */
  const statement = $('#statement');
  statement.innerHTML = statement.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' ');
  const words = $$('.w', statement);
  if (reduce) words.forEach(w => w.classList.add('on'));

  /* ---------------- Observers ---------------- */
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    e.target.classList.add('in'); io.unobserve(e.target);
    if (e.target.dataset.count) countUp(e.target);
  }), { threshold: .15, rootMargin: '0px 0px -5% 0px' });
  $$('.reveal-img, .reveal-up, [data-count]').forEach(el => io.observe(el));
  function countUp(el) {
    const to = +el.dataset.count, t0 = performance.now(), dur = reduce ? 1 : 1800;
    (function f(t) { const p = clamp((t - t0) / dur); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 4))); if (p < 1) requestAnimationFrame(f); })(t0);
  }

  /* ---------------- Horizontal collections ---------------- */
  const hs = $('#collections'), track = $('#hTrack'), hProg = $('#hProgress');
  function setupH() {
    const pin = innerWidth >= 1000 && !reduce;
    hs.classList.toggle('is-pinned', pin);
    if (pin) { const dist = track.scrollWidth - innerWidth; hs.style.height = (innerHeight + dist) + 'px'; hs.dataset.dist = dist; }
    else { hs.style.height = ''; track.style.transform = ''; }
  }
  track.addEventListener('scroll', () => { if (!hs.classList.contains('is-pinned')) hProg.style.width = (track.scrollLeft / (track.scrollWidth - track.clientWidth) * 100) + '%'; }, { passive: true });

  /* ---------------- Scroll loop ---------------- */
  const heroMedia = $('.hero__media');
  const pars = $$('.parallax img');
  function onScroll() {
    const y = scrollY, vh = innerHeight;
    header.classList.toggle('is-solid', y > 40);
    header.classList.toggle('is-hidden', y > lastY && y > 400 && !menu.classList.contains('is-open'));
    lastY = y;
    if (!reduce) {
      if (y < vh * 1.2) heroMedia.style.transform = `translateY(${y * .35}px)`;
      pars.forEach(img => {
        const r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        img.style.setProperty('--py', (-8 - p * 10) + '%');
      });
      const sr = statement.getBoundingClientRect();
      const sp = clamp((vh * .85 - sr.top) / (sr.height + vh * .35));
      const n = Math.floor(sp * words.length * 1.05);
      words.forEach((w, i) => w.classList.toggle('on', i < n));
    }
    if (hs.classList.contains('is-pinned')) {
      const r = hs.getBoundingClientRect(), dist = +hs.dataset.dist;
      const p = clamp(-r.top / (r.height - vh));
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      hProg.style.width = p * 100 + '%';
    }
  }
  addEventListener('scroll', () => requestAnimationFrame(onScroll), { passive: true });
  addEventListener('resize', () => { setupH(); onScroll(); });
  addEventListener('load', () => { setupH(); onScroll(); });
  setupH(); onScroll();

  /* ---------------- Shop ---------------- */
  const grid = $('#products');
  let cat = 'all';
  function renderProducts() {
    const list = PRODUCTS.filter(p => p.cat !== 'hidden' && (cat === 'all' || p.cat === cat));
    grid.innerHTML = list.map(p => `
      <article class="prod" data-id="${p.id}">
        <div class="prod__img" data-cursor="View">
          <img src="${IMG(p.img)}" alt="${p.name}, ${p.note}" loading="lazy">
          ${p.tag ? `<span class="prod__tag">${p.tag}</span>` : ''}
          <button class="prod__add" data-add>Add to Bag</button>
        </div>
        <div class="prod__meta"><div><h3>${p.name}</h3><p>${p.note}</p></div><span class="prod__price">${money(p.price)}</span></div>
      </article>`).join('');
    $$('.prod', grid).forEach((el, i) => { el.style.transitionDelay = (i % 3) * .1 + 's'; io.observe(el); });
  }
  renderProducts();
  function setCat(c) {
    cat = c;
    $$('#tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.cat === c));
    grid.style.transition = 'opacity .35s'; grid.style.opacity = 0;
    setTimeout(() => { renderProducts(); grid.style.opacity = 1; }, reduce ? 0 : 350);
  }
  $('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setCat(b.dataset.cat); });
  document.addEventListener('click', e => {
    const f = e.target.closest('[data-filter]'); if (!f) return;
    e.preventDefault(); setCat(f.dataset.filter);
    $('#shop').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });
  grid.addEventListener('click', e => {
    const card = e.target.closest('.prod'); if (!card) return;
    if (e.target.closest('[data-add]')) return addToBag(card.dataset.id);
    if (e.target.closest('.prod__img, h3')) openQV(card.dataset.id);
  });

  /* ---------------- Quick view ---------------- */
  const qv = $('#qv'), scrim = $('#scrim'), drawer = $('#drawer');
  let qvId = null, lastFocus = null;
  function openQV(id) {
    const p = byId[id]; qvId = id; lastFocus = document.activeElement;
    $('#qvImg').src = IMG(p.img); $('#qvImg').alt = p.name;
    $('#qvCat').textContent = { living: 'Living', dining: 'Dining', bedroom: 'Bedroom', storage: 'Storage' }[p.cat];
    $('#qvTitle').textContent = p.name; $('#qvPrice').textContent = money(p.price); $('#qvDesc').textContent = p.desc;
    $('#qvSpecs').innerHTML = `<div><dt>Dimensions</dt><dd>${p.size}</dd></div><div><dt>Materials</dt><dd>${p.mat}</dd></div><div><dt>Lead time</dt><dd>${p.lead}</dd></div><div><dt>Warranty</dt><dd>25 years</dd></div>`;
    qv.hidden = false; scrim.hidden = false; document.body.classList.add('lock');
    setTimeout(() => $('#qvAdd').focus(), 50);
  }
  $('#qvAdd').addEventListener('click', () => { const id = qvId; closeAll(); addToBag(id); });

  /* ---------------- Bag ---------------- */
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('storu-m:' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('storu-m:' + k, JSON.stringify(v)); } catch (e) {} } };
  let bag = store.get('bag', []).filter(i => byId[i.id]);
  function addToBag(id, note) {
    const ex = bag.find(i => i.id === id && i.note === (note || byId[id].note));
    ex ? ex.qty++ : bag.push({ id, qty: 1, note: note || byId[id].note });
    saveBag(true); toast(`${byId[id].name} added to your bag`, 'View bag', openBag);
  }
  function saveBag(bump) {
    store.set('bag', bag); renderBag();
    const n = bag.reduce((s, i) => s + i.qty, 0);
    $('#bagCount').textContent = n; $('#bagCountM').textContent = n;
    if (bump) [$('#bagBtn'), $('#bagBtnM')].forEach(b => { b.classList.remove('bump'); void b.offsetWidth; b.classList.add('bump'); });
  }
  function renderBag() {
    const total = bag.reduce((s, i) => s + byId[i.id].price * i.qty, 0);
    $('#bagList').innerHTML = bag.length ? bag.map((i, k) => {
      const p = byId[i.id];
      return `<li class="bitem" data-k="${k}"><img src="${IMG(p.img)}" alt="">
        <div><h4>${p.name}</h4><small>${i.note}</small><div class="qty"><button data-q="-1" aria-label="Decrease">−</button><span>${i.qty}</span><button data-q="1" aria-label="Increase">+</button></div></div>
        <div><span class="bitem__price">${money(p.price * i.qty)}</span><button class="bitem__rm" data-rm>Remove</button></div></li>`;
    }).join('') : `<li class="empty"><p>Your bag is empty</p><a href="#shop" class="btn btn--dark" data-filter="all"><span>Discover the collection</span></a></li>`;
    $('#bagFoot').innerHTML = bag.length ? `<div class="drawer__total"><span>Subtotal</span><b>${money(total)}</b></div>
      <button class="btn btn--dark" id="checkout"><span>Proceed to checkout</span></button><small>Complimentary white-glove delivery & installation</small>` : '';
    $('#bagFoot').hidden = !bag.length;
  }
  $('#bagList').addEventListener('click', e => {
    const li = e.target.closest('.bitem'); if (!li) return;
    const k = +li.dataset.k, q = e.target.closest('[data-q]');
    if (q) { bag[k].qty += +q.dataset.q; if (bag[k].qty < 1) bag.splice(k, 1); }
    if (e.target.closest('[data-rm]')) bag.splice(k, 1);
    saveBag();
  });
  $('#bagFoot').addEventListener('click', e => {
    if (!e.target.closest('#checkout')) return;
    bag = []; saveBag(); closeAll();
    toast('Thank you. Your concierge will contact you within the hour to arrange delivery.');
  });
  function openBag() {
    closeAll(true); lastFocus = document.activeElement;
    drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); scrim.hidden = false; document.body.classList.add('lock');
    setTimeout(() => $('[data-close]', drawer).focus(), 50);
  }
  function closeAll(silent) {
    qv.hidden = true; scrim.hidden = true; drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true');
    if (!menu.classList.contains('is-open')) document.body.classList.remove('lock');
    if (!silent && lastFocus) lastFocus.focus?.();
  }
  [$('#bagBtn'), $('#bagBtnM')].forEach(b => b.addEventListener('click', openBag));
  scrim.addEventListener('click', () => closeAll());
  $$('[data-close]').forEach(b => b.addEventListener('click', () => closeAll()));
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeAll(); setMenu(false); } });
  saveBag();

  /* ---------------- Toast ---------------- */
  let tt;
  function toast(msg, action, fn) {
    const t = $('#toast'); t.textContent = '';
    const s = document.createElement('span'); s.textContent = msg; t.append(s);
    if (action) { const b = document.createElement('button'); b.textContent = action; b.onclick = () => { t.classList.remove('on'); fn(); }; t.append(b); }
    t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 3800);
  }

  /* ---------------- Galleries floating image ---------------- */
  const gf = $('#gfloat'), gfi = $('#gfloatImg');
  if (fine) {
    let gx = 0, gy = 0, tx = 0, ty = 0, on = false;
    $$('#glist li').forEach(li => {
      li.addEventListener('mouseenter', () => { gfi.src = li.dataset.img; gf.classList.add('on'); on = true; });
      li.addEventListener('mouseleave', () => { gf.classList.remove('on'); on = false; });
    });
    addEventListener('mousemove', e => { tx = e.clientX - 150; ty = e.clientY - 190; }, { passive: true });
    (function loop() { if (on || gf.classList.contains('on')) { gx = lerp(gx, tx, .12); gy = lerp(gy, ty, .12); gf.style.left = gx + 'px'; gf.style.top = gy + 'px'; gf.style.rotate = ((tx - gx) * .03) + 'deg'; } requestAnimationFrame(loop); })();
  }
  $$('#glist li').forEach(li => li.addEventListener('click', () => toast(`${$('.glist__city', li).textContent} gallery: ${$('.glist__addr', li).textContent}. Appointments recommended.`)));

  /* ---------------- Forms ---------------- */
  $('#apptForm').addEventListener('submit', e => {
    e.preventDefault();
    const n = $('#fName'), m = $('#fEmail');
    const bad = [[n, !n.value.trim()], [m, !/^\S+@\S+\.\S+$/.test(m.value)]];
    bad.forEach(([el, b]) => el.classList.toggle('err', b));
    if (bad.some(b => b[1])) { $('#formMsg').textContent = 'Please enter your name and a valid email.'; return; }
    $('#formMsg').textContent = `Thank you, ${n.value.trim().split(' ')[0]}. A designer from ${$('#fGallery').value.split(' —')[0]} will be in touch within one business day.`;
    e.target.reset();
  });
  $('#newsForm').addEventListener('submit', e => {
    e.preventDefault();
    const v = $('#newsEmail').value;
    $('#newsMsg').textContent = /^\S+@\S+\.\S+$/.test(v) ? 'Welcome to the Maison. Your first letter arrives with the season.' : 'Please enter a valid email address.';
    if (/^\S+@\S+\.\S+$/.test(v)) e.target.reset();
  });
  $('#swatchBtn').addEventListener('click', () => toast('Swatch box reserved. Our concierge will confirm your selection by email.'));

  /* ---------------- 3D Studio ---------------- */
  const stage = $('#stage'), canvas = $('#sofaCanvas');
  let started = false;
  const sio = new IntersectionObserver(es => { if (es[0].isIntersecting && !started) { started = true; initStudio(); } }, { rootMargin: '400px' });
  sio.observe(stage);
  $('#studioAdd').addEventListener('click', () => addToBag('velluto', 'Como velvet · ' + $('#variantName').textContent));

  function initStudio() {
    if (!window.THREE || !THREE.GLTFLoader) { $('#stageLoading span').textContent = '3D viewer unavailable'; return; }
    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 0.92;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new THREE.RoomEnvironment(), 0.04).texture;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 100);
    const HOME = new THREE.Vector3(2.1, 1.0, 2.75);
    camera.position.set(6, 3.2, 7);

    const key = new THREE.DirectionalLight(0xfff1dc, 2.2);
    key.position.set(3, 5, 3); key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.bias = -0.0005;
    Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3, near: .5, far: 15 });
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xc3a36b, 1.2); rim.position.set(-4, 2, -3); scene.add(rim);
    scene.add(new THREE.HemisphereLight(0xfff4e6, 0x1a1712, .35));

    const floor = new THREE.Mesh(new THREE.CircleGeometry(4, 64), new THREE.ShadowMaterial({ opacity: .32 }));
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

    const controls = new THREE.OrbitControls(camera, canvas);
    controls.enableDamping = true; controls.dampingFactor = .06;
    controls.enablePan = false; controls.minDistance = 2.2; controls.maxDistance = 7;
    controls.minPolarAngle = .35; controls.maxPolarAngle = Math.PI / 2.08;
    controls.autoRotate = !reduce; controls.autoRotateSpeed = 1.1;
    controls.target.set(0, .42, 0);
    controls.touches = { ONE: THREE.TOUCH.ROTATE, TWO: THREE.TOUCH.DOLLY_PAN };

    let fly = reduce ? 1 : 0;
    const startPos = camera.position.clone();
    const hint = $('#stageHint');
    controls.addEventListener('start', () => { hint.classList.add('gone'); fly = 1; });

    const autoBtn = $('#autoBtn');
    autoBtn.addEventListener('click', () => { controls.autoRotate = !controls.autoRotate; autoBtn.setAttribute('aria-pressed', controls.autoRotate); });
    $('#resetBtn').addEventListener('click', () => { startPos.copy(camera.position); fly = 0; });

    let variantMeshes = [], parser = null, variantNames = [];
    const loading = $('#stageLoading');
    new THREE.GLTFLoader().load('assets/models/sofa.glb', gltf => {
      const model = gltf.scene;
      parser = gltf.parser;
      const ext = parser.json.extensions && parser.json.extensions.KHR_materials_variants;
      variantNames = ext ? ext.variants.map(v => v.name) : [];
      model.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = true; o.receiveShadow = true;
        const ve = o.userData.gltfExtensions && o.userData.gltfExtensions.KHR_materials_variants;
        if (ve) variantMeshes.push({ mesh: o, mappings: ve.mappings });
      });
      model.traverse(o => { if (o.isLight) o.intensity *= .6; });
      const box = new THREE.Box3().setFromObject(model), size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3());
      const s = 2.2 / Math.max(size.x, size.z);
      model.scale.setScalar(s);
      model.position.set(-center.x * s, -box.min.y * s, -center.z * s);
      scene.add(model);
      controls.target.set(0, size.y * s * .45, 0);
      setVariant($('#swatches [aria-checked="true"]').dataset.variant);
      loading.classList.add('done');
      setTimeout(() => hint.classList.add('gone'), 7000);
    }, xhr => { if (xhr.total) loading.style.setProperty('--p', (xhr.loaded / xhr.total * 100) + '%'); },
    () => { $('#stageLoading span').textContent = 'Could not load the 3D model'; });

    function setVariant(name) {
      const idx = variantNames.indexOf(name);
      if (idx < 0 || !parser) return;
      variantMeshes.forEach(({ mesh, mappings }) => {
        const m = mappings.find(mp => mp.variants.includes(idx));
        if (m) parser.getDependency('material', m.material).then(mat => { mesh.material = mat; mat.needsUpdate = true; });
      });
    }
    $('#swatches').addEventListener('click', e => {
      const b = e.target.closest('[data-variant]'); if (!b) return;
      $$('#swatches button').forEach(x => x.setAttribute('aria-checked', x === b));
      $('#variantName').textContent = b.dataset.variant;
      setVariant(b.dataset.variant);
      stage.animate?.([{ filter: 'brightness(1.25)' }, { filter: 'brightness(1)' }], { duration: 600, easing: 'ease-out' });
    });

    function resize() {
      const w = stage.clientWidth, h = stage.clientHeight;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.fov = w / h < 1 ? 42 : 32; camera.updateProjectionMatrix();
    }
    new ResizeObserver(resize).observe(stage); resize();

    let visible = true;
    new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(stage);
    (function render() {
      requestAnimationFrame(render);
      if (!visible) return;
      if (fly < 1) {
        fly = Math.min(1, fly + .012);
        const e = 1 - Math.pow(1 - fly, 3);
        camera.position.lerpVectors(startPos, HOME, e);
      }
      controls.update();
      renderer.render(scene, camera);
    })();
  }
})();
