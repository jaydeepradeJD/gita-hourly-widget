(function () {
  const {
    VERSES,
    getHourBucket,
    getHourlyIndex,
    getMsUntilNextHour,
    getHourProgress,
    formatCountdown,
    formatHourLabel
  } = window.GitaData;

  const params = new URLSearchParams(window.location.search);
  const isWidgetMode = params.get('mode') === 'widget';

  const state = {
    currentHourBucket: getHourBucket(),
    activeIndex: getHourlyIndex(),
    isPinnedToHour: true,
    translitMode: params.get('translit') === 'simple'
      ? 'simple'
      : (localStorage.getItem('gita_translit') || 'iast'),
    showMeaning: params.get('meaning') === 'false'
      ? false
      : (localStorage.getItem('gita_meaning') !== 'false'),
    theme: params.get('theme') || localStorage.getItem('gita_theme') || 'auto',
    favorites: JSON.parse(localStorage.getItem('gita_favorites') || '[]'),
    previewSize: 'small'
  };

  const els = {
    verseRef: document.getElementById('verseRef'),
    verseTheme: document.getElementById('verseTheme'),
    countdownLabel: document.getElementById('countdownLabel'),
    hourProgressBar: document.getElementById('hourProgressBar'),
    hourProgressFill: document.getElementById('hourProgressFill'),
    browsingNotice: document.getElementById('browsingNotice'),
    returnHourlyBtn: document.getElementById('returnHourlyBtn'),
    verseCard: document.getElementById('verseCard'),
    verseSanskrit: document.getElementById('verseSanskrit'),
    verseTranslit: document.getElementById('verseTranslit'),
    verseMeaning: document.getElementById('verseMeaning'),
    verseChapterInfo: document.getElementById('verseChapterInfo'),
    modeIast: document.getElementById('modeIast'),
    modeSimple: document.getElementById('modeSimple'),
    toggleMeaning: document.getElementById('toggleMeaning'),
    favBtn: document.getElementById('favBtn'),
    copyVerseBtn: document.getElementById('copyVerseBtn'),
    prevBtn: document.getElementById('prevBtn'),
    nextBtn: document.getElementById('nextBtn'),
    verseCounter: document.getElementById('verseCounter'),
    themeToggle: document.getElementById('themeToggle'),
    iphoneWidgetPreview: document.getElementById('iphoneWidgetPreview'),
    downloadScriptBtn: document.getElementById('downloadScriptBtn'),
    copyIframeBtn: document.getElementById('copyIframeBtn'),
    exportStatus: document.getElementById('exportStatus'),
    searchInput: document.getElementById('searchInput'),
    chapterSelect: document.getElementById('chapterSelect'),
    verseList: document.getElementById('verseList'),
    savedList: document.getElementById('savedList'),
    savedCount: document.getElementById('savedCount')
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

  function renderVerse() {
    const v = VERSES[state.activeIndex];
    els.verseRef.textContent = `Chapter ${v.chapter} · Verse ${v.verse}`;
    els.verseTheme.textContent = v.theme;
    els.verseSanskrit.textContent = v.sanskrit;
    els.verseTranslit.textContent = getTranslit(v);
    els.verseMeaning.textContent = v.translation;
    els.verseMeaning.classList.toggle('hidden', !state.showMeaning);
    els.verseChapterInfo.textContent = `${v.chapterName} (${v.chapterEnglish}) · Spoken by ${v.speaker}`;
    els.verseCounter.textContent = `${state.activeIndex + 1} / ${VERSES.length}`;

    els.browsingNotice.classList.toggle('hidden', state.isPinnedToHour);

    els.modeIast.classList.toggle('active', state.translitMode === 'iast');
    els.modeSimple.classList.toggle('active', state.translitMode === 'simple');

    els.toggleMeaning.classList.toggle('active', state.showMeaning);
    els.toggleMeaning.setAttribute('aria-pressed', String(state.showMeaning));

    const fav = isFavorite(v);
    els.favBtn.classList.toggle('active', fav);
    els.favBtn.setAttribute('aria-pressed', String(fav));
    els.favBtn.textContent = fav ? '♥ Saved' : '♡ Save';

    renderIphonePreview();
  }

  function renderIphonePreview() {
    if (!els.iphoneWidgetPreview) return;
    const v = VERSES[state.activeIndex];
    const nextDate = new Date((getHourBucket() + 1) * 3600000);
    const nextStr = formatHourLabel(nextDate);
    const tr = getTranslit(v);
    const sz = state.previewSize;

    els.iphoneWidgetPreview.className = `ios-widget-frame size-${sz}`;

    if (sz === 'lock') {
      els.iphoneWidgetPreview.innerHTML = `
        <div style="font-size:10px;font-weight:600;letter-spacing:0.05em;opacity:0.75;">GĪTĀ ${v.chapter}.${v.verse} · ${v.theme.toUpperCase()}</div>
        <div style="font-size:11px;line-height:1.35;margin-top:3px;font-style:italic;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${tr.replace(/\n/g, ' ')}</div>
      `;
      return;
    }

    const isSmall = sz === 'small';
    const isLarge = sz === 'large';

    els.iphoneWidgetPreview.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:${isSmall ? 6 : 8}px;">
          <span style="font-size:${isSmall ? 10 : 11}px;font-weight:700;color:var(--accent);letter-spacing:0.04em;">GĪTĀ ${v.chapter}.${v.verse}${!isSmall ? ` · ${v.theme}` : ''}</span>
          <span style="font-size:${isSmall ? 9 : 10}px;color:var(--ink-muted);font-variant-numeric:tabular-nums;">${isSmall ? `↻ ${nextStr}` : `Next ${nextStr}`}</span>
        </div>
        <div style="font-family:var(--font-dev);font-size:${isSmall ? 11.5 : isLarge ? 16 : 13}px;line-height:1.5;white-space:pre-line;color:var(--ink);margin-bottom:${isSmall ? 5 : 7}px;">${v.sanskrit}</div>
        <div style="font-family:var(--font-serif);font-style:italic;font-size:${isSmall ? 11.5 : isLarge ? 15.5 : 13.5}px;line-height:1.38;white-space:pre-line;color:var(--ink-secondary);">${tr}</div>
        ${!isSmall && state.showMeaning ? `
          <div style="margin-top:${isLarge ? 12 : 7}px;padding-top:${isLarge ? 10 : 6}px;border-top:1px solid var(--border);font-size:${isLarge ? 12.5 : 11}px;line-height:1.45;color:${isLarge ? 'var(--ink)' : 'var(--ink-muted)'};">${v.translation}</div>
        ` : ''}
      </div>
      ${isLarge ? `
        <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--ink-muted);margin-top:10px;">
          <span>Chapter ${v.chapter}, Verse ${v.verse} · Updates hourly</span>
          <span style="color:var(--accent);font-weight:600;">${state.translitMode.toUpperCase()}</span>
        </div>
      ` : ''}
    `;
  }

  function updateClock() {
    const now = Date.now();
    const bucket = getHourBucket(now);

    if (bucket !== state.currentHourBucket) {
      state.currentHourBucket = bucket;
      if (state.isPinnedToHour) {
        state.activeIndex = getHourlyIndex(now);
        renderVerse();
      }
    }

    const msLeft = getMsUntilNextHour(now);
    const pct = Math.round(getHourProgress(now) * 100);
    els.countdownLabel.textContent = `Next in ${formatCountdown(msLeft)}`;
    els.hourProgressFill.style.width = `${pct}%`;
    els.hourProgressBar.setAttribute('aria-valuenow', String(pct));
  }

  function populateChapterFilter() {
    if (!els.chapterSelect) return;
    const chapters = [...new Set(VERSES.map((v) => v.chapter))];
    chapters.forEach((ch) => {
      const sample = VERSES.find((v) => v.chapter === ch);
      const opt = document.createElement('option');
      opt.value = String(ch);
      opt.textContent = `Chapter ${ch} · ${sample.chapterEnglish}`;
      els.chapterSelect.appendChild(opt);
    });
  }

  function renderLibrary() {
    if (!els.verseList) return;
    const q = (els.searchInput.value || '').trim().toLowerCase();
    const ch = els.chapterSelect.value;

    const filtered = VERSES.map((v, idx) => ({ v, idx })).filter(({ v }) => {
      if (ch !== 'all' && String(v.chapter) !== ch) return false;
      if (!q) return true;
      return (
        `${v.chapter}.${v.verse}`.includes(q) ||
        v.theme.toLowerCase().includes(q) ||
        v.transliteration.toLowerCase().includes(q) ||
        v.simpleTransliteration.toLowerCase().includes(q) ||
        v.translation.toLowerCase().includes(q)
      );
    });

    if (!filtered.length) {
      els.verseList.innerHTML = '<p class="empty-state">No verses match your search.</p>';
      return;
    }

    els.verseList.innerHTML = '';
    filtered.forEach(({ v, idx }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'verse-item';
      btn.innerHTML = `
        <div class="verse-item-head">
          <span>Gītā ${v.chapter}.${v.verse} · ${v.theme}</span>
          <span>${idx === getHourlyIndex() ? 'This hour' : ''}</span>
        </div>
        <div class="verse-item-translit">${getTranslit(v).split('\n')[0]}</div>
      `;
      btn.addEventListener('click', () => {
        state.activeIndex = idx;
        state.isPinnedToHour = idx === getHourlyIndex();
        renderVerse();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      els.verseList.appendChild(btn);
    });
  }

  function renderSaved() {
    if (!els.savedList) return;
    els.savedCount.textContent = String(state.favorites.length);
    const items = VERSES.map((v, idx) => ({ v, idx })).filter(({ v }) => isFavorite(v));

    if (!items.length) {
      els.savedList.innerHTML = '<p class="empty-state">Tap “♡ Save” on any verse to bookmark it here.</p>';
      return;
    }

    els.savedList.innerHTML = '';
    items.forEach(({ v, idx }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'verse-item';
      btn.innerHTML = `
        <div class="verse-item-head">
          <span>Gītā ${v.chapter}.${v.verse} · ${v.theme}</span>
          <span>♥</span>
        </div>
        <div class="verse-item-translit">${getTranslit(v).split('\n')[0]}</div>
      `;
      btn.addEventListener('click', () => {
        state.activeIndex = idx;
        state.isPinnedToHour = idx === getHourlyIndex();
        renderVerse();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
      els.savedList.appendChild(btn);
    });
  }

  function buildScriptableSource() {
    const compactVerses = VERSES.map((v) => ({
      c: v.chapter,
      v: v.verse,
      t: v.theme,
      sa: v.sanskrit,
      iast: v.transliteration,
      simple: v.simpleTransliteration,
      en: v.translation
    }));

    return `// Variables used by Scriptable.
// icon-color: deep-orange; icon-glyph: book-open;
const DEFAULT_TRANSLITERATION = "${state.translitMode}";
const SHOW_MEANING_DEFAULT = ${state.showMeaning};
const VERSES = ${JSON.stringify(compactVerses)};

const rawParam = (args.widgetParameter || "").toLowerCase().trim();
const parts = rawParam ? rawParam.split(",").map(s => s.trim()) : [];
const useSimple = parts.includes("simple") ? true : parts.includes("iast") ? false : DEFAULT_TRANSLITERATION === "simple";
const showMeaning = parts.includes("nomeaning") ? false : parts.includes("meaning") ? true : SHOW_MEANING_DEFAULT;

const HOUR_MS = 3600000;
const hourBucket = Math.floor(Date.now() / HOUR_MS);
const verse = VERSES[((hourBucket % VERSES.length) + VERSES.length) % VERSES.length];
const nextHour = new Date((hourBucket + 1) * HOUR_MS);
const translit = useSimple ? verse.simple : verse.iast;

function fmtHour(d) {
  const h = d.getHours();
  return ((h % 12) || 12) + ":00 " + (h >= 12 ? "PM" : "AM");
}

const bgTop = Color.dynamic(new Color("#FCF7EE"), new Color("#1A1613"));
const bgBot = Color.dynamic(new Color("#F4E8D4"), new Color("#120F0D"));
const accent = Color.dynamic(new Color("#B85814"), new Color("#E59348"));
const primary = Color.dynamic(new Color("#241B14"), new Color("#F5ECE1"));
const secondary = Color.dynamic(new Color("#574638"), new Color("#CBBBA8"));
const muted = Color.dynamic(new Color("#8A7562"), new Color("#8E7E6E"));

const fam = config.widgetFamily || "medium";
const w = new ListWidget();
w.refreshAfterDate = nextHour;

if (fam === "accessoryRectangular") {
  w.setPadding(2, 2, 2, 2);
  const h = w.addText(\`GĪTĀ \${verse.c}.\${verse.v} · \${verse.t.toUpperCase()}\`);
  h.font = Font.semiboldSystemFont(10); h.textOpacity = 0.75; h.lineLimit = 1;
  w.addSpacer(2);
  const b = w.addText(translit.replace(/\\n/g, " "));
  b.font = Font.regularSystemFont(11); b.lineLimit = 3; b.minimumScaleFactor = 0.78;
} else {
  const g = new LinearGradient(); g.colors = [bgTop, bgBot]; g.locations = [0, 1];
  w.backgroundGradient = g;
  const sm = fam === "small", lg = fam === "large";
  w.setPadding(sm ? 12 : 16, sm ? 13 : 18, sm ? 12 : 15, sm ? 13 : 18);
  const row = w.addStack(); row.layoutHorizontally(); row.centerAlignContent();
  const r = row.addText(\`GĪTĀ \${verse.c}.\${verse.v}\`);
  r.font = Font.boldSystemFont(sm ? 10 : 11); r.textColor = accent;
  if (!sm) { const d = row.addText(\`  ·  \${verse.t}\`); d.font = Font.mediumSystemFont(11); d.textColor = muted; }
  row.addSpacer();
  const n = row.addText(sm ? \`↻ \${fmtHour(nextHour)}\` : \`Next · \${fmtHour(nextHour)}\`);
  n.font = Font.monospacedDigitSystemFont(sm ? 9 : 10); n.textColor = muted;
  w.addSpacer(sm ? 6 : lg ? 14 : 8);
  const sa = w.addText(verse.sa);
  sa.font = Font.mediumSystemFont(sm ? 11.5 : lg ? 16 : 13.5); sa.textColor = primary;
  sa.lineLimit = sm ? 3 : lg ? 4 : 2; sa.minimumScaleFactor = 0.72;
  w.addSpacer(sm ? 5 : lg ? 12 : 6);
  const tr = w.addText(translit);
  tr.font = Font.italicSystemFont(sm ? 10.5 : lg ? 14 : 12); tr.textColor = secondary;
  tr.lineLimit = sm ? 4 : lg ? 5 : 3; tr.minimumScaleFactor = 0.72;
  if (!sm && showMeaning) {
    w.addSpacer(lg ? 14 : 7);
    const en = w.addText(verse.en);
    en.font = Font.regularSystemFont(lg ? 13.5 : 11); en.textColor = lg ? primary : muted;
    en.lineLimit = lg ? 5 : 2; en.minimumScaleFactor = 0.8;
  }
  w.addSpacer();
}

if (config.runsInWidget) { Script.setWidget(w); } else { await w.presentMedium(); }
Script.complete();
`;
  }

  // Event wiring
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

  els.toggleMeaning.addEventListener('click', () => {
    state.showMeaning = !state.showMeaning;
    localStorage.setItem('gita_meaning', String(state.showMeaning));
    renderVerse();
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

  els.copyVerseBtn.addEventListener('click', async () => {
    const v = VERSES[state.activeIndex];
    const text = `Bhagavad Gītā ${v.chapter}.${v.verse}\n\n${v.sanskrit}\n\n${getTranslit(v)}\n\n“${v.translation}”`;
    try {
      await navigator.clipboard.writeText(text);
      els.copyVerseBtn.textContent = 'Copied ✓';
      setTimeout(() => { els.copyVerseBtn.textContent = 'Copy'; }, 1600);
    } catch (_) {
      els.copyVerseBtn.textContent = 'Copy failed';
    }
  });

  els.prevBtn.addEventListener('click', () => {
    state.activeIndex = (state.activeIndex - 1 + VERSES.length) % VERSES.length;
    state.isPinnedToHour = state.activeIndex === getHourlyIndex();
    renderVerse();
  });

  els.nextBtn.addEventListener('click', () => {
    state.activeIndex = (state.activeIndex + 1) % VERSES.length;
    state.isPinnedToHour = state.activeIndex === getHourlyIndex();
    renderVerse();
  });

  els.returnHourlyBtn.addEventListener('click', () => {
    state.isPinnedToHour = true;
    state.activeIndex = getHourlyIndex();
    renderVerse();
  });

  if (els.themeToggle) {
    els.themeToggle.addEventListener('click', () => {
      const darkNow = state.theme === 'dark' || (state.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      state.theme = darkNow ? 'light' : 'dark';
      localStorage.setItem('gita_theme', state.theme);
      applyTheme();
    });
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-selected', String(b === btn));
      });
      document.querySelectorAll('.tab-panel').forEach((p) => {
        p.classList.toggle('active', p.id === `panel-${target}`);
      });
    });
  });

  document.querySelectorAll('.size-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      state.previewSize = chip.dataset.wsize;
      document.querySelectorAll('.size-chip').forEach((c) => c.classList.toggle('active', c === chip));
      renderIphonePreview();
    });
  });

  if (els.downloadScriptBtn) {
    els.downloadScriptBtn.addEventListener('click', () => {
      const source = buildScriptableSource();
      const blob = new Blob([source], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'GitaHourlyWidget.js';
      a.click();
      URL.revokeObjectURL(url);
      els.exportStatus.textContent = 'Downloaded GitaHourlyWidget.js — open in iOS Scriptable!';
    });
  }

  if (els.copyIframeBtn) {
    els.copyIframeBtn.addEventListener('click', async () => {
      const base = window.location.href.split('?')[0];
      const snippet = `<iframe src="${base}?mode=widget&translit=${state.translitMode}&meaning=${state.showMeaning}" width="360" height="250" style="border:0;border-radius:20px;overflow:hidden;" loading="lazy" title="Bhagavad Gita Hourly Widget"></iframe>`;
      try {
        await navigator.clipboard.writeText(snippet);
        els.exportStatus.textContent = 'Copied <iframe> embed snippet to clipboard.';
      } catch (_) {
        els.exportStatus.textContent = snippet;
      }
    });
  }

  if (els.searchInput) els.searchInput.addEventListener('input', renderLibrary);
  if (els.chapterSelect) els.chapterSelect.addEventListener('change', renderLibrary);

  // Touch swipe on verse card for iPhone ergonomics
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

  // Resync immediately when returning to the app on iPhone
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) updateClock();
  });

  // Register offline service worker
  if ('serviceWorker' in navigator && window.location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  }

  applyTheme();
  populateChapterFilter();
  renderVerse();
  renderLibrary();
  renderSaved();
  updateClock();
  setInterval(updateClock, 1000);
})();
