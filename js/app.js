import { COMPLEXES, COMPOUNDS, FIGURES, I18N } from './data.js';

const EMAIL = 'alexhdz3110@gmail.com';
const SCHEME_BY_ID = {
  '5I3Q_C2': 'greenCarbon',
  '6XD0_C5': 'cyanCarbon',
  '6XD1_C10': 'magentaCarbon',
  '2J7U_C2': 'yellowCarbon'
};

const state = {
  lang: localStorage.getItem('ah_portfolio_lang') || 'es',
  activeComplexIdx: 0,
  showSurface: false,
  showLabels: true,
  isSpinning: false,
  showAllCompounds: false,
  lightboxIdx: 0,
  viewer: null,
  pdbCache: new Map(),
  currentSurface: null
};

/* ---------- Helpers ---------- */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.es[key] ?? key;
}

/* ---------- Bilingual UI Rendering ---------- */
function applyTranslations() {
  document.documentElement.lang = state.lang;

  $$('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') el.textContent = val;
  });

  $$('[data-i18n-placeholder]').forEach((el) => {
    const key = el.getAttribute('data-i18n-placeholder');
    const val = t(key);
    if (typeof val === 'string') el.setAttribute('placeholder', val);
  });

  // Service bullet lists
  ['srv1Items', 'srv2Items', 'srv3Items', 'srv4Items'].forEach((listKey) => {
    const ul = $(`[data-i18n-list="${listKey}"]`);
    if (!ul) return;
    const items = t(listKey);
    if (Array.isArray(items)) {
      ul.innerHTML = items.map((item) => `<li>${item}</li>`).join('');
    }
  });

  // Language toggle buttons
  $$('.lang-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === state.lang);
  });

  renderComplexTabs();
  updateComplexInfoPanel();
  renderCompoundTable();
  renderGallery();
  if ($('#lightbox')?.classList.contains('open')) {
    updateLightboxView();
  }
}

/* ---------- 3Dmol.js Interactive Molecular Viewer ---------- */
function renderComplexTabs() {
  const container = $('#lab-tabs');
  if (!container) return;

  container.innerHTML = COMPLEXES.map((c, idx) => `
    <button
      type="button"
      class="lab-tab ${idx === state.activeComplexIdx ? 'active' : ''}"
      style="--tab-accent: ${c.accent}"
      data-complex-idx="${idx}"
      aria-pressed="${idx === state.activeComplexIdx}"
    >
      <span class="lab-tab-name">${c.tabLabel[state.lang]}</span>
      <span class="lab-tab-meta">${c.tabMeta}</span>
    </button>
  `).join('');

  container.querySelectorAll('.lab-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.complexIdx);
      if (idx !== state.activeComplexIdx) {
        state.activeComplexIdx = idx;
        renderComplexTabs();
        loadComplexInViewer(idx);
      }
    });
  });
}

function updateComplexInfoPanel() {
  const c = COMPLEXES[state.activeComplexIdx];
  if (!c) return;

  const badge = $('#lab-pdb-badge');
  if (badge) badge.textContent = `PDB ${c.pdb} · ${c.ligandResn}`;

  const swatch = $('#legend-ligand-swatch');
  if (swatch) swatch.style.background = c.ligandColor;

  $('#stat-affinity').textContent = `${c.vina} · RMSD ${c.rmsd}`;
  $('#stat-conservation').textContent = c.conservation;
  $('#stat-closest').textContent = `${c.formula} · ${c.closest}`;
}

function initViewer() {
  const stage = $('#mol3d-viewer');
  if (!stage) return;

  if (typeof window.$3Dmol === 'undefined') {
    const loader = $('#viewer-loading');
    if (loader) {
      loader.innerHTML = `<span>${state.lang === 'es'
        ? 'No se pudo cargar 3Dmol.js (verifica conexión a internet).'
        : 'Could not load 3Dmol.js (check internet connection).'}</span>`;
    }
    return;
  }

  state.viewer = window.$3Dmol.createViewer(stage, {
    backgroundColor: '#0b1220',
    antialias: true
  });

  loadComplexInViewer(state.activeComplexIdx);

  window.addEventListener('resize', () => {
    if (state.viewer) {
      state.viewer.resize();
      state.viewer.render();
    }
  });
}

