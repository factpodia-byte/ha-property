/**
 * HA Property — Frontend Controller (Original Editorial Design + Enhanced Functionality)
 */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
  const inr = n => Number(n || 0).toLocaleString('en-IN');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const CFG = window.HA_CONFIG || {};
  const DATA = window.HA_DATA || {};
  const STORE = window.HA_STORE;

  const LBL = { villa: 'Villa', plot: 'Gated plot', residence: 'Apartment' };

  function pic(n, s) {
    if (!n) return 'img/villa-dusk-s.jpg';
    if (n.startsWith('data:') || n.startsWith('http') || n.startsWith('img/')) return n;
    return `img/${n}${s ? '-s' : ''}.jpg`;
  }

  /* ---------- Config & WhatsApp Float ---------- */
  function bindConfig() {
    $$('[data-cfg-phone]').forEach(el => {
      el.textContent = CFG.phoneDisplay || '+91 80 0000 0000';
      if (el.tagName === 'A') el.href = CFG.phoneHref || 'tel:+918000000000';
    });
    $$('[data-cfg-email]').forEach(el => {
      el.textContent = CFG.email || 'hello@haproperty.in';
      if (el.tagName === 'A') el.href = 'mailto:' + (CFG.email || 'hello@haproperty.in');
    });
    $$('[data-cfg-address]').forEach(el => {
      el.textContent = CFG.officeAddress || 'Bengaluru, Karnataka';
    });
    $$('[data-cfg-hours]').forEach(el => {
      el.textContent = CFG.officeHours || 'Monday to Saturday, 10am to 7pm';
    });

    // While contact details are still placeholders, hide every phone/WhatsApp entry point
    // so no visitor is sent to a dead number or mailbox. Set isSampleContact:false in js/config.js to show them.
    if (CFG.isSampleContact) {
      const st = document.createElement('style');
      st.textContent = '[data-cfg-phone],[data-cfg-email],.info div:has([data-cfg-phone]),.info div:has([data-cfg-email]),.tel,.card-wa,#p-wa-btn,#contact-wa-link,.wa-float,a[href^="https://wa.me/"],a[href^="tel:"]{display:none!important}';
      document.head.appendChild(st);
    }

    if (!$('.wa-float') && !document.body.dataset.noWa && !CFG.isSampleContact) {
      const a = document.createElement('a');
      a.className = 'wa-float';
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.setAttribute('aria-label', 'WhatsApp Enquiry');
      a.href = CFG.getWhatsAppUrl('Hello HA Property, I would like to enquire about properties in Bengaluru.');
      a.innerHTML = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.1 14.9l-.3-.2-2.4.6.7-2.3-.2-.3A8 8 0 0 1 12 4zm-3 3.5c-.3 0-.6.3-.7.6-.3 1 .2 2.4 1.5 3.8 1.3 1.4 2.8 2.2 3.9 2.1.4 0 .9-.5 1-1l.1-.5-1.6-.8-.6.7c-.8-.3-1.9-1.3-2.3-2.1l.6-.6-.7-1.6z"/></svg><span>WhatsApp</span>`;
      document.body.appendChild(a);
    }
  }

  /* ---------- Original Card Layout + WhatsApp Action ---------- */
  function card(x) {
    const priceText = DATA.formatPrice(x);
    const statusTag = x.listingType === 'rent' ? 'For Rent' : 'For Sale';
    const detailUrl = `property.html#${encodeURIComponent(x.id)}`;
    const waUrl = CFG.getWhatsAppUrl(`Hello HA Property, I am interested in "${x.n}" in ${x.area} (${priceText}).`);
    const bedsInfo = x.k === 'plot' ? esc(x.bhk) : `${esc(x.bhk)}${x.baths ? ' · ' + x.baths + ' Baths' : ''}`;
    return `
      <div class="card rv up">
        <a href="${detailUrl}" style="text-decoration:none;display:block">
          <div class="ph">
            <img src="${esc(pic(x.img && x.img[0], 1))}" alt="${esc(x.n)}" loading="lazy">
            <span class="tag">${LBL[x.k] || 'Property'} · ${statusTag} · ${esc(x.st)}</span>
          </div>
          <div class="meta">
            <h3>${esc(x.n)}</h3>
            <span class="pr">${esc(priceText)}</span>
          </div>
          <div class="sub">${esc(x.area)}</div>
          <div class="sp"><span>${bedsInfo}</span><span>${inr(x.sq)} sq ft</span></div>
          <div class="rera">${esc(x.rera || 'RERA details on request')}</div>
        </a>
        <div class="card-actions">
          <a class="ul" href="${detailUrl}">View Details →</a>
          <a class="card-wa" href="${waUrl}" target="_blank" rel="noopener noreferrer">WhatsApp Enquiry</a>
        </div>
      </div>
    `;
  }

  /* ---------- Header & Mobile Drawer ---------- */
  const hd = $('.hd');
  if (hd) {
    let last = 0;
    const hero = hd.classList.contains('over');
    const on = () => {
      const y = scrollY;
      if (hero) hd.classList.toggle('solid', y > 60);
      hd.classList.toggle('hide', y > last && y > 400 && !document.body.classList.contains('menu-open'));
      last = y;
    };
    addEventListener('scroll', on, { passive: true });
    on();
  }
  const bg = $('.burger');
  if (bg) {
    bg.addEventListener('click', () => {
      const o = document.body.classList.toggle('menu-open');
      bg.setAttribute('aria-expanded', o);
    });
  }

  /* ---------- Page Transitions ---------- */
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (!a || reduce) return;
    const h = a.getAttribute('href');
    if (!h || h.startsWith('#') || h.startsWith('http') || h.startsWith('mailto') || h.startsWith('tel') || a.target || e.metaKey || e.ctrlKey) return;
    const same = h.split('#')[0] === location.pathname.split('/').pop();
    if (same) return;
    e.preventDefault();
    document.body.classList.add('leaving');
    setTimeout(() => { location.href = h; }, 450);
  });
  addEventListener('pageshow', e => { if (e.persisted) document.body.classList.remove('leaving'); });

  /* ---------- Reveal on Scroll ---------- */
  let io;
  function observe() {
    if (!('IntersectionObserver' in window) || reduce) {
      $$('.rv').forEach(e => e.classList.add('in'));
      return;
    }
    io = io || new IntersectionObserver(es => es.forEach(en => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -8% 0px' });
    $$('.rv:not(.in)').forEach(e => io.observe(e));
  }

  /* ---------- Parallax ---------- */
  const px = $$('[data-px]');
  if (px.length && !reduce) {
    const run = () => {
      px.forEach(el => {
        const r = el.parentElement.getBoundingClientRect();
        const p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
        el.style.transform = `translate3d(0,${(p * -parseFloat(el.dataset.px || 10)).toFixed(2)}%,0)`;
      });
    };
    let tk = false;
    addEventListener('scroll', () => { if (!tk) { tk = true; requestAnimationFrame(() => { run(); tk = false; }); } }, { passive: true });
    run();
  }

  /* ---------- Forms ---------- */
  function bindForms() {
    $$('form[data-enq]').forEach(f => {
      // Honeypot field: invisible to people, filled by bots
      const hp = document.createElement('input');
      hp.type = 'text'; hp.name = 'website'; hp.tabIndex = -1; hp.autocomplete = 'off';
      hp.setAttribute('aria-hidden', 'true');
      hp.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
      f.appendChild(hp);
    });
    $$('form[data-enq]').forEach(f => f.addEventListener('submit', async e => {
      e.preventDefault();
      const ok = $('.ok', f);
      const nameEl = $('[name=name]', f);
      const phoneEl = $('[name=phone]', f);
      const emailEl = $('[name=email]', f);
      [nameEl, phoneEl, emailEl].forEach(el => el && el.classList.remove('is-error'));
      ok.classList.remove('err');

      const n = nameEl ? nameEl.value.trim() : '';
      const pRaw = phoneEl ? phoneEl.value.trim() : '';
      const p = pRaw.replace(/\D/g, '');
      const em = emailEl ? emailEl.value.trim() : '';

      if (n.length < 2 || p.length < 10) {
        ok.style.display = 'block';
        ok.classList.add('err');
        ok.textContent = 'Please add your full name and a 10-digit mobile number.';
        if (n.length < 2 && nameEl) nameEl.classList.add('is-error');
        if (p.length < 10 && phoneEl) phoneEl.classList.add('is-error');
        return;
      }
      if (em && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) {
        ok.style.display = 'block';
        ok.classList.add('err');
        ok.textContent = 'Please enter a valid email address.';
        emailEl.classList.add('is-error');
        return;
      }

      const btn = $('button[type="submit"]', f);
      if (btn) btn.disabled = true;
      try {
        await STORE.submitEnquiry({
          name: n,
          phone: pRaw,
          email: em,
          property: $('[name=property]', f)?.value || f.dataset.propertyName || 'General Enquiry',
          budget: $('[name=budget]', f)?.value || 'Not specified',
          visitDate: f.dataset.selectedDay || '',
          message: $('[name=message]', f)?.value || '',
          source: f.dataset.source || 'website',
          website: $('[name=website]', f)?.value || ''
        });
        ok.style.display = 'block';
        ok.textContent = `Thank you, ${n}. Your enquiry has been saved and our advisor will contact you within one working day.`;
        f.reset();
      } catch (err) {
        ok.style.display = 'block';
        ok.classList.add('err');
        ok.textContent = err.message || 'Your enquiry was not sent. Please try again in a few minutes.';
      } finally {
        if (btn) btn.disabled = false;
      }
    }));
  }

  /* ---------- Boot ---------- */
  async function boot() {
    bindConfig();
    const L = STORE ? await STORE.getProperties() : (DATA.SEED_PROPERTIES || []);

    // Home slideshow
    const sl = $$('.hero .slide');
    if (sl.length > 1 && !reduce) {
      let i = 0;
      setInterval(() => { sl[i].classList.remove('on'); i = (i + 1) % sl.length; sl[i].classList.add('on'); }, 6000);
    }

    // Home featured carousel
    const fc = $('#featured');
    if (fc) {
      const featList = L.filter(p => p.featured && p.st !== 'Sold' && p.st !== 'Rented');
      fc.innerHTML = (featList.length ? featList : L.slice(0, 6)).map(card).join('');
      const step = d => { const c = fc.querySelector('.card'); if (c) fc.scrollBy({ left: d * (c.offsetWidth + 24), behavior: reduce ? 'auto' : 'smooth' }); };
      $('#fprev')?.addEventListener('click', () => step(-1));
      $('#fnext')?.addEventListener('click', () => step(1));
      fc.addEventListener('keydown', e => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1); });
    }

    // Properties page
    const grid = $('#grid');
    if (grid) {
      const params = new URLSearchParams(location.search);
      const pre = { villas: 'villa', plots: 'plot', residences: 'residence' }[location.hash.slice(1)];
      const st = {
        t: params.get('type') || pre || 'all',
        listing: params.get('status') || 'all',
        loc: params.get('loc') || 'all',
        beds: params.get('beds') || 'all',
        bud: params.get('budget') || 'all',
        min: '',
        max: '',
        sort: 'feat'
      };
      if ($('#f-loc')) $('#f-loc').value = st.loc;
      if ($('#f-status')) $('#f-status').value = st.listing;
      if ($('#f-beds')) $('#f-beds').value = st.beds;
      if ($('#f-bud')) $('#f-bud').value = st.bud;

      const draw = () => {
        const [lo, hi] = st.bud === 'all' ? [0, 1e9] : st.bud.split('-').map(Number);
        const minV = st.min !== '' ? Number(st.min) : lo;
        const maxV = st.max !== '' ? Number(st.max) : hi;
        let r = L.filter(x => {
          if (st.t !== 'all' && x.k !== st.t) return false;
          if (st.listing !== 'all' && (x.listingType || 'sale') !== st.listing) return false;
          if (st.loc !== 'all' && x.loc.toLowerCase() !== st.loc.toLowerCase()) return false;
          if (st.beds !== 'all' && (x.k === 'plot' || Number(x.beds || 0) < Number(st.beds))) return false;
          if ((x.listingType || 'sale') === 'sale' && !x.por && (x.cr < minV || x.cr > maxV)) return false;
          return true;
        });
        if (st.sort === 'lo') r = [...r].sort((a, b) => a.cr - b.cr);
        if (st.sort === 'hi') r = [...r].sort((a, b) => b.cr - a.cr);
        if (st.sort === 'sz') r = [...r].sort((a, b) => b.sq - a.sq);
        if (st.sort === 'new') r = [...r].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));

        $('#n').textContent = r.length === 1 ? '1 property' : r.length + ' properties';
        grid.innerHTML = r.length ? r.map(card).join('') : `<div class="empty"><h3>Nothing listed that matches, yet.</h3><p class="lede" style="margin:12px auto 24px">Around a third of what we sell never reaches this page. Tell us the brief and we will look privately.</p><a class="btn" href="contact.html"><span>Share your brief</span><span class="ar">→</span></a></div>`;
        $$('.chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === st.t));
        observe();
      };

      $('.chips')?.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        st.t = b.dataset.t;
        history.replaceState(null, '', b.dataset.h ? '#' + b.dataset.h : location.pathname);
        draw();
      });
      [['#f-loc', 'loc'], ['#f-status', 'listing'], ['#f-beds', 'beds'], ['#f-bud', 'bud'], ['#f-sort', 'sort']].forEach(([s, k]) => {
        $(s)?.addEventListener('change', e => { st[k] = e.target.value; draw(); });
      });
      [['#f-min', 'min'], ['#f-max', 'max']].forEach(([s, k]) => {
        $(s)?.addEventListener('input', e => { st[k] = e.target.value; draw(); });
      });
      $('#f-reset')?.addEventListener('click', () => {
        st.t = 'all'; st.listing = 'all'; st.loc = 'all'; st.beds = 'all'; st.bud = 'all'; st.min = ''; st.max = ''; st.sort = 'feat';
        ['#f-loc', '#f-status', '#f-beds', '#f-bud'].forEach(s => { if ($(s)) $(s).value = 'all'; });
        ['#f-min', '#f-max'].forEach(s => { if ($(s)) $(s).value = ''; });
        if ($('#f-sort')) $('#f-sort').value = 'feat';
        draw();
      });
      draw();
    }

    // Property detail page
    const pd = $('#pd');
    if (pd) {
      const show = () => {
        const targetId = new URLSearchParams(location.search).get('id') || location.hash.slice(1);
        const x = targetId ? L.find(p => p.id === targetId) : L[0];
        if (!x) { location.replace('properties.html'); return; } // sold or removed: never show a different home
        document.title = x.n + ' · HA Property';
        const priceText = DATA.formatPrice(x);
        $('#p-title').innerHTML = `<span class="mask"><span>${esc(x.n)}</span></span>`;
        $('#p-area').textContent = x.area;
        $('#p-tag').textContent = `${LBL[x.k] || 'Property'} · ${x.listingType === 'rent' ? 'For Rent' : 'For Sale'} · ${x.st}`;
        $('#p-price').textContent = priceText;
        $('#p-facts').innerHTML = [
          ['Configuration', x.bhk],
          [x.k === 'plot' ? 'Plot area' : 'Built-up area', inr(x.sq) + ' sq ft'],
          ['RERA and approvals', x.rera || 'On request'],
          ['Status', x.st]
        ].map(([a, b]) => `<div><span>${a}</span><b>${esc(b)}</b></div>`).join('');
        const imgs = x.img && x.img.length ? x.img : ['villa-dusk'];
        $('#p-gal').innerHTML = imgs.map((m, i) => `<button class="g${i === 0 ? ' big' : ''}" data-i="${i}" aria-label="Open photo ${i + 1}"><img src="${pic(m, i > 0)}" alt="${esc(x.n)}, photo ${i + 1}"></button>`).join('') + `<span class="gcount">${imgs.length} photos</span>`;
        $('#p-story').textContent = x.story || '';
        $('#p-feat').innerHTML = (x.feat || []).map(f => `<li>${esc(f)}</li>`).join('');
        if ($('#p-amenities')) {
          $('#p-amenities').innerHTML = (x.amenities || ['24/7 Security', 'Power Backup']).map(a => `<span>${esc(a)}</span>`).join('');
        }
        $('#p-near').innerHTML = (x.near || []).map(([a, b]) => `<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`).join('');
        if ($('#p-map')) {
          $('#p-map').innerHTML = x.verifiedMapQuery
            ? `<iframe title="Map for ${esc(x.n)}" loading="lazy" src="https://maps.google.com/maps?q=${encodeURIComponent(x.verifiedMapQuery)}&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>`
            : `<div class="map-unverified">Exact map coordinates are shared privately upon viewing confirmation.</div>`;
        }
        if ($('#p-wa-btn')) {
          $('#p-wa-btn').href = CFG.getWhatsAppUrl(`Hello HA Property, I would like to enquire about "${x.n}" in ${x.area} (${priceText}).`);
        }
        const form = $('#p-enq-form');
        if (form) form.dataset.propertyName = x.n;
        if ($('#p-msg')) $('#p-msg').value = `I would like to view ${x.n} (${x.area}).`;
        $('#p-more').innerHTML = L.filter(p => p.id !== x.id && p.k === x.k).concat(L.filter(p => p.id !== x.id && p.k !== x.k)).slice(0, 3).map(card).join('');
        pd.dataset.cur = x.id;
        observe();
      };
      show();
      addEventListener('hashchange', () => { show(); scrollTo(0, 0); });

      const lb = $('#lb'); let li = 0;
      const open = i => {
        const x = L.find(p => p.id === pd.dataset.cur) || L[0];
        li = (i + x.img.length) % x.img.length;
        $('#lb img').src = pic(x.img[li]);
        $('#lb .lc').textContent = (li + 1) + ' / ' + x.img.length;
        lb.hidden = false;
        $('#lb .x').focus();
      };
      $('#p-gal')?.addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (b) open(+b.dataset.i); });
      $('#lb .x')?.addEventListener('click', () => { lb.hidden = true; });
      $('#lb .pv')?.addEventListener('click', () => open(li - 1));
      $('#lb .nx')?.addEventListener('click', () => open(li + 1));
      document.addEventListener('keydown', e => { if (!lb || lb.hidden) return; if (e.key === 'Escape') lb.hidden = true; if (e.key === 'ArrowRight') open(li + 1); if (e.key === 'ArrowLeft') open(li - 1); });

      const d = new Date(), days = [];
      const ymd = t => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`; // local date, not UTC
      for (let i = 1; days.length < 6; i++) { const t = new Date(d); t.setDate(d.getDate() + i); if (t.getDay() !== 0) days.push(t); }
      const daysEl = $('#days');
      if (daysEl) {
        daysEl.innerHTML = days.map((t, i) => `<button type="button" data-day="${ymd(t)}" aria-pressed="${i === 0}"><small>${t.toLocaleDateString('en-IN', { weekday: 'short' })}</small><b>${t.getDate()}</b><small>${t.toLocaleDateString('en-IN', { month: 'short' })}</small></button>`).join('');
        const form = $('#p-enq-form');
        if (form) form.dataset.selectedDay = ymd(days[0]);
        daysEl.addEventListener('click', e => {
          const b = e.target.closest('button'); if (!b) return;
          $$('#days button').forEach(x => x.setAttribute('aria-pressed', x === b));
          if (form) form.dataset.selectedDay = b.dataset.day;
        });
      }
    }

    // Contact page preferred property dropdown
    if ($('#c-prop')) {
      $('#c-prop').innerHTML = '<option value="General / Off-Market Shortlist">General / Off-Market Shortlist</option>' +
        L.map(p => `<option value="${esc(p.n)} (${esc(p.loc)})">${esc(p.n)} — ${esc(p.loc)}</option>`).join('');
    }
    if ($('#contact-wa-link')) {
      $('#contact-wa-link').href = CFG.getWhatsAppUrl('Hello HA Property, I would like to speak with an advisor.');
    }

    $$('[data-bar]').forEach(b => b.style.setProperty('--w', b.dataset.bar + '%'));
    bindForms();
    observe();
  }

  document.addEventListener('DOMContentLoaded', boot);
})();
