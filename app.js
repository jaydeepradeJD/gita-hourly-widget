(function () {
  const {
    CHAPTERS,
    VERSES,
    formatCountdown
  } = window.GitaData;

  const PUBLIC_APP_URL = 'https://jaydeepradejd.github.io/gita-hourly-widget/';
  const RAW_WIDGET_URL = 'https://raw.githubusercontent.com/jaydeepradeJD/gita-hourly-widget/main/ios/GitaHourlyWidget.scriptable.js';

  const TINY_INSTALLER_SCRIPT = `// Variables used by Scriptable.
// icon-color: deep-orange; icon-glyph: download;
// 1-Tap Installer & Updater for Bhagavad Gītā 700-Verse iPhone Widget
const URL = "${RAW_WIDGET_URL}";
const code = await new Request(URL).loadString();
let fm;
try { fm = FileManager.iCloud(); } catch (_) { fm = FileManager.local(); }
fm.writeString(fm.joinPath(fm.documentsDirectory(), "Gita Hourly.js"), code);
const a = new Alert();
a.title = "Gita Hourly Installed!";
a.message = "All 700 verses are ready. Long-press Home Screen → + → Scriptable → Edit Widget → select 'Gita Hourly' & set When Interacting → Run Script.";
a.addAction("Done");
await a.presentAlert();
Script.complete();`;

  const CADENCE_MS = {
    '15m': 15 * 60 * 1000,
    '30m': 30 * 60 * 1000,
    '1h': 60 * 60 * 1000,
    manual: 0
  };

  const params = new URLSearchParams(window.location.search);
  const isWidgetMode = params.get('mode') === 'widget';
  const mod = (n, m) => ((n % m) + m) % m;
  const getCadenceBucket = (ms, cad) => {
    const step = CADENCE_MS[cad];
    return step ? Math.floor(ms / step) : 0;
  };

  function parseVerseQuery(input) {
    const s = String(input || '').trim().toLowerCase();
    if (!s) return -1;
    const cv = s.match(/^(?:ch(?:apter)?\s*)?(\d{1,2})\s*[.:\s,v]+\s*(\d{1,2})$/);
    if (cv) {
      const c = Number(cv[1]), v = Number(cv[2]);
      return VERSES.findIndex((x) => x.chapter === c && x.verse === v);
    }
    const chOnly = s.match(/^ch(?:apter)?\s*(\d{1,2})$/);
    if (chOnly) {
      const c = Number(chOnly[1]);
      return VERSES.findIndex((x) => x.chapter === c);
    }
    if (/^#?(\d{1,3})$/.test(s)) {
      const n = Number(s.replace('#', ''));
      if (n >= 1 && n <= VERSES.length) return n - 1;
    }
    return -1;
  }

  const savedBookmark = (() => {
    try { return JSON.parse(localStorage.getItem('gita_bookmark_v1') || 'null'); } catch (_) { return null; }
  })();
  const initialCadence = (params.get('cadence') && CADENCE_MS[params.get('cadence')] !== undefined)
    ? params.get('cadence')
    : (savedBookmark && CADENCE_MS[savedBookmark.cadence] !== undefined ? savedBookmark.cadence : '15m');
  const nowInit = Date.now();
  const initBucket = getCadenceBucket(nowInit, initialCadence);
  const initAnchorIdx = (savedBookmark && typeof savedBookmark.anchorIndex === 'number')
    ? savedBookmark.anchorIndex
    : mod(initBucket, VERSES.length);
  const initAnchorBucket = (savedBookmark && typeof savedBookmark.anchorBucket === 'number')
    ? savedBookmark.anchorBucket
    : initBucket;
  const initElapsed = initialCadence === 'manual' ? 0 : Math.max(0, initBucket - initAnchorBucket);

  const deepLinkIdx = parseVerseQuery(params.get('verse'));
  const bookmarkActiveIdx = mod(initAnchorIdx + initElapsed, VERSES.length);

  const state = {
    cadence: initialCadence,
    anchorIndex: initAnchorIdx,
    anchorBucket: initAnchorBucket,
    currentBucket: initBucket,
    activeIndex: deepLinkIdx >= 0 ? deepLinkIdx : bookmarkActiveIdx,
    viewingSharedLink: deepLinkIdx >= 0,
    translitMode: params.get('translit') === 'simple'
      ? 'simple'
      : (localStorage.getItem('gita_translit') || 'iast'),
    showMeaning: params.get('meaning') === 'false'
      ? false
      : (localStorage.getItem('gita_meaning') !== 'false'),
    theme: params.get('theme') || localStorage.getItem('gita_theme') || 'auto',
    favorites: JSON.parse(localStorage.getItem('gita_favorites') || '[]'),
    previewSize: 'medium',
    showAllMatches: false,
    fullReadMode: false,
    shareCardTheme: 'light',
    shareCardRatio: 'portrait'
  };

  function persistBookmark(newIdx, newCadence) {
    if (newCadence && CADENCE_MS[newCadence] !== undefined) state.cadence = newCadence;
    const now = Date.now();
    const bucket = getCadenceBucket(now, state.cadence);
    state.activeIndex = mod(newIdx, VERSES.length);
    state.anchorIndex = state.activeIndex;
    state.anchorBucket = bucket;
    state.currentBucket = bucket;
    state.viewingSharedLink = false;
    localStorage.setItem('gita_bookmark_v1', JSON.stringify({
      anchorIndex: state.anchorIndex,
      anchorBucket: state.anchorBucket,
      cadence: state.cadence
    }));
  }

  const $ = (id) => document.getElementById(id);

  const els = {
    settingsToggle: $('settingsToggle'),
    settingsDrawer: $('settingsDrawer'),
    themeToggle: $('themeToggle'),
    modeIast: $('modeIast'),
    modeSimple: $('modeSimple'),
    cadenceSelect: $('cadenceSelect'),
    toggleMeaning: $('toggleMeaning'),
    verseRef: $('verseRef'),
    verseTheme: $('verseTheme'),
    timerPill: $('timerPill'),
    countdownLabel: $('countdownLabel'),
    hourProgressBar: $('hourProgressBar'),
    hourProgressFill: $('hourProgressFill'),
    browsingNotice: $('browsingNotice'),
    returnHourlyBtn: $('returnHourlyBtn'),
    verseCard: $('verseCard'),
    verseSanskrit: $('verseSanskrit'),
    verseTranslit: $('verseTranslit'),
    verseMeaning: $('verseMeaning'),
    verseChapterInfo: $('verseChapterInfo'),
    prevBtn: $('prevBtn'),
    nextBtn: $('nextBtn'),
    verseCounter: $('verseCounter'),
    favBtn: $('favBtn'),
    shareVerseBtn: $('shareVerseBtn'),
    iphoneWidgetPreview: $('iphoneWidgetPreview'),
    copyInstallerBtn: $('copyInstallerBtn'),
    shareAppBtn: $('shareAppBtn'),
    downloadScriptBtn: $('downloadScriptBtn'),
    copyIframeBtn: $('copyIframeBtn'),
    exportStatus: $('exportStatus'),
    searchInput: $('searchInput'),
    chapterSelect: $('chapterSelect'),
    libraryCount: $('libraryCount'),
    toggleFullRead: $('toggleFullRead'),
    jumpDirectMount: $('jumpDirectMount'),
    verseList: $('verseList'),
    savedList: $('savedList'),
    savedCount: $('savedCount'),
    shareModal: $('shareModal'),
    closeShareModal: $('closeShareModal'),
    cardThemeLight: $('cardThemeLight'),
    cardThemeDark: $('cardThemeDark'),
    cardRatioPortrait: $('cardRatioPortrait'),
    cardRatioSquare: $('cardRatioSquare'),
    shareCardCanvas: $('shareCardCanvas'),
    shareImageBtn: $('shareImageBtn'),
    downloadImageBtn: $('downloadImageBtn'),
    shareTextBtn: $('shareTextBtn'),
    copyVerseBtn: $('copyVerseBtn'),
    copyLinkBtn: $('copyLinkBtn'),
    shareStatus: $('shareStatus')
  };

  if (isWidgetMode) {
    document.body.classList.add('widget-mode');
  }

  function applyTheme() {
    if (state.theme === 'light' || state.theme === 'dark') {
      document.documentElement.setAttribute('data-theme', state.theme);
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }

  function verseId(v) {
    return `${v.chapter}.${v.verse}`;
  }

  function isFavorite(v) {
    return state.favorites.includes(verseId(v));
  }

  function getTranslit(v) {
    return state.translitMode === 'simple' ? v.simpleTransliteration : v.transliteration;
  }

  function getBaseShareUrl() {
    if (window.location.protocol.startsWith('http')) {
      return window.location.href.split('?')[0].split('#')[0];
    }
    return PUBLIC_APP_URL;
  }

  function getVerseShareUrl(v) {
    return `${getBaseShareUrl()}?verse=${v.chapter}.${v.verse}`;
  }

  function getVerseShareText(v) {
    const parts = [
      `Bhagavad Gītā ${v.chapter}.${v.verse} (${v.chapterName})`,
      '',
      v.sanskrit,
      '',
      getTranslit(v)
    ];
    if (state.showMeaning) parts.push('', `“${v.translation}”`);
    return parts.join('\n');
  }

  function formatNextTime(ms, cadence) {
    if (cadence === 'manual') return 'Bookmark';
    const step = CADENCE_MS[cadence] || 900000;
    const nextDate = new Date((Math.floor(ms / step) + 1) * step);
    const h = nextDate.getHours();
    const m = String(nextDate.getMinutes()).padStart(2, '0');
    const suffix = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    return `${h12}:${m} ${suffix}`;
  }

  function renderVerse() {
    const v = VERSES[state.activeIndex];
    const pct = Math.round(((state.activeIndex + 1) / VERSES.length) * 100);
    els.verseRef.textContent = `Chapter ${v.chapter} · Verse ${v.verse}`;
    els.verseTheme.textContent = v.chapterName;
    els.verseSanskrit.textContent = v.sanskrit;
    els.verseTranslit.textContent = getTranslit(v);
    els.verseMeaning.textContent = v.translation;
    els.verseMeaning.classList.toggle('hidden', !state.showMeaning);
    els.verseChapterInfo.textContent = `${v.chapterEnglish} · Reading progress ${pct}% (${state.activeIndex + 1} of ${VERSES.length})`;
    els.verseCounter.textContent = `${state.activeIndex + 1} / ${VERSES.length}`;

    els.browsingNotice.classList.toggle('hidden', !state.viewingSharedLink);

    els.modeIast.classList.toggle('active', state.translitMode === 'iast');
    els.modeSimple.classList.toggle('active', state.translitMode === 'simple');

    els.toggleMeaning.classList.toggle('active', state.showMeaning);
    els.toggleMeaning.setAttribute('aria-pressed', String(state.showMeaning));
    els.toggleMeaning.textContent = state.showMeaning ? 'Shown' : 'Hidden';

    const fav = isFavorite(v);
    els.favBtn.classList.toggle('active', fav);
    els.favBtn.setAttribute('aria-pressed', String(fav));
    els.favBtn.textContent = fav ? '♥ Saved' : '♡ Save';

    renderIphonePreview();
  }

  function renderIphonePreview() {
    if (!els.iphoneWidgetPreview) return;
    const v = VERSES[state.activeIndex];
    const tr = getTranslit(v);
    const sz = state.previewSize;
    const nextStr = formatNextTime(Date.now(), state.cadence);

    els.iphoneWidgetPreview.className = `ios-widget-frame size-${sz}`;

    if (sz === 'lock') {
      els.iphoneWidgetPreview.innerHTML = `
        <div style="font-size:10px;font-weight:700;letter-spacing:0.04em;opacity:0.8;">GĪTĀ ${v.chapter}.${v.verse} · ${state.activeIndex + 1}/700</div>
        <div style="font-family:var(--font-dev);font-size:10.5px;line-height:1.35;margin-top:3px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${v.sanskrit.replace(/\n/g, ' ')}</div>
        <div style="font-size:10px;line-height:1.3;margin-top:2px;font-style:italic;opacity:0.85;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;">${tr.replace(/\n/g, ' ')}</div>
      `;
      return;
    }

    const isSmall = sz === 'small';
    const isLarge = sz === 'large';
    const pillStyle = 'display:inline-flex;align-items:center;padding:3px 8px;border-radius:8px;background:var(--bg-subtle);border:1px solid var(--border);font-size:10px;font-weight:600;color:var(--ink-secondary);';
    const accentPill = 'display:inline-flex;align-items:center;padding:3px 9px;border-radius:8px;background:var(--accent-soft);border:1px solid var(--accent);font-size:10px;font-weight:700;color:var(--accent);';

    els.iphoneWidgetPreview.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:${isSmall ? 5 : 7}px;">
          <span style="font-size:${isSmall ? 10 : 11}px;font-weight:700;color:var(--accent);letter-spacing:0.04em;">GĪTĀ ${v.chapter}.${v.verse}${!isSmall ? ` · ${v.chapterName}` : ''}</span>
          <span style="font-size:${isSmall ? 9 : 10}px;color:var(--ink-muted);font-variant-numeric:tabular-nums;">${state.cadence === 'manual' ? 'Bookmark' : (isSmall ? `↻ ${nextStr}` : `Next ${nextStr}`)}</span>
        </div>
        <div style="font-family:var(--font-dev);font-size:${isSmall ? 11 : isLarge ? 15.5 : 12.5}px;line-height:1.48;white-space:pre-line;color:var(--ink);margin-bottom:${isSmall ? 4 : 6}px;">${v.sanskrit}</div>
        <div style="font-family:var(--font-serif);font-style:italic;font-size:${isSmall ? 11 : isLarge ? 15 : 12.5}px;line-height:1.36;white-space:pre-line;color:var(--ink-secondary);">${tr}</div>
        ${!isSmall && state.showMeaning ? `
          <div style="margin-top:${isLarge ? 10 : 6}px;padding-top:${isLarge ? 8 : 5}px;border-top:1px solid var(--border);font-size:${isLarge ? 12.5 : 10.5}px;line-height:1.42;color:${isLarge ? 'var(--ink)' : 'var(--ink-muted)'};">${v.translation}</div>
        ` : ''}
      </div>
      <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-top:${isLarge ? 12 : 8}px;">
        <div style="display:flex;gap:4px;">
          ${!isSmall ? `<span style="${pillStyle}">« Ch</span>` : ''}
          <span style="${accentPill}">‹</span>
        </div>
        <span style="${pillStyle}">${state.activeIndex + 1}/700${!isSmall ? ` · ${state.cadence === 'manual' ? 'Manual' : state.cadence}` : ''}</span>
        <div style="display:flex;gap:4px;">
          <span style="${accentPill}">›</span>
          ${!isSmall ? `<span style="${pillStyle}">Ch »</span>` : ''}
        </div>
      </div>
    `;
  }

  function updateClock() {
    const now = Date.now();
    const stepMs = CADENCE_MS[state.cadence];

    if (els.cadenceSelect && els.cadenceSelect.value !== state.cadence) {
      els.cadenceSelect.value = state.cadence;
    }

    if (!stepMs) {
      const pct = Math.round(((state.activeIndex + 1) / VERSES.length) * 100);
      els.countdownLabel.textContent = 'Bookmark · Manual';
      els.hourProgressFill.style.width = `${pct}%`;
      els.hourProgressBar.setAttribute('aria-valuenow', String(pct));
      return;
    }

    const bucket = getCadenceBucket(now, state.cadence);
    if (bucket !== state.currentBucket) {
      state.currentBucket = bucket;
      if (!state.viewingSharedLink) {
        const elapsed = Math.max(0, bucket - state.anchorBucket);
        state.activeIndex = mod(state.anchorIndex + elapsed, VERSES.length);
        renderVerse();
      }
    }

    const msLeft = stepMs - (now % stepMs);
    const pct = Math.round(((now % stepMs) / stepMs) * 100);
    els.countdownLabel.textContent = `Next in ${formatCountdown(msLeft)}`;
    els.hourProgressFill.style.width = `${pct}%`;
    els.hourProgressBar.setAttribute('aria-valuenow', String(pct));
  }

  function switchTab(target) {
    document.querySelectorAll('.tab-btn').forEach((b) => {
      const active = b.dataset.tab === target;
      b.classList.toggle('active', active);
      b.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.tab-panel').forEach((p) => {
      p.classList.toggle('active', p.id === `panel-${target}`);
    });
  }

  function populateChapterFilter() {
    if (!els.chapterSelect) return;
    Object.keys(CHAPTERS).forEach((ch) => {
      const info = CHAPTERS[ch];
      const opt = document.createElement('option');
      opt.value = String(ch);
      opt.textContent = `Ch ${ch} · ${info.name} (${info.count})`;
      els.chapterSelect.appendChild(opt);
    });
  }

  function renderLibrary() {
    if (!els.verseList) return;
    const rawQ = (els.searchInput.value || '').trim();
    const q = rawQ.toLowerCase();
    const ch = els.chapterSelect.value;

    // Smart direct jump card if input matches "2.47", "350", or "ch 12"
    els.jumpDirectMount.innerHTML = '';
    const directIdx = parseVerseQuery(rawQ);
    if (directIdx >= 0) {
      const dv = VERSES[directIdx];
      const jumpBtn = document.createElement('button');
      jumpBtn.type = 'button';
      jumpBtn.className = 'jump-direct-card';
      jumpBtn.innerHTML = `
        <div class="verse-item-head">
          <span>Jump directly to Gītā ${dv.chapter}.${dv.verse} · ${dv.chapterName}</span>
          <span>#${directIdx + 1}/700 →</span>
        </div>
        <div class="verse-item-translit">${getTranslit(dv).split('\n')[0]}</div>
      `;
      jumpBtn.addEventListener('click', () => {
        persistBookmark(directIdx);
        renderVerse();
        updateClock();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      els.jumpDirectMount.appendChild(jumpBtn);
    }

    const filtered = VERSES.map((v, idx) => ({ v, idx })).filter(({ v }) => {
      if (ch !== 'all' && String(v.chapter) !== ch) return false;
      if (!q) return true;
      return (
        `${v.chapter}.${v.verse}`.includes(q) ||
        v.chapterName.toLowerCase().includes(q) ||
        v.transliteration.toLowerCase().includes(q) ||
        v.simpleTransliteration.toLowerCase().includes(q) ||
        v.translation.toLowerCase().includes(q)
      );
    });

    if (els.libraryCount) {
      els.libraryCount.textContent = filtered.length === VERSES.length
        ? 'All 700 verses'
        : `${filtered.length} matching verse${filtered.length === 1 ? '' : 's'}`;
    }

    if (els.toggleFullRead) {
      els.toggleFullRead.textContent = state.fullReadMode
        ? 'Switch to compact list'
        : 'Switch to full-verse scroll view';
    }

    if (!filtered.length) {
      els.verseList.innerHTML = '<p class="empty-state">No verses match. Try a verse like 2.47, 350, or a word like peace.</p>';
      return;
    }

    const limit = state.showAllMatches ? filtered.length : (state.fullReadMode ? 45 : 60);
    const visible = filtered.slice(0, limit);

    els.verseList.innerHTML = '';
    const frag = document.createDocumentFragment();
    visible.forEach(({ v, idx }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'verse-item' + (idx === state.activeIndex ? ' is-active' : '');
      if (state.fullReadMode) {
        btn.innerHTML = `
          <div class="verse-item-head">
            <span>Gītā ${v.chapter}.${v.verse} · ${v.chapterName}</span>
            <span>${idx === state.activeIndex ? 'Current' : `#${idx + 1}`}</span>
          </div>
          <div class="verse-item-sa" lang="sa">${v.sanskrit}</div>
          <div class="verse-item-translit">${getTranslit(v)}</div>
          ${state.showMeaning ? `<div class="verse-item-en">${v.translation}</div>` : ''}
        `;
      } else {
        btn.innerHTML = `
          <div class="verse-item-head">
            <span>Gītā ${v.chapter}.${v.verse} · ${v.chapterName}</span>
            <span>${idx === state.activeIndex ? 'Current' : `#${idx + 1}`}</span>
          </div>
          <div class="verse-item-translit">${getTranslit(v).split('\n')[0]}</div>
        `;
      }
      btn.addEventListener('click', () => {
        persistBookmark(idx);
        renderVerse();
        updateClock();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      frag.appendChild(btn);
    });

    if (filtered.length > limit) {
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'secondary-btn';
      moreBtn.style.width = '100%';
      moreBtn.textContent = `Show all ${filtered.length} verses`;
      moreBtn.addEventListener('click', () => {
        state.showAllMatches = true;
        renderLibrary();
      });
      frag.appendChild(moreBtn);
    }
    els.verseList.appendChild(frag);
  }

  function renderSaved() {
    if (!els.savedList) return;
    els.savedCount.textContent = String(state.favorites.length);
    const items = VERSES.map((v, idx) => ({ v, idx })).filter(({ v }) => isFavorite(v));

    if (!items.length) {
      els.savedList.innerHTML = '<p class="empty-state">Tap “♡ Save” on any verse to keep your favorites here.</p>';
      return;
    }

    els.savedList.innerHTML = '';
    items.forEach(({ v, idx }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'verse-item';
      btn.innerHTML = `
        <div class="verse-item-head">
          <span>Gītā ${v.chapter}.${v.verse} · ${v.chapterName}</span>
          <span>♥</span>
        </div>
        <div class="verse-item-translit">${getTranslit(v).split('\n')[0]}</div>
      `;
      btn.addEventListener('click', () => {
        persistBookmark(idx);
        renderVerse();
        updateClock();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      els.savedList.appendChild(btn);
    });
  }

  // === HIGH-RES CANVAS QUOTE CARD RENDERER ===
  function wrapLines(ctx, text, maxWidth) {
    const out = [];
    String(text || '').split('\n').forEach((para) => {
      const words = para.trim().split(/\s+/).filter(Boolean);
      if (!words.length) return;
      let line = words[0];
      for (let i = 1; i < words.length; i++) {
        const test = line + ' ' + words[i];
        if (ctx.measureText(test).width <= maxWidth) {
          line = test;
        } else {
          out.push(line);
          line = words[i];
        }
      }
      out.push(line);
    });
    return out;
  }

  function drawShareCard() {
    const canvas = els.shareCardCanvas;
    if (!canvas) return;
    const v = VERSES[state.activeIndex];
    const isDark = state.shareCardTheme === 'dark';
    const isSquare = state.shareCardRatio === 'square';
    const W = 1080;
    const H = isSquare ? 1080 : 1350;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, W, H);
    if (isDark) {
      grad.addColorStop(0, '#1D1815');
      grad.addColorStop(1, '#100D0B');
    } else {
      grad.addColorStop(0, '#FDF8EF');
      grad.addColorStop(1, '#F2E3CA');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);

    const accent = isDark ? '#E59348' : '#B85814';
    const ink = isDark ? '#F5ECE1' : '#231A13';
    const ink2 = isDark ? '#CBBBA8' : '#574638';
    const muted = isDark ? '#8E7E6E' : '#8A7562';
    const borderCol = isDark ? 'rgba(229,147,72,0.28)' : 'rgba(184,88,20,0.24)';

    const pad = 56;
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

    ctx.textAlign = 'center';
    ctx.fillStyle = accent;
    ctx.font = '500 54px "Noto Serif Devanagari", Georgia, serif';
    ctx.fillText('ॐ', W / 2, pad + 92);

    ctx.font = '600 26px Inter, -apple-system, sans-serif';
    ctx.fillText(`BHAGAVAD GĪTĀ  ·  CHAPTER ${v.chapter}, VERSE ${v.verse}`, W / 2, pad + 148);

    ctx.fillStyle = muted;
    ctx.font = '500 22px Inter, -apple-system, sans-serif';
    ctx.fillText(v.chapterName.toUpperCase(), W / 2, pad + 184);

    const maxW = W - 210;
    const saLen = v.sanskrit.length;
    const saSize = isSquare ? (saLen > 120 ? 34 : 40) : (saLen > 120 ? 38 : 46);
    const trSize = isSquare ? (saLen > 120 ? 30 : 34) : (saLen > 120 ? 34 : 40);
    const enText = v.translation;
    const enSize = isSquare ? (enText.length > 180 ? 25 : 29) : (enText.length > 200 ? 28 : 33);

    ctx.font = `500 ${saSize}px "Noto Serif Devanagari", Georgia, serif`;
    const saLines = wrapLines(ctx, v.sanskrit, maxW);

    ctx.font = `italic 500 ${trSize}px "Cormorant Garamond", Georgia, serif`;
    const trLines = wrapLines(ctx, getTranslit(v), maxW);

    ctx.font = `400 ${enSize}px Inter, -apple-system, sans-serif`;
    const enLines = state.showMeaning ? wrapLines(ctx, `“${enText}”`, maxW) : [];

    const saLH = Math.round(saSize * 1.55);
    const trLH = Math.round(trSize * 1.42);
    const enLH = Math.round(enSize * 1.48);

    const totalH =
      saLines.length * saLH + 36 + trLines.length * trLH +
      (enLines.length ? 54 + enLines.length * enLH : 0);

    const topArea = pad + 215;
    const bottomArea = H - pad - 110;
    let y = Math.max(topArea + 28, topArea + ((bottomArea - topArea - totalH) / 2) + saSize * 0.7);

    ctx.fillStyle = ink;
    ctx.font = `500 ${saSize}px "Noto Serif Devanagari", Georgia, serif`;
    saLines.forEach((line) => { ctx.fillText(line, W / 2, y); y += saLH; });

    y += 24;

    ctx.fillStyle = ink2;
    ctx.font = `italic 500 ${trSize}px "Cormorant Garamond", Georgia, serif`;
    trLines.forEach((line) => { ctx.fillText(line, W / 2, y); y += trLH; });

    if (enLines.length) {
      y += 14;
      ctx.fillStyle = accent;
      ctx.fillRect(W / 2 - 48, y, 96, 3);
      y += 44;

      ctx.fillStyle = ink;
      ctx.font = `400 ${enSize}px Inter, -apple-system, sans-serif`;
      enLines.forEach((line) => { ctx.fillText(line, W / 2, y); y += enLH; });
    }

    ctx.fillStyle = muted;
    ctx.font = '500 22px Inter, -apple-system, sans-serif';
    ctx.fillText(`Verse ${state.activeIndex + 1} of 700  ·  jaydeepradejd.github.io/gita-hourly-widget`, W / 2, H - pad - 44);
  }

  function updateShareCardButtons() {
    els.cardThemeLight.classList.toggle('active', state.shareCardTheme === 'light');
    els.cardThemeDark.classList.toggle('active', state.shareCardTheme === 'dark');
    els.cardRatioPortrait.classList.toggle('active', state.shareCardRatio === 'portrait');
    els.cardRatioSquare.classList.toggle('active', state.shareCardRatio === 'square');
  }

  function openShareModal() {
    if (!els.shareModal) return;
    els.shareStatus.textContent = '';
    const darkNow = state.theme === 'dark' || (state.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    state.shareCardTheme = darkNow ? 'dark' : 'light';
    updateShareCardButtons();
    els.shareModal.classList.remove('hidden');
    drawShareCard();
  }

  function closeShareModal() {
    if (els.shareModal) els.shareModal.classList.add('hidden');
  }

  function toggleSettingsDrawer(forceOpen) {
    if (!els.settingsDrawer || !els.settingsToggle) return;
    const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : els.settingsDrawer.classList.contains('hidden');
    els.settingsDrawer.classList.toggle('hidden', !shouldOpen);
    els.settingsToggle.classList.toggle('active', shouldOpen);
    els.settingsToggle.setAttribute('aria-expanded', String(shouldOpen));
    els.settingsToggle.textContent = shouldOpen ? 'Display ▴' : 'Display ▾';
  }

  function getCanvasBlob(canvas) {
    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 1.0));
  }

  // === EVENT WIRING ===
  if (els.settingsToggle) els.settingsToggle.addEventListener('click', () => toggleSettingsDrawer());
  if (els.timerPill) els.timerPill.addEventListener('click', () => toggleSettingsDrawer(true));

  if (els.themeToggle) {
    els.themeToggle.addEventListener('click', () => {
      const darkNow = state.theme === 'dark' || (state.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      state.theme = darkNow ? 'light' : 'dark';
      localStorage.setItem('gita_theme', state.theme);
      applyTheme();
    });
  }

  els.modeIast.addEventListener('click', () => {
    state.translitMode = 'iast';
    localStorage.setItem('gita_translit', 'iast');
    renderVerse();
    renderLibrary();
    renderSaved();
  });

  els.modeSimple.addEventListener('click', () => {
    state.translitMode = 'simple';
    localStorage.setItem('gita_translit', 'simple');
    renderVerse();
    renderLibrary();
    renderSaved();
  });

  els.cadenceSelect.value = state.cadence;
  els.cadenceSelect.addEventListener('change', () => {
    persistBookmark(state.activeIndex, els.cadenceSelect.value);
    updateClock();
    renderVerse();
  });

  els.toggleMeaning.addEventListener('click', () => {
    state.showMeaning = !state.showMeaning;
    localStorage.setItem('gita_meaning', String(state.showMeaning));
    renderVerse();
    renderLibrary();
  });

  els.prevBtn.addEventListener('click', () => {
    persistBookmark(state.activeIndex - 1);
    renderVerse();
    updateClock();
  });

  els.nextBtn.addEventListener('click', () => {
    persistBookmark(state.activeIndex + 1);
    renderVerse();
    updateClock();
  });

  els.verseCounter.addEventListener('click', () => {
    switchTab('library');
    if (els.searchInput) {
      els.searchInput.focus();
      els.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  els.returnHourlyBtn.addEventListener('click', () => {
    state.viewingSharedLink = false;
    const elapsed = state.cadence === 'manual' ? 0 : Math.max(0, getCadenceBucket(Date.now(), state.cadence) - state.anchorBucket);
    state.activeIndex = mod(state.anchorIndex + elapsed, VERSES.length);
    renderVerse();
    updateClock();
  });

  els.favBtn.addEventListener('click', () => {
    const id = verseId(VERSES[state.activeIndex]);
    if (state.favorites.includes(id)) {
      state.favorites = state.favorites.filter((x) => x !== id);
    } else {
      state.favorites.push(id);
    }
    localStorage.setItem('gita_favorites', JSON.stringify(state.favorites));
    renderVerse();
    renderSaved();
  });

  els.shareVerseBtn.addEventListener('click', openShareModal);
  els.closeShareModal.addEventListener('click', closeShareModal);
  els.shareModal.addEventListener('click', (e) => { if (e.target === els.shareModal) closeShareModal(); });

  els.cardThemeLight.addEventListener('click', () => { state.shareCardTheme = 'light'; updateShareCardButtons(); drawShareCard(); });
  els.cardThemeDark.addEventListener('click', () => { state.shareCardTheme = 'dark'; updateShareCardButtons(); drawShareCard(); });
  els.cardRatioPortrait.addEventListener('click', () => { state.shareCardRatio = 'portrait'; updateShareCardButtons(); drawShareCard(); });
  els.cardRatioSquare.addEventListener('click', () => { state.shareCardRatio = 'square'; updateShareCardButtons(); drawShareCard(); });

  els.shareImageBtn.addEventListener('click', async () => {
    const v = VERSES[state.activeIndex];
    const blob = await getCanvasBlob(els.shareCardCanvas);
    const fileName = `bhagavad-gita-${v.chapter}-${v.verse}.png`;
    const file = new File([blob], fileName, { type: 'image/png' });
    try {
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({ files: [file], title: `Bhagavad Gītā ${v.chapter}.${v.verse}`, text: getVerseShareUrl(v) });
        els.shareStatus.textContent = 'Shared quote card ✓';
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
    els.shareStatus.textContent = `Saved ${fileName} — share from Photos!`;
  });

  els.downloadImageBtn.addEventListener('click', async () => {
    const v = VERSES[state.activeIndex];
    const blob = await getCanvasBlob(els.shareCardCanvas);
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bhagavad-gita-${v.chapter}-${v.verse}.png`;
    a.click();
    URL.revokeObjectURL(url);
    els.shareStatus.textContent = `Saved bhagavad-gita-${v.chapter}-${v.verse}.png ✓`;
  });

  els.shareTextBtn.addEventListener('click', async () => {
    const v = VERSES[state.activeIndex];
    const shareUrl = getVerseShareUrl(v);
    const text = getVerseShareText(v);
    try {
      if (navigator.share) {
        await navigator.share({ title: `Bhagavad Gītā ${v.chapter}.${v.verse}`, text, url: shareUrl });
        els.shareStatus.textContent = 'Shared ✓';
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(`${text}\n\n${shareUrl}`);
      els.shareStatus.textContent = 'Copied verse & link to clipboard ✓';
    } catch (_) {}
  });

  els.copyVerseBtn.addEventListener('click', async () => {
    const v = VERSES[state.activeIndex];
    try {
      await navigator.clipboard.writeText(getVerseShareText(v));
      els.shareStatus.textContent = 'Copied verse text ✓';
    } catch (_) {}
  });

  els.copyLinkBtn.addEventListener('click', async () => {
    const url = getVerseShareUrl(VERSES[state.activeIndex]);
    try {
      await navigator.clipboard.writeText(url);
      els.shareStatus.textContent = `Copied ${url}`;
    } catch (_) {
      els.shareStatus.textContent = url;
    }
  });

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll('.size-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.previewSize = chip.dataset.wsize;
      document.querySelectorAll('.size-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderIphonePreview();
    });
  });

  els.copyInstallerBtn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(TINY_INSTALLER_SCRIPT);
      els.exportStatus.textContent = 'Copied 1-tap installer! Open Scriptable → + → Paste → tap ▶ Run.';
    } catch (_) {
      els.exportStatus.textContent = 'Clipboard unavailable — open More options → Download Full .js.';
    }
  });

  els.shareAppBtn.addEventListener('click', async () => {
    const appUrl = getBaseShareUrl();
    const invite = 'Read all 700 Bhagavad Gītā verses with Sanskrit & English transliteration—includes a 1-tap iPhone Home Screen widget!';
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Bhagavad Gītā · 700-Verse iPhone Widget & App', text: invite, url: appUrl });
        els.exportStatus.textContent = 'Shared app invite ✓';
        return;
      }
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
    try {
      await navigator.clipboard.writeText(`${invite}\n${appUrl}`);
      els.exportStatus.textContent = 'Copied invite message & link to clipboard ✓';
    } catch (_) {
      els.exportStatus.textContent = appUrl;
    }
  });

  els.downloadScriptBtn.addEventListener('click', async () => {
    try {
      const res = await fetch('./ios/GitaHourlyWidget.scriptable.js?v=705');
      if (!res.ok) throw new Error('offline');
      const source = await res.text();
      const blob = new Blob([source], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'GitaHourlyWidget.js';
      a.click();
      URL.revokeObjectURL(url);
      els.exportStatus.textContent = 'Downloaded GitaHourlyWidget.js — open in Scriptable or AirDrop to a friend!';
    } catch (_) {
      els.exportStatus.textContent = 'Connect online once to download the full 700-verse .js file.';
    }
  });

  els.copyIframeBtn.addEventListener('click', async () => {
    const base = getBaseShareUrl();
    const snippet = `<iframe src="${base}?mode=widget&translit=${state.translitMode}&meaning=${state.showMeaning}" width="360" height="250" style="border:0;border-radius:20px;overflow:hidden;" loading="lazy" title="Bhagavad Gita Widget"></iframe>`;
    try {
      await navigator.clipboard.writeText(snippet);
      els.exportStatus.textContent = 'Copied <iframe> embed snippet ✓';
    } catch (_) {
      els.exportStatus.textContent = snippet;
    }
  });

  els.searchInput.addEventListener('input', () => {
    state.showAllMatches = false;
    renderLibrary();
  });
  els.searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const directIdx = parseVerseQuery(els.searchInput.value);
      if (directIdx >= 0) {
        e.preventDefault();
        persistBookmark(directIdx);
        renderVerse();
        updateClock();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }
  });

  els.chapterSelect.addEventListener('change', () => {
    state.showAllMatches = false;
    renderLibrary();
  });

  els.toggleFullRead.addEventListener('click', () => {
    state.fullReadMode = !state.fullReadMode;
    state.showAllMatches = false;
    renderLibrary();
  });

  // Touch swipe on verse card
  let touchStartX = null;
  els.verseCard.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });
  els.verseCard.addEventListener('touchend', (e) => {
    if (touchStartX === null) return;
    const dx = e.changedTouches[0].screenX - touchStartX;
    if (Math.abs(dx) > 55) {
      if (dx < 0) els.nextBtn.click();
      else els.prevBtn.click();
    }
    touchStartX = null;
  }, { passive: true });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateClock();
  });

  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      reg.update().catch(() => {});
    }).catch(() => {});

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!sessionStorage.getItem('gita_sw_reloaded')) {
        sessionStorage.setItem('gita_sw_reloaded', '1');
        window.location.reload();
      }
    });
  }

  applyTheme();
  populateChapterFilter();
  renderVerse();
  renderLibrary();
  renderSaved();
  updateClock();
  setInterval(updateClock, 1000);

  if (params.get('share') === '1') {
    setTimeout(openShareModal, 120);
  }
})();