async function fetchPdb(file) {
  if (state.pdbCache.has(file)) return state.pdbCache.get(file);
  const res = await fetch(file);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const text = await res.text();
  state.pdbCache.set(file, text);
  return text;
}

async function loadComplexInViewer(idx) {
  const c = COMPLEXES[idx];
  const loader = $('#viewer-loading');
  if (!c || !state.viewer) return;

  updateComplexInfoPanel();
  if (loader) loader.classList.remove('hidden');

  try {
    const pdbData = await fetchPdb(c.file);
    const v = state.viewer;

    v.clear();
    state.currentSurface = null;
    v.addModel(pdbData, 'pdb');

    // 1. Protein cartoon backdrop
    v.setStyle(
      { chain: 'A', hetflag: false },
      { cartoon: { color: '#64748b', opacity: 0.86 } }
    );

    // 2. Highlight binding pocket residues (<= 4 Å from QC_REPORT.json)
    v.setStyle(
      { chain: 'A', resi: c.pocketResis, hetflag: false },
      {
        cartoon: { color: '#94a3b8', opacity: 0.96 },
        stick: { radius: 0.16, colorscheme: 'orangeCarbon' }
      }
    );

    // 3. Structural Zn2+ ions preserved in receptor
    v.setStyle(
      { resn: 'ZN' },
      { sphere: { radius: 1.05, color: '#818cf8' } }
    );

    // 4. Docked lead diterpene (hide hydrogens for PyMOL-like clarity)
    const ligScheme = SCHEME_BY_ID[c.id] || 'greenCarbon';
    v.setStyle(
      { chain: c.ligandChain },
      {
        stick: { radius: 0.24, colorscheme: ligScheme },
        sphere: { scale: 0.25, colorscheme: ligScheme }
      }
    );
    v.setStyle({ chain: c.ligandChain, elem: 'H' }, {});

    // Apply current surface & label toggles
    if (state.showSurface) {
      applyPocketSurface(c);
    }
    if (state.showLabels) {
      applyPocketLabels(c);
    }

    v.zoomTo({ chain: c.ligandChain }, 500);
    v.zoom(0.82, 500);
    v.spin(state.isSpinning ? 'y' : false);
    v.render();
  } catch (err) {
    console.error('Error loading PDB complex:', err);
    if (loader) {
      loader.innerHTML = `<span>${state.lang === 'es'
        ? 'Error cargando archivo PDB local (abre mediante servidor HTTP o GitHub Pages).'
        : 'Error loading PDB file (serve over HTTP or GitHub Pages).'}</span>`;
      return;
    }
  }

  if (loader) loader.classList.add('hidden');
}

function applyPocketSurface(c) {
  if (!state.viewer) return;
  if (state.currentSurface) {
    state.viewer.removeSurface(state.currentSurface);
    state.currentSurface = null;
  }
  state.currentSurface = state.viewer.addSurface(
    window.$3Dmol.SurfaceType.VDW,
    { opacity: 0.28, color: c.accent },
    { chain: 'A', resi: c.pocketResis, hetflag: false }
  );
}

function applyPocketLabels(c) {
  if (!state.viewer) return;
  state.viewer.removeAllLabels();
  const model = state.viewer.getModel(0);
  if (!model) return;

  const atoms = model.selectedAtoms({ chain: 'A', resi: c.keyLabelResis, atom: 'CA' });
  atoms.forEach((a) => {
    const resFormatted = a.resn.charAt(0) + a.resn.slice(1).toLowerCase() + a.resi;
    state.viewer.addLabel(resFormatted, {
      position: { x: a.x, y: a.y, z: a.z },
      backgroundColor: 'rgba(15, 23, 42, 0.78)',
      borderColor: 'rgba(148, 163, 184, 0.35)',
      borderThickness: 1,
      fontColor: '#f8fafc',
      fontSize: 11,
      inFront: true,
      showBackground: true
    });
  });
}

