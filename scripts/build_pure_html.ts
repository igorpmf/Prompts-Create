import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { CATEGORIES } from '../src/data/categories';
import { PROMPT_CODES } from '../src/data/codes';

const ROOT = path.resolve(process.cwd());
const PURE_DIR = path.join(ROOT, 'pure-html');
const PUBLIC_EXAMPLES = path.join(ROOT, 'public', 'examples');
const PURE_EXAMPLES = path.join(PURE_DIR, 'examples');
const ZIP_PATH = path.join(ROOT, 'pure-html.zip');

const pureCodes = PROMPT_CODES.map((c) => ({
  id: c.id,
  code: c.code,
  category: c.category,
  description: c.description,
  image: `examples/${c.id.toLowerCase()}.jpg`,
}));

const scriptContent = `(() => {
  const FAVORITES_KEY = 'chatgpt_image_codes_favorites_v1';
  const DEFAULT_SUBJECT = 'Retrato de uma pessoa em ambiente urbano';

  const CATEGORIES = ${JSON.stringify(CATEGORIES, null, 2)};

  const PROMPT_CODES = ${JSON.stringify(pureCodes, null, 2)};

  const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

  let state = {
    searchQuery: '',
    activeCategory: 'tudo',
    onlyFavorites: false,
    favorites: loadFavorites(),
    builderIds: [],
    promptSubject: DEFAULT_SUBJECT,
    isExpanded: false,
    lightboxId: null,
    copiedId: null,
  };

  let toastTimer = null;
  let copiedTimer = null;

  const els = {
    main: document.getElementById('app-main'),
    searchInput: document.getElementById('search-input'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    favToggleBtn: document.getElementById('favorites-toggle-btn'),
    favCountBadge: document.getElementById('favorites-count-badge'),
    categoryBar: document.getElementById('category-bar'),
    statusText: document.getElementById('status-text'),
    statusCatBadge: document.getElementById('status-category-badge'),
    statusFavBadge: document.getElementById('status-fav-badge'),
    resetAllBtn: document.getElementById('reset-all-btn'),
    cardsGrid: document.getElementById('cards-grid'),
    emptyState: document.getElementById('empty-state'),
    emptyClearBtn: document.getElementById('empty-clear-btn'),
    lightbox: document.getElementById('lightbox'),
    lbImg: document.getElementById('lb-img'),
    lbCode: document.getElementById('lb-code'),
    lbCategory: document.getElementById('lb-category'),
    lbDesc: document.getElementById('lb-desc'),
    lbCopyBtn: document.getElementById('lb-copy-btn'),
    lbBuilderBtn: document.getElementById('lb-builder-btn'),
    lbFavBtn: document.getElementById('lb-fav-btn'),
    lbCloseBtn: document.getElementById('lb-close-btn'),
    lbPrevDesktop: document.getElementById('lb-prev-desktop'),
    lbNextDesktop: document.getElementById('lb-next-desktop'),
    lbPrevMobile: document.getElementById('lb-prev-mobile'),
    lbNextMobile: document.getElementById('lb-next-mobile'),
    builder: document.getElementById('prompt-builder'),
    pbCount: document.getElementById('pb-count'),
    pbChips: document.getElementById('pb-chips'),
    pbClearBtn: document.getElementById('pb-clear-btn'),
    pbExpandBtn: document.getElementById('pb-expand-btn'),
    pbExpanded: document.getElementById('pb-expanded'),
    pbSubjectInput: document.getElementById('pb-subject-input'),
    pbPreview: document.getElementById('pb-preview'),
    pbCopyBtn: document.getElementById('pb-copy-btn'),
    toast: document.getElementById('toast'),
    toastMsg: document.getElementById('toast-msg'),
  };

  function normalizeText(value) {
    return String(value || '')
      .normalize('NFD')
      .replace(/[\\u0300-\\u036f]/g, '')
      .toLowerCase()
      .trim();
  }

  function loadFavorites() {
    try {
      const raw = window.localStorage.getItem(FAVORITES_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
    } catch {
      return [];
    }
  }

  function saveFavorites() {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(state.favorites));
    } catch {
      // ignore
    }
  }

  function showToast(msg) {
    els.toastMsg.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.classList.add('hidden');
    }, 2400);
  }

  async function copyToClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch {
      // fallback
    }
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch {
      return false;
    }
  }

  function getFilteredCodes() {
    const favSet = new Set(state.favorites);
    const q = normalizeText(state.searchQuery);
    return PROMPT_CODES.filter((item) => {
      if (state.onlyFavorites && !favSet.has(item.id)) return false;
      if (state.activeCategory !== 'tudo' && item.category !== state.activeCategory) return false;
      if (!q) return true;
      const cat = CATEGORY_MAP[item.category];
      const hay = normalizeText(\`\${item.code} \${cat ? cat.label : ''} \${item.description}\`);
      return hay.includes(q);
    });
  }

  function getCategoryCounts() {
    const counts = {};
    CATEGORIES.forEach((c) => {
      counts[c.id] = 0;
    });
    PROMPT_CODES.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });
    return counts;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function renderTopControls() {
    els.clearSearchBtn.classList.toggle('hidden', !state.searchQuery);
    els.favToggleBtn.classList.toggle('active', state.onlyFavorites);
    els.favToggleBtn.setAttribute('aria-pressed', String(state.onlyFavorites));
    els.favCountBadge.textContent = String(state.favorites.length);
    els.favCountBadge.classList.toggle('hidden', state.favorites.length === 0);
  }

  function renderCategories() {
    const counts = getCategoryCounts();
    const isAll = state.activeCategory === 'tudo';
    let html = \`<button type="button" data-cat="tudo" class="cat-pill cat-pill-all \${isAll ? 'active' : ''}" aria-pressed="\${isAll}">tudo</button>\`;

    CATEGORIES.forEach((cat) => {
      const isActive = state.activeCategory === cat.id;
      const style = isActive ? \`style="background-color:\${cat.pillBg};color:\${cat.pillText}"\` : '';
      const countHtml = isActive ? '' : \`<span class="cat-count">(\${counts[cat.id] || 0})</span>\`;
      html += \`<button type="button" data-cat="\${cat.id}" \${style} class="cat-pill \${isActive ? 'active' : ''}" aria-pressed="\${isActive}"><span>\${escapeHtml(cat.label)}</span>\${countHtml}</button>\`;
    });

    els.categoryBar.innerHTML = html;
  }

  function renderStatus(filtered) {
    els.statusText.innerHTML = \`Mostrando <strong>\${filtered.length}</strong> de <span class="mono">\${PROMPT_CODES.length}</span> códigos\`;

    if (state.activeCategory !== 'tudo') {
      const cat = CATEGORY_MAP[state.activeCategory];
      els.statusCatBadge.textContent = cat.label;
      els.statusCatBadge.style.backgroundColor = cat.badgeBg;
      els.statusCatBadge.style.color = cat.badgeText;
      els.statusCatBadge.classList.remove('hidden');
    } else {
      els.statusCatBadge.classList.add('hidden');
    }

    els.statusFavBadge.classList.toggle('hidden', !state.onlyFavorites);
    const hasFilters = state.activeCategory !== 'tudo' || state.onlyFavorites || state.searchQuery.trim().length > 0;
    els.resetAllBtn.classList.toggle('hidden', !hasFilters);
  }

  function renderCards(filtered) {
    if (filtered.length === 0) {
      els.cardsGrid.innerHTML = '';
      els.cardsGrid.classList.add('hidden');
      els.emptyState.classList.remove('hidden');
      return;
    }

    els.emptyState.classList.add('hidden');
    els.cardsGrid.classList.remove('hidden');

    const favSet = new Set(state.favorites);
    const builderSet = new Set(state.builderIds);

    els.cardsGrid.innerHTML = filtered
      .map((item) => {
        const cat = CATEGORY_MAP[item.category];
        const isFav = favSet.has(item.id);
        const isInBuilder = builderSet.has(item.id);
        const isCopied = state.copiedId === item.id;

        return \`
          <article class="code-card" data-id="\${escapeHtml(item.id)}">
            <div class="card-media">
              <img src="\${escapeHtml(item.image)}" alt="Exemplo visual do comando \${escapeHtml(item.code)}" loading="lazy" referrerpolicy="no-referrer" onerror="this.outerHTML='<div class=\\'card-img-fallback\\'><span>\${escapeHtml(item.code)}</span></div>'" />
              <button type="button" class="card-zoom-trigger" data-action="zoom" data-id="\${escapeHtml(item.id)}" aria-label="Ampliar exemplo de \${escapeHtml(item.code)}"></button>
              <div class="card-scrim-top" aria-hidden="true"></div>
              <div class="card-scrim-bottom" aria-hidden="true"></div>
              <span class="card-badge" style="background-color:\${cat.badgeBg};color:\${cat.badgeText}">\${escapeHtml(cat.label)}</span>
              <div class="card-overlay-actions">
                <button type="button" class="icon-circle-btn \${isInBuilder ? 'builder-active' : ''}" data-action="builder" data-id="\${escapeHtml(item.id)}" aria-pressed="\${isInBuilder}" aria-label="\${isInBuilder ? 'Remover do construtor' : 'Adicionar ao construtor'}">
                  \${isInBuilder
                    ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M20 6 9 17l-5-5"/></svg>'
                    : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14"/><path d="M5 12h14"/></svg>'}
                </button>
                <button type="button" class="icon-circle-btn \${isFav ? 'fav-active' : ''}" data-action="favorite" data-id="\${escapeHtml(item.id)}" aria-pressed="\${isFav}" aria-label="\${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
                </button>
              </div>
              <span class="zoom-pill" aria-hidden="true">Ampliar</span>
            </div>
            <div class="card-body">
              <div>
                <div class="card-head">
                  <button type="button" class="card-code-btn" data-action="copy" data-id="\${escapeHtml(item.id)}">\${escapeHtml(item.code)}</button>
                  <button type="button" class="copy-mini-btn \${isCopied ? 'copied' : ''}" data-action="copy" data-id="\${escapeHtml(item.id)}">\${isCopied ? 'copiado' : 'copiar'}</button>
                </div>
                <button type="button" class="card-desc-btn" data-action="copy" data-id="\${escapeHtml(item.id)}">\${escapeHtml(item.description)}</button>
              </div>
              <div class="card-footer">
                <span>clique no texto para copiar</span>
                <span class="card-footer-hint">clique na foto para ampliar</span>
              </div>
            </div>
          </article>
        \`;
      })
      .join('');
  }

  function renderBuilder() {
    const byId = new Map(PROMPT_CODES.map((c) => [c.id, c]));
    const selected = state.builderIds.map((id) => byId.get(id)).filter(Boolean);

    els.main.classList.toggle('has-builder', selected.length > 0);
    els.builder.classList.toggle('hidden', selected.length === 0);
    if (selected.length === 0) return;

    els.pbCount.textContent = \`\${selected.length} \${selected.length === 1 ? 'código selecionado' : 'códigos selecionados'}\`;

    els.pbChips.innerHTML = selected
      .map((item) => {
        const cat = CATEGORY_MAP[item.category];
        return \`<span class="pb-chip" style="background-color:\${cat.badgeBg};color:\${cat.badgeText}"><span>\${escapeHtml(item.code)}</span><button type="button" data-remove-id="\${escapeHtml(item.id)}" aria-label="Remover \${escapeHtml(item.code)}">&times;</button></span>\`;
      })
      .join('');

    els.pbExpanded.classList.toggle('hidden', !state.isExpanded);
    els.pbExpandBtn.textContent = state.isExpanded ? 'Recolher' : 'Expandir';
    els.pbExpandBtn.setAttribute('aria-expanded', String(state.isExpanded));

    const cleanSub = state.promptSubject.trim();
    const tokens = selected.map((c) => c.code).join(' ');
    els.pbPreview.textContent = cleanSub ? \`\${cleanSub} \${tokens}\` : tokens;
  }

  function renderLightbox(filtered) {
    if (!state.lightboxId) {
      els.lightbox.classList.add('hidden');
      return;
    }

    const idx = filtered.findIndex((c) => c.id === state.lightboxId);
    if (idx < 0) {
      state.lightboxId = null;
      els.lightbox.classList.add('hidden');
      return;
    }

    const item = filtered[idx];
    const cat = CATEGORY_MAP[item.category];
    const isFav = state.favorites.includes(item.id);
    const isInBuilder = state.builderIds.includes(item.id);
    const isCopied = state.copiedId === item.id;

    els.lbImg.src = item.image;
    els.lbImg.alt = \`Exemplo ampliado de \${item.code}\`;
    els.lbCode.textContent = item.code;
    els.lbCategory.textContent = cat.label;
    els.lbCategory.style.backgroundColor = cat.badgeBg;
    els.lbCategory.style.color = cat.badgeText;
    els.lbDesc.textContent = item.description;

    els.lbCopyBtn.textContent = isCopied ? 'Copiado!' : \`Copiar \${item.code}\`;
    els.lbBuilderBtn.textContent = isInBuilder ? 'Adicionado ao Prompt' : '+ Adicionar ao Prompt';
    els.lbBuilderBtn.classList.toggle('active', isInBuilder);
    els.lbFavBtn.textContent = isFav ? 'Favoritado' : 'Favoritar';
    els.lbFavBtn.classList.toggle('active', isFav);

    const hasPrev = idx > 0;
    const hasNext = idx < filtered.length - 1;
    els.lbPrevDesktop.classList.toggle('hidden', !hasPrev);
    els.lbNextDesktop.classList.toggle('hidden', !hasNext);
    els.lbPrevMobile.disabled = !hasPrev;
    els.lbNextMobile.disabled = !hasNext;

    els.lightbox.classList.remove('hidden');
  }

  function render() {
    const filtered = getFilteredCodes();
    renderTopControls();
    renderCategories();
    renderStatus(filtered);
    renderCards(filtered);
    renderBuilder();
    renderLightbox(filtered);
  }

  async function copyCode(id) {
    const item = PROMPT_CODES.find((c) => c.id === id);
    if (!item) return;
    await copyToClipboard(item.code);
    state.copiedId = id;
    showToast(\`\${item.code} copiado!\`);
    clearTimeout(copiedTimer);
    copiedTimer = setTimeout(() => {
      state.copiedId = null;
      render();
    }, 1600);
    render();
  }

  function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
      state.favorites = state.favorites.filter((x) => x !== id);
    } else {
      state.favorites = [...state.favorites, id];
    }
    saveFavorites();
    render();
  }

  function toggleBuilder(id) {
    if (state.builderIds.includes(id)) {
      state.builderIds = state.builderIds.filter((x) => x !== id);
    } else {
      state.builderIds = [...state.builderIds, id];
    }
    render();
  }

  function resetAll() {
    state.searchQuery = '';
    state.activeCategory = 'tudo';
    state.onlyFavorites = false;
    els.searchInput.value = '';
    render();
  }

  function stepLightbox(delta) {
    const filtered = getFilteredCodes();
    const idx = filtered.findIndex((c) => c.id === state.lightboxId);
    if (idx < 0) return;
    const next = filtered[idx + delta];
    if (next) {
      state.lightboxId = next.id;
      render();
    }
  }

  // Event listeners
  els.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    render();
  });

  els.clearSearchBtn.addEventListener('click', () => {
    state.searchQuery = '';
    els.searchInput.value = '';
    els.searchInput.focus();
    render();
  });

  els.favToggleBtn.addEventListener('click', () => {
    state.onlyFavorites = !state.onlyFavorites;
    render();
  });

  els.categoryBar.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-cat]');
    if (!btn) return;
    const cat = btn.getAttribute('data-cat');
    state.activeCategory = state.activeCategory === cat && cat !== 'tudo' ? 'tudo' : cat;
    render();
  });

  els.resetAllBtn.addEventListener('click', resetAll);
  els.emptyClearBtn.addEventListener('click', resetAll);

  els.cardsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    if (!btn) return;
    const action = btn.getAttribute('data-action');
    const id = btn.getAttribute('data-id');
    if (!id) return;
    if (action === 'copy') copyCode(id);
    if (action === 'favorite') toggleFavorite(id);
    if (action === 'builder') toggleBuilder(id);
    if (action === 'zoom') {
      state.lightboxId = id;
      render();
    }
  });

  els.pbChips.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-remove-id]');
    if (!btn) return;
    toggleBuilder(btn.getAttribute('data-remove-id'));
  });

  els.pbClearBtn.addEventListener('click', () => {
    state.builderIds = [];
    render();
  });

  els.pbExpandBtn.addEventListener('click', () => {
    state.isExpanded = !state.isExpanded;
    render();
  });

  els.pbSubjectInput.addEventListener('input', (e) => {
    state.promptSubject = e.target.value;
    renderBuilder();
  });

  els.pbCopyBtn.addEventListener('click', async () => {
    const byId = new Map(PROMPT_CODES.map((c) => [c.id, c]));
    const tokens = state.builderIds.map((id) => byId.get(id)?.code).filter(Boolean).join(' ');
    const cleanSub = state.promptSubject.trim();
    const promptText = cleanSub ? \`\${cleanSub} \${tokens}\` : tokens;
    if (!promptText) return;
    await copyToClipboard(promptText);
    showToast('Prompt completo copiado!');
  });

  els.lbCloseBtn.addEventListener('click', () => {
    state.lightboxId = null;
    render();
  });
  els.lightbox.addEventListener('click', (e) => {
    if (e.target === els.lightbox) {
      state.lightboxId = null;
      render();
    }
  });
  els.lbPrevDesktop.addEventListener('click', () => stepLightbox(-1));
  els.lbNextDesktop.addEventListener('click', () => stepLightbox(1));
  els.lbPrevMobile.addEventListener('click', () => stepLightbox(-1));
  els.lbNextMobile.addEventListener('click', () => stepLightbox(1));
  els.lbCopyBtn.addEventListener('click', () => state.lightboxId && copyCode(state.lightboxId));
  els.lbBuilderBtn.addEventListener('click', () => state.lightboxId && toggleBuilder(state.lightboxId));
  els.lbFavBtn.addEventListener('click', () => state.lightboxId && toggleFavorite(state.lightboxId));

  window.addEventListener('keydown', (e) => {
    if (state.lightboxId) {
      if (e.key === 'Escape') {
        state.lightboxId = null;
        render();
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(-1);
      } else if (e.key === 'ArrowRight') {
        stepLightbox(1);
      }
      return;
    }

    const active = document.activeElement;
    const isInput = active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA');
    if (e.key === '/' && !isInput) {
      e.preventDefault();
      els.searchInput.focus();
    } else if (e.key === 'Escape' && active === els.searchInput) {
      if (state.searchQuery) {
        state.searchQuery = '';
        els.searchInput.value = '';
        render();
      } else {
        els.searchInput.blur();
      }
    }
  });

  render();
})();
`;

fs.mkdirSync(PURE_DIR, { recursive: true });
fs.writeFileSync(path.join(PURE_DIR, 'script.js'), scriptContent, 'utf8');

if (fs.existsSync(PUBLIC_EXAMPLES)) {
  fs.mkdirSync(PURE_EXAMPLES, { recursive: true });
  for (const file of fs.readdirSync(PUBLIC_EXAMPLES)) {
    if (file.endsWith('.jpg')) {
      fs.copyFileSync(path.join(PUBLIC_EXAMPLES, file), path.join(PURE_EXAMPLES, file));
    }
  }
}

// Package pure-html/ into pure-html.zip using python3 zipfile
const pyZip = `
import os, zipfile
root = 'pure-html'
with zipfile.ZipFile('${ZIP_PATH.replace(/\\/g, '\\\\')}', 'w', zipfile.ZIP_DEFLATED) as zf:
    for dirpath, _, filenames in os.walk(root):
        for fn in sorted(filenames):
            full = os.path.join(dirpath, fn)
            zf.write(full, full)
print('Created pure-html.zip with', len(zf.namelist()), 'files')
`;
execFileSync('python3', ['-c', pyZip], { stdio: 'inherit', cwd: ROOT });
