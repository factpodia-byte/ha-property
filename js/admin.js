/**
 * HA Property — Admin Dashboard Controller
 */
(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

  const STORE = window.HA_STORE;
  const DATA = window.HA_DATA;

  let properties = [];
  let enquiries = [];
  let modalImages = [];

  function resolveImg(src) {
    if (!src) return 'img/villa-dusk-s.jpg';
    if (src.startsWith('data:') || src.startsWith('http') || src.startsWith('img/')) return src;
    return `img/${src}-s.jpg`;
  }

  function compressImage(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1000;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.65));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function renderKPIs() {
    const total = properties.length;
    const ready = properties.filter(p => p.st !== 'Sold' && p.st !== 'Rented').length;
    const totalEnq = enquiries.length;
    const newEnq = enquiries.filter(e => e.status === 'New').length;

    $('#kpi-grid').innerHTML = `
      <div class="kpi"><span>Total Properties</span><b>${total}</b></div>
      <div class="kpi"><span>Active / Available</span><b>${ready}</b></div>
      <div class="kpi"><span>Total Enquiries</span><b>${totalEnq}</b></div>
      <div class="kpi"><span>New Enquiries</span><b>${newEnq}</b></div>
    `;
  }

  function renderPropertiesTable() {
    const q = ($('#ap-search')?.value || '').trim().toLowerCase();
    const typeF = $('#ap-type')?.value || 'all';
    const stF = $('#ap-status')?.value || 'all';

    const filtered = properties.filter(p => {
      if (typeF !== 'all' && p.k !== typeF) return false;
      if (stF !== 'all' && p.st !== stF) return false;
      if (q && !`${p.n} ${p.loc} ${p.area}`.toLowerCase().includes(q)) return false;
      return true;
    });

    $('#ap-count').textContent = `${filtered.length} of ${properties.length} properties`;

    $('#ap-tbody').innerHTML = filtered.map(p => {
      const priceVal = p.listingType === 'rent' ? (p.rentMonthly || 0) : (p.cr || 0);
      const statuses = ['Ready to move', 'Possession 2027', 'Approved layout', 'Available', 'Sold', 'Rented'];
      return `
        <tr data-id="${esc(p.id)}">
          <td><img class="thumb" src="${esc(resolveImg(p.img && p.img[0]))}" alt="${esc(p.n)}"></td>
          <td>
            <strong>${esc(p.n)}</strong><br>
            <small class="note">${esc(p.area)} · ${esc(p.bhk)} · ${Number(p.sq || 0).toLocaleString('en-IN')} sq ft</small>
          </td>
          <td>${esc(p.k)} · <strong>${p.listingType === 'rent' ? 'For Rent' : 'For Sale'}</strong></td>
          <td>
            <input class="inline-input js-price" type="number" step="0.05" value="${esc(priceVal)}" aria-label="Price for ${esc(p.n)}">
            <small class="note">${p.listingType === 'rent' ? '₹/mo' : 'Cr'}</small>
          </td>
          <td>
            <select class="inline-select js-avail" aria-label="Availability for ${esc(p.n)}">
              ${statuses.map(s => `<option value="${s}" ${p.st === s ? 'selected' : ''}>${s}</option>`).join('')}
            </select>
          </td>
          <td>
            <div class="row-actions">
              <button class="btn-xs js-edit" type="button">Edit</button>
              <button class="btn-xs del js-del" type="button">Delete</button>
            </div>
          </td>
        </tr>
      `;
    }).join('') || `<tr><td colspan="6" class="note">No properties match your filter.</td></tr>`;
  }

  function renderEnquiriesTable() {
    const q = ($('#ae-search')?.value || '').trim().toLowerCase();
    const stF = $('#ae-status')?.value || 'all';
    const statuses = ['New', 'Contacted', 'Site Visit Scheduled', 'Closed', 'Archived'];

    const filtered = enquiries.filter(e => {
      if (stF !== 'all' && e.status !== stF) return false;
      if (q && !`${e.name} ${e.phone} ${e.email} ${e.property} ${e.message}`.toLowerCase().includes(q)) return false;
      return true;
    });

    $('#ae-tbody').innerHTML = filtered.map(e => `
      <tr data-id="${esc(e.id)}">
        <td><small>${esc(new Date(e.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }))}</small></td>
        <td>
          <strong>${esc(e.name)}</strong><br>
          <small>${esc(e.phone)}</small><br>
          <small class="note">${esc(e.email || '—')}</small>
        </td>
        <td>${esc(e.property)}</td>
        <td>
          <span>${esc(e.budget || '—')}</span>
          ${e.visitDate ? `<br><small class="note">Visit: ${esc(e.visitDate)}</small>` : ''}
        </td>
        <td style="max-width:260px"><small>${esc(e.message || '—')}</small></td>
        <td>
          <select class="inline-select js-enq-status" aria-label="Status for ${esc(e.name)}">
            ${statuses.map(s => `<option value="${s}" ${e.status === s ? 'selected' : ''}>${s}</option>`).join('')}
          </select>
        </td>
      </tr>
    `).join('') || `<tr><td colspan="6" class="note">No enquiries found yet. Submit a form on Contact or Property Details to see it here.</td></tr>`;
  }

  function renderModalImages() {
    $('#pf-img-previews').innerHTML = modalImages.map((src, i) => `
      <div class="img-chip">
        <img src="${esc(resolveImg(src))}" alt="Property image ${i + 1}">
        <button type="button" data-rm-img="${i}" aria-label="Remove image">✕</button>
      </div>
    `).join('');
  }

  function openPropertyModal(prop) {
    $('#modal-title').textContent = prop ? 'Edit Property' : 'Add Property';
    $('#pf-id').value = prop ? prop.id : '';
    $('#pf-name').value = prop ? prop.n : '';
    $('#pf-type').value = prop ? prop.k : 'villa';
    $('#pf-listing').value = prop ? (prop.listingType || 'sale') : 'sale';
    $('#pf-loc').value = prop ? prop.loc : 'Whitefield';
    $('#pf-area').value = prop ? prop.area : '';
    $('#pf-price').value = prop ? (prop.listingType === 'rent' ? (prop.rentMonthly || 0) : (prop.cr || 0)) : '';
    $('#pf-st').value = prop ? prop.st : 'Ready to move';
    $('#pf-beds').value = prop ? (prop.beds ?? 4) : 4;
    $('#pf-baths').value = prop ? (prop.baths ?? 4) : 4;
    $('#pf-sq').value = prop ? (prop.sq || 3500) : 3500;
    $('#pf-bhk').value = prop ? (prop.bhk || '4 BHK') : '4 BHK';
    $('#pf-rera').value = prop ? (prop.rera || '') : '';
    $('#pf-story').value = prop ? (prop.story || '') : '';
    $('#pf-amenities').value = prop && prop.amenities ? prop.amenities.join(', ') : '24/7 Security, Clubhouse, Power Backup';
    $('#pf-featured').checked = prop ? !!prop.featured : false;
    modalImages = prop && prop.img ? [...prop.img] : ['villa-dusk'];
    renderModalImages();
    $('#pf-msg').className = 'form-msg';
    $('#prop-modal').hidden = false;
  }

  async function loadDashboardData(mode) {
    $('#auth-mode-note').textContent = mode === 'api'
      ? 'Connected to Vercel Serverless API.'
      : 'Preview mode (browser localStorage). Connect Vercel KV/Env vars for multi-device production sync.';
    properties = await STORE.getProperties();
    enquiries = await STORE.getEnquiries();
    renderKPIs();
    renderPropertiesTable();
    renderEnquiriesTable();
  }

  async function init() {
    const sess = await STORE.checkAdminSession();
    if (sess.authenticated) {
      $('#auth-gate').hidden = true;
      $('#dash-app').hidden = false;
      $('#btn-logout').hidden = false;
      await loadDashboardData(sess.mode);
    }

    $('#login-form').addEventListener('submit', async e => {
      e.preventDefault();
      const email = $('#l-email').value.trim();
      const pass = $('#l-pass').value;
      const msg = $('#login-msg');
      msg.className = 'form-msg';
      try {
        const res = await STORE.loginAdmin(email, pass);
        $('#auth-gate').hidden = true;
        $('#dash-app').hidden = false;
        $('#btn-logout').hidden = false;
        await loadDashboardData(res.mode);
      } catch (err) {
        msg.textContent = err.message || 'Authentication failed.';
        msg.className = 'form-msg show err';
      }
    });

    $('#btn-logout').addEventListener('click', async () => {
      await STORE.logoutAdmin();
      location.reload();
    });

    // Tabs
    $$('.tabs button').forEach(btn => btn.addEventListener('click', () => {
      $$('.tabs button').forEach(b => b.setAttribute('aria-selected', String(b === btn)));
      const t = btn.dataset.tab;
      $('#tab-props').hidden = t !== 'props';
      $('#tab-enqs').hidden = t !== 'enqs';
    }));

    // Property filters
    ['#ap-search', '#ap-type', '#ap-status'].forEach(sel => {
      $(sel)?.addEventListener('input', renderPropertiesTable);
      $(sel)?.addEventListener('change', renderPropertiesTable);
    });

    // Enquiry filters
    ['#ae-search', '#ae-status'].forEach(sel => {
      $(sel)?.addEventListener('input', renderEnquiriesTable);
      $(sel)?.addEventListener('change', renderEnquiriesTable);
    });

    // Quick inline price/availability & edit/delete
    $('#ap-tbody').addEventListener('change', async e => {
      const row = e.target.closest('tr[data-id]');
      if (!row) return;
      const prop = properties.find(p => p.id === row.dataset.id);
      if (!prop) return;

      if (e.target.classList.contains('js-price')) {
        const val = Number(e.target.value);
        if (prop.listingType === 'rent') prop.rentMonthly = val;
        else prop.cr = val;
        await STORE.saveProperty(prop, true);
      } else if (e.target.classList.contains('js-avail')) {
        prop.st = e.target.value;
        await STORE.saveProperty(prop, true);
        renderKPIs();
      }
    });

    $('#ap-tbody').addEventListener('click', async e => {
      const row = e.target.closest('tr[data-id]');
      if (!row) return;
      const id = row.dataset.id;
      const prop = properties.find(p => p.id === id);

      if (e.target.classList.contains('js-edit') && prop) {
        openPropertyModal(prop);
      } else if (e.target.classList.contains('js-del')) {
        if (!confirm(`Delete "${prop?.n || id}"?`)) return;
        const res = await STORE.deleteProperty(id);
        properties = res.properties;
        renderKPIs();
        renderPropertiesTable();
      }
    });

    // Enquiry status updates
    $('#ae-tbody').addEventListener('change', async e => {
      if (!e.target.classList.contains('js-enq-status')) return;
      const row = e.target.closest('tr[data-id]');
      if (!row) return;
      const status = e.target.value;
      await STORE.updateEnquiryStatus(row.dataset.id, status);
      const item = enquiries.find(x => x.id === row.dataset.id);
      if (item) item.status = status;
      renderKPIs();
    });

    // Export CSV
    $('#btn-export-csv').addEventListener('click', () => {
      const headers = ['Date', 'Name', 'Phone', 'Email', 'Property', 'Budget', 'VisitDate', 'Status', 'Message'];
      const rows = enquiries.map(e => [
        e.createdAt, e.name, e.phone, e.email, e.property, e.budget, e.visitDate, e.status, e.message
      ].map(v => `"${String(v || '').replace(/^(?=[=+\-@\t\r])/, "'").replace(/"/g, '""')}"`).join(','));
      const csv = [headers.join(','), ...rows].join('\n');
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `ha-property-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
      a.click();
    });

    // Modal controls
    $('#btn-add-prop').addEventListener('click', () => openPropertyModal(null));
    $('#modal-close').addEventListener('click', () => { $('#prop-modal').hidden = true; });
    $('#pf-img-previews').addEventListener('click', e => {
      const btn = e.target.closest('[data-rm-img]');
      if (!btn) return;
      modalImages.splice(Number(btn.dataset.rmImg), 1);
      renderModalImages();
    });

    $('#pf-img-upload').addEventListener('change', async e => {
      const files = [...e.target.files];
      for (const f of files) {
        const dataUrl = await compressImage(f);
        modalImages.push(dataUrl);
      }
      renderModalImages();
      e.target.value = '';
    });

    $('#prop-form').addEventListener('submit', async e => {
      e.preventDefault();
      const id = $('#pf-id').value;
      const isEdit = !!id;
      const listingType = $('#pf-listing').value;
      const priceVal = Number($('#pf-price').value);
      const name = $('#pf-name').value.trim();
      const area = $('#pf-area').value.trim();
      const sq = Number($('#pf-sq').value);

      if (!name || !area || !sq) {
        $('#pf-msg').textContent = 'Please fill in Title, Micro-market, and Area.';
        $('#pf-msg').className = 'form-msg show err';
        return;
      }

      const existing = isEdit ? properties.find(p => p.id === id) : {};
      const prop = {
        ...existing,
        id: id || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4),
        n: name,
        k: $('#pf-type').value,
        listingType,
        loc: $('#pf-loc').value,
        area,
        cr: listingType === 'rent' ? priceVal / 1e7 : priceVal,
        rentMonthly: listingType === 'rent' ? priceVal : undefined,
        st: $('#pf-st').value,
        beds: Number($('#pf-beds').value || 0),
        baths: Number($('#pf-baths').value || 0),
        sq,
        bhk: $('#pf-bhk').value.trim() || '4 BHK',
        rera: $('#pf-rera').value.trim() || '',
        story: $('#pf-story').value.trim(),
        amenities: $('#pf-amenities').value.split(',').map(s => s.trim()).filter(Boolean),
        img: modalImages.length ? modalImages : ['villa-dusk'],
        featured: $('#pf-featured').checked,
        createdAt: existing?.createdAt || new Date().toISOString()
      };

      const res = await STORE.saveProperty(prop, isEdit);
      properties = res.properties;
      renderKPIs();
      renderPropertiesTable();
      $('#prop-modal').hidden = true;
    });
  }

  document.addEventListener('DOMContentLoaded', init);
})();