function wireViewerControls() {
  $('#btn-zoom-pocket')?.addEventListener('click', () => {
    const c = COMPLEXES[state.activeComplexIdx];
    if (!state.viewer || !c) return;
    state.viewer.zoomTo({ chain: c.ligandChain }, 550);
    state.viewer.zoom(0.82, 550);
  });

  $('#btn-full-view')?.addEventListener('click', () => {
    if (!state.viewer) return;
    state.viewer.zoomTo({}, 550);
  });

  $('#btn-surface')?.addEventListener('click', (e) => {
    const c = COMPLEXES[state.activeComplexIdx];
    if (!state.viewer || !c) return;
    state.showSurface = !state.showSurface;
    e.currentTarget.classList.toggle('active', state.showSurface);
    if (state.showSurface) {
      applyPocketSurface(c);
    } else if (state.currentSurface) {
      state.viewer.removeSurface(state.currentSurface);
      state.currentSurface = null;
    }
    state.viewer.render();
  });

  $('#btn-labels')?.addEventListener('click', (e) => {
    const c = COMPLEXES[state.activeComplexIdx];
    if (!state.viewer || !c) return;
    state.showLabels = !state.showLabels;
    e.currentTarget.classList.toggle('active', state.showLabels);
    if (state.showLabels) {
      applyPocketLabels(c);
    } else {
      state.viewer.removeAllLabels();
    }
    state.viewer.render();
  });

  $('#btn-spin')?.addEventListener('click', (e) => {
    if (!state.viewer) return;
    state.isSpinning = !state.isSpinning;
    e.currentTarget.classList.toggle('active', state.isSpinning);
    state.viewer.spin(state.isSpinning ? 'y' : false);
  });
}

/* ---------- Quantitative Results Table ---------- */
function renderCompoundTable() {
  const tbody = $('#compounds-tbody');
  if (!tbody) return;

  const rows = state.showAllCompounds ? COMPOUNDS : COMPOUNDS.filter((c) => c.lead);
  tbody.innerHTML = rows.map((c) => `
    <tr class="${c.lead ? 'lead-row' : ''}">
      <td><span class="cmpd-id ${c.badgeClass}">${c.id}</span></td>
      <td><strong>${c.name}</strong></td>
      <td class="mono ${c.id === 'C2' ? 'score-strong' : ''}">${c.npocket}</td>
      <td class="mono ${c.id === 'C5' ? 'score-strong' : ''}">${c.nitd434}</td>
      <td class="mono ${c.id === 'C10' ? 'score-strong' : ''}">${c.motifF}</td>
      <td class="mono ${c.id === 'C2' ? 'score-strong' : ''}">${c.cavityB}</td>
      <td class="mono">${c.qed} / ${c.fsp3}</td>
      <td class="mono">${c.hlm}</td>
      <td class="mono">${c.herg}</td>
      <td class="mono">${c.rules}</td>
      <td>${c.role[state.lang]}</td>
    </tr>
  `).join('');

  $$('[data-table-mode]').forEach((btn) => {
    const isAll = btn.dataset.tableMode === 'all';
    btn.classList.toggle('active', isAll === state.showAllCompounds);
  });
}

/* ---------- Publication Figures Gallery & Lightbox ---------- */
function renderGallery() {
  const grid = $('#figures-gallery');
  if (!grid) return;

  grid.innerHTML = FIGURES.map((f, idx) => `
    <article class="figure-card ${f.wide ? 'wide' : ''}">
      <button type="button" class="figure-thumb-btn" data-fig-idx="${idx}" aria-label="${f.title[state.lang]}">
        <img src="${f.img[state.lang]}" alt="${f.title[state.lang]}" loading="lazy" />
        <span class="zoom-pill">🔍 ${t('zoomLabel')}</span>
      </button>
      <div class="figure-body">
        <span class="figure-tag">${f.tag[state.lang]}</span>
        <h4>${f.title[state.lang]}</h4>
        <p>${f.caption[state.lang]}</p>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.figure-thumb-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      openLightbox(Number(btn.dataset.figIdx));
    });
  });
}

function openLightbox(idx) {
  state.lightboxIdx = idx;
  updateLightboxView();
  $('#lightbox')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  $('#lightbox')?.classList.remove('open');
  document.body.style.overflow = '';
}

function updateLightboxView() {
  const f = FIGURES[state.lightboxIdx];
  if (!f) return;
  $('#lb-title').textContent = `${state.lightboxIdx + 1}/${FIGURES.length} — ${f.title[state.lang]}`;
  $('#lb-img').src = f.img[state.lang];
  $('#lb-img').alt = f.title[state.lang];
  $('#lb-caption').textContent = f.caption[state.lang];
}

function wireLightbox() {
  $('#lb-close')?.addEventListener('click', closeLightbox);
  $('#lb-prev')?.addEventListener('click', () => {
    state.lightboxIdx = (state.lightboxIdx - 1 + FIGURES.length) % FIGURES.length;
    updateLightboxView();
  });
  $('#lb-next')?.addEventListener('click', () => {
    state.lightboxIdx = (state.lightboxIdx + 1) % FIGURES.length;
    updateLightboxView();
  });
  $('#lightbox')?.addEventListener('click', (e) => {
    if (e.target.id === 'lightbox') closeLightbox();
  });
  document.addEventListener('keydown', (e) => {
    if (!$('#lightbox')?.classList.contains('open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') $('#lb-prev')?.click();
    if (e.key === 'ArrowRight') $('#lb-next')?.click();
  });
}

/* ---------- Smart Quote / Contact Form ---------- */
function buildInquiryText() {
  const select = $('#f-type');
  const typeText = select?.options[select.selectedIndex]?.text || '';
  const name = $('#f-name')?.value.trim() || '-';
  const topic = $('#f-topic')?.value.trim() || '-';
  const msg = $('#f-msg')?.value.trim() || '-';

  const subject = `[Portafolio] ${typeText} — ${topic !== '-' ? topic : name}`;
  const body = state.lang === 'es'
    ? `Hola Dr. Alejandro Hernández Herrera,\n\nTipo de solicitud: ${typeText}\nNombre / Institución: ${name}\nTema / Blanco / Curso: ${topic}\n\nDetalles:\n${msg}\n\nSaludos cordiales.`
    : `Hello Dr. Alejandro Hernández Herrera,\n\nInquiry type: ${typeText}\nName / Institution: ${name}\nTarget / Topic / Course: ${topic}\n\nDetails:\n${msg}\n\nBest regards.`;

  return { subject, body };
}

function wireContactForm() {
  const feedback = $('#form-feedback');

  $('#contact-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const { subject, body } = buildInquiryText();
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (feedback) feedback.textContent = t('mailOpened');
  });

  $('#btn-copy-brief')?.addEventListener('click', async () => {
    const { subject, body } = buildInquiryText();
    try {
      await navigator.clipboard.writeText(`${subject}\n\n${body}`);
      if (feedback) feedback.textContent = t('copiedOk');
    } catch {
      if (feedback) feedback.textContent = `${EMAIL} — ${subject}`;
    }
  });

  // Quick prefill from service/course buttons
  $$('[data-prefill]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const val = btn.dataset.prefill;
      const select = $('#f-type');
      const topic = $('#f-topic');
      if (select && val) select.value = val;
      if (topic && btn.dataset.topic) topic.value = btn.dataset.topic;
    });
  });
}

/* ---------- Navigation & Initialization ---------- */
function wireNavigation() {
  const navToggle = $('#nav-toggle');
  const navLinks = $('#nav-links');

  navToggle?.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(open));
  });

  navLinks?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      navToggle?.setAttribute('aria-expanded', 'false');
    });
  });

  $$('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang;
      if (next && next !== state.lang) {
        state.lang = next;
        localStorage.setItem('ah_portfolio_lang', next);
        applyTranslations();
      }
    });
  });

  $$('[data-table-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.showAllCompounds = btn.dataset.tableMode === 'all';
      renderCompoundTable();
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  wireNavigation();
  wireViewerControls();
  wireLightbox();
  wireContactForm();
  applyTranslations();
  initViewer();
});
