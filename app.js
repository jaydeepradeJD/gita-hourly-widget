(function () {
  const {
    CHAPTERS,
    RAW_VERSES,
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

  const CADENCE_MS = {
    '15m': 15 * 60 * 1000,
    '30m': 30 * 60 * 1000,
    '1h': 60 * 60 * 1000,
    manual: 0
  };
  const mod = (n, m) => ((n % m) + m) % m;
  const getCadenceBucket = (ms, cad) => {
    const step = CADENCE_MS[cad];
    return step ? Math.floor(ms / step) : 0;
  };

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

  const deepLinkIdx = parseVerseQuery(params.get('verse'));
  const startActiveIdx = deepLinkIdx >= 0 ? deepLinkIdx : mod(initAnchorIdx + initElapsed, VERSES.length);

  const state = {
    cadence: initialCadence,
    anchorIndex: initAnchorIdx,
    anchorBucket: initAnchorBucket,
    currentBucket: initBucket,
    activeIndex: startActiveIdx,
    isPinnedToHour: deepLinkIdx < 0,
    translitMode: params.get('translit') === 'simple'
      ? 'simple'
      : (localStorage.getItem('gita_translit') || 'iast'),
    showMeaning: params.get('meaning') === 'false'
      ? false
      : (localStorage.getItem('gita_meaning') !== 'false'),
    theme: params.get('theme') || localStorage.getItem('gita_theme') || 'auto',
    favorites: JSON.parse(localStorage.getItem('gita_favorites') || '[]'),
    previewSize: 'small',
    showAllMatches: false,
    scrollMode: false,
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
    state.isPinnedToHour = true;
    localStorage.setItem('gita_bookmark_v1', JSON.stringify({
      anchorIndex: state.anchorIndex,
      anchorBucket: state.anchorBucket,
      cadence: state.cadence
    }));
  }

  const els = {
    verseRef: document.getElementById('verseRef'),
    verseTheme: document.getElementById('verseTheme'),
    countdownLabel: document.getElementById('countdownLabel'),
    hourProgressBar: document.getElementById('hourProgressBar'),
    hourProgressFill: document.getElementById('hourProgressFill'),
    browsingNotice: document.getElementById('browsingNotice'),
    returnHourlyBtn: document.getElementById('returnHourlyBtn'),
    verseCard: document.getElementById('verseCard'),
    scrollReader: document.getElementById('scrollReader'),
    verseSanskrit: document.getElementById('verseSanskrit'),
    verseTranslit: document.getElementById('verseTranslit'),
    verseMeaning: document.getElementById('verseMeaning'),
    verseChapterInfo: document.getElementById('verseChapterInfo'),
    modeIast: document.getElementById('modeIast'),
    modeSimple: document.getElementById('modeSimple'),
    cadenceSelect: document.getElementById('cadenceSelect'),
    toggleScroll: document.getElementById('toggleScroll'),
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
    els.verseTheme.textContent = v.chapterName;
    els.verseSanskrit.textContent = v.sanskrit;
    els.verseTranslit.textContent = getTranslit(v);
    els.verseMeaning.textContent = v.translation;
    els.verseMeaning.classList.toggle('hidden', !state.showMeaning);
    els.verseChapterInfo.textContent = `${v.chapterName} (${v.chapterEnglish}) · Verse ${state.activeIndex + 1} of ${VERSES.length}`;
    els.verseCounter.textContent = `${state.activeIndex + 1} / ${VERSES.length}`;

    els.browsingNotice.classList.toggle('hidden', state.isPinnedToHour);

    els.modeIast.classList.toggle('active', state.translitMode === 'iast');
    els.modeSimple.classList.toggle('active', state.translitMode === 'simple');

    els.toggleMeaning.classList.toggle('active', state.showMeaning);
    els.toggleMeaning.setAttribute('aria-pressed', String(state.showMeaning));

    if (els.toggleScroll) {
      els.toggleScroll.classList.toggle('active', state.scrollMode);
      els.toggleScroll.setAttribute('aria-pressed', String(state.scrollMode));
      els.verseCard.classList.toggle('hidden', state.scrollMode);
      els.scrollReader.classList.toggle('hidden', !state.scrollMode);
      if (state.scrollMode) renderScrollReader(true);
    }

    const fav = isFavorite(v);
    els.favBtn.classList.toggle('active', fav);
    els.favBtn.setAttribute('aria-pressed', String(fav));
    els.favBtn.textContent = fav ? '♥ Saved' : '♡ Save';

    renderIphonePreview();
  }

  function renderScrollReader(scrollToActive) {
    if (!els.scrollReader) return;
    const hourlyIdx = getHourlyIndex();
    const activeChapter = VERSES[state.activeIndex].chapter;
    els.scrollReader.innerHTML = '';
    const frag = document.createDocumentFragment();

    // Render all verses in current chapter for smooth scrolling, with quick links to prev/next chapter
    if (activeChapter > 1) {
      const prevChBtn = document.createElement('button');
      prevChBtn.type = 'button';
      prevChBtn.className = 'secondary-btn';
      prevChBtn.textContent = `↑ Previous: Chapter ${activeChapter - 1}`;
      prevChBtn.addEventListener('click', () => {
        const idx = VERSES.findIndex((x) => x.chapter === activeChapter - 1);
        if (idx >= 0) {
          state.activeIndex = idx;
          state.isPinnedToHour = idx === getHourlyIndex();
          renderVerse();
        }
      });
      frag.appendChild(prevChBtn);
    }

    VERSES.forEach((v, idx) => {
      if (v.chapter !== activeChapter) return;
      const card = document.createElement('div');
      card.className = 'scroll-card' + (idx === hourlyIdx ? ' is-hourly' : '');
      card.id = `scroll-v-${idx}`;
      card.innerHTML = `
        <div class="scroll-card-head">
          <span>Gītā ${v.chapter}.${v.verse} · ${v.chapterName}</span>
          <span>${idx === hourlyIdx ? 'This Hour' : `#${idx + 1}/700`}</span>
        </div>
        <p class="scroll-card-sa" lang="sa">${v.sanskrit}</p>
        <p class="scroll-card-tr">${getTranslit(v)}</p>
        ${state.showMeaning ? `<p class="scroll-card-en">${v.translation}</p>` : ''}
      `;
      card.addEventListener('click', () => {
        state.activeIndex = idx;
        state.isPinnedToHour = idx === getHourlyIndex();
        state.scrollMode = false;
        renderVerse();
      });
      frag.appendChild(card);
    });

    if (activeChapter < 18) {
      const nextChBtn = document.createElement('button');
      nextChBtn.type = 'button';
      nextChBtn.className = 'secondary-btn';
      nextChBtn.textContent = `↓ Next: Chapter ${activeChapter + 1}`;
      nextChBtn.addEventListener('click', () => {
        const idx = VERSES.findIndex((x) => x.chapter === activeChapter + 1);
        if (idx >= 0) {
          state.activeIndex = idx;
          state.isPinnedToHour = idx === getHourlyIndex();
          renderVerse();
        }
      });
      frag.appendChild(nextChBtn);
    }

    els.scrollReader.appendChild(frag);
    if (scrollToActive) {
      const target = document.getElementById(`scroll-v-${state.activeIndex}`);
      if (target) target.scrollIntoView({ behavior: 'auto', block: 'nearest' });
    }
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
        <div style="font-size:10px;font-weight:600;letter-spacing:0.05em;opacity:0.75;">GĪTĀ ${v.chapter}.${v.verse} · ${v.chapterName.toUpperCase()}</div>
        <div style="font-size:11px;line-height:1.35;margin-top:3px;font-style:italic;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;">${tr.replace(/\n/g, ' ')}</div>
      `;
      return;
    }

    const isSmall = sz === 'small';
    const isLarge = sz === 'large';

    els.iphoneWidgetPreview.innerHTML = `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:${isSmall ? 6 : 8}px;">
          <span style="font-size:${isSmall ? 10 : 11}px;font-weight:700;color:var(--accent);letter-spacing:0.04em;">GĪTĀ ${v.chapter}.${v.verse}${!isSmall ? ` · ${v.chapterName}` : ''}</span>
          <span style="font-size:${isSmall ? 9 : 10}px;color:var(--ink-muted);font-variant-numeric:tabular-nums;">${isSmall ? `↻ ${nextStr}` : `Next ${nextStr}`}</span>
        </div>
        <div style="font-family:var(--font-dev);font-size:${isSmall ? 11.5 : isLarge ? 15.5 : 13}px;line-height:1.5;white-space:pre-line;color:var(--ink);margin-bottom:${isSmall ? 5 : 7}px;">${v.sanskrit}</div>
        <div style="font-family:var(--font-serif);font-style:italic;font-size:${isSmall ? 11.5 : isLarge ? 15 : 13}px;line-height:1.38;white-space:pre-line;color:var(--ink-secondary);">${tr}</div>
        ${!isSmall && state.showMeaning ? `
          <div style="margin-top:${isLarge ? 12 : 7}px;padding-top:${isLarge ? 10 : 6}px;border-top:1px solid var(--border);font-size:${isLarge ? 12.5 : 11}px;line-height:1.45;color:${isLarge ? 'var(--ink)' : 'var(--ink-muted)'};">${v.translation}</div>
        ` : ''}
      </div>
      ${isLarge ? `
        <div style="display:flex;justify-content:space-between;font-size:10px;color:var(--ink-muted);margin-top:10px;">
          <span>Verse ${state.activeIndex + 1} of ${VERSES.length} · Updates hourly</span>
          <span style="color:var(--accent);font-weight:600;">${state.translitMode.toUpperCase()}</span>
        </div>
      ` : ''}
    `;
  }

  function updateClock() {
    const now = Date.now();
    const stepMs = CADENCE_MS[state.cadence];

    if (els.cadenceSelect && els.cadenceSelect.value !== state.cadence) {
      els.cadenceSelect.value = state.cadence;
    }

    if (!stepMs) {
      els.countdownLabel.textContent = 'Bookmark mode';
      els.hourProgressFill.style.width = `${Math.round(((state.activeIndex + 1) / VERSES.length) * 100)}%`;
      els.hourProgressBar.setAttribute('aria-valuenow', String(Math.round(((state.activeIndex + 1) / VERSES.length) * 100)));
      return;
    }

    const bucket = getCadenceBucket(now, state.cadence);
    if (bucket !== state.currentBucket) {
      state.currentBucket = bucket;
      const elapsed = Math.max(0, bucket - state.anchorBucket);
      state.activeIndex = mod(state.anchorIndex + elapsed, VERSES.length);
      renderVerse();
    }

    const msLeft = stepMs - (now % stepMs);
    const pct = Math.round(((now % stepMs) / stepMs) * 100);
    els.countdownLabel.textContent = `Next in ${formatCountdown(msLeft)}`;
    els.hourProgressFill.style.width = `${pct}%`;
    els.hourProgressBar.setAttribute('aria-valuenow', String(pct));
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
    const q = (els.searchInput.value || '').trim().toLowerCase();
    const ch = els.chapterSelect.value;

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

    if (!filtered.length) {
      els.verseList.innerHTML = '<p class="empty-state">No verses match your search.</p>';
      return;
    }

    const limit = state.showAllMatches ? filtered.length : 60;
    const visible = filtered.slice(0, limit);
    const hourlyIdx = getHourlyIndex();

    els.verseList.innerHTML = '';
    visible.forEach(({ v, idx }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'verse-item';
      btn.innerHTML = `
        <div class="verse-item-head">
          <span>Gītā ${v.chapter}.${v.verse} · ${v.chapterName}</span>
          <span>${idx === hourlyIdx ? 'This hour' : `#${idx + 1}`}</span>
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

    if (filtered.length > limit) {
      const moreBtn = document.createElement('button');
      moreBtn.type = 'button';
      moreBtn.className = 'secondary-btn';
      moreBtn.style.width = '100%';
      moreBtn.textContent = `Show all ${filtered.length} matching verses`;
      moreBtn.addEventListener('click', () => {
        state.showAllMatches = true;
        renderLibrary();
      });
      els.verseList.appendChild(moreBtn);
    }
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
          <span>Gītā ${v.chapter}.${v.verse} · ${v.chapterName}</span>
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
    const chNames = Object.fromEntries(Object.entries(CHAPTERS).map(([k, v]) => [k, v.name]));
    return `// Variables used by Scriptable.
// icon-color: deep-orange; icon-glyph: book-open;
const DEFAULT_TRANSLITERATION = "${state.translitMode}";
const SHOW_MEANING_DEFAULT = ${state.showMeaning};
const CHAPTER_NAMES = ${JSON.stringify(chNames)};
const VERSES = ${JSON.stringify(RAW_VERSES)};

function toSimple(tr) {
  return tr.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/[’‘]/g, "'");
}

const rawParam = (args.widgetParameter || "").toLowerCase().trim();
const parts = rawParam ? rawParam.split(",").map(s => s.trim()) : [];
const useSimple = parts.includes("simple") ? true : parts.includes("iast") ? false : DEFAULT_TRANSLITERATION === "simple";
const showMeaning = parts.includes("nomeaning") ? false : parts.includes("meaning") ? true : SHOW_MEANING_DEFAULT;

const HOUR_MS = 3600000;
const hourBucket = Math.floor(Date.now() / HOUR_MS);
const idx = ((hourBucket % VERSES.length) + VERSES.length) % VERSES.length;
const row = VERSES[idx];
const verse = { c: row[0], v: row[1], t: CHAPTER_NAMES[row[0]] || "", sa: row[2], tr: row[3], en: row[4] };
const nextHour = new Date((hourBucket + 1) * HOUR_MS);
const translit = useSimple ? toSimple(verse.tr) : verse.tr;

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
  w.setPadding(1, 2, 1, 2);
  const h = w.addText(\`GĪTĀ \${verse.c}.\${verse.v} · \${idx + 1}/700\`);
  h.font = Font.boldSystemFont(9.5); h.textOpacity = 0.8; h.lineLimit = 1;
  w.addSpacer(1.5);
  const sa = w.addText(verse.sa.replace(/\\n/g, " "));
  sa.font = Font.mediumSystemFont(10); sa.lineLimit = 2; sa.minimumScaleFactor = 0.72;
  w.addSpacer(1.5);
  const b = w.addText(translit.replace(/\\n/g, " "));
  b.font = Font.italicSystemFont(9.5); b.textOpacity = 0.9; b.lineLimit = 2; b.minimumScaleFactor = 0.72;
} else {
  const g = new LinearGradient(); g.colors = [bgTop, bgBot]; g.locations = [0, 1];
  w.backgroundGradient = g;
  const sm = fam === "small", lg = fam === "large";
  w.setPadding(sm ? 12 : 16, sm ? 13 : 18, sm ? 12 : 15, sm ? 13 : 18);
  const rRow = w.addStack(); rRow.layoutHorizontally(); rRow.centerAlignContent();
  const r = rRow.addText(\`GĪTĀ \${verse.c}.\${verse.v}\`);
  r.font = Font.boldSystemFont(sm ? 10 : 11); r.textColor = accent;
  if (!sm) { const d = rRow.addText(\`  ·  \${verse.t}\`); d.font = Font.mediumSystemFont(11); d.textColor = muted; }
  rRow.addSpacer();
  const n = rRow.addText(sm ? \`↻ \${fmtHour(nextHour)}\` : \`Next · \${fmtHour(nextHour)}\`);
  n.font = Font.regularSystemFont(sm ? 9 : 10); n.textColor = muted;
  w.addSpacer(sm ? 6 : lg ? 14 : 8);
  const sa = w.addText(verse.sa);
  sa.font = Font.mediumSystemFont(sm ? 11.5 : lg ? 15.5 : 13); sa.textColor = primary;
  sa.lineLimit = sm ? 3 : lg ? 4 : 2; sa.minimumScaleFactor = 0.7;
  w.addSpacer(sm ? 5 : lg ? 12 : 6);
  const tr = w.addText(translit);
  tr.font = Font.italicSystemFont(sm ? 10.5 : lg ? 13.5 : 11.5); tr.textColor = secondary;
  tr.lineLimit = sm ? 4 : lg ? 5 : 3; tr.minimumScaleFactor = 0.7;
  if (!sm && showMeaning) {
    w.addSpacer(lg ? 14 : 7);
    const en = w.addText(verse.en);
    en.font = Font.regularSystemFont(lg ? 13 : 11); en.textColor = lg ? primary : muted;
    en.lineLimit = lg ? 5 : 2; en.minimumScaleFactor = 0.78;
  }
  w.addSpacer();
  if (lg) {
    const f = w.addStack(); f.layoutHorizontally(); f.centerAlignContent();
    const l = f.addText(\`Verse \${idx + 1} of \${VERSES.length} · Updates hourly\`);
    l.font = Font.regularSystemFont(10); l.textColor = muted;
    f.addSpacer();
    const m = f.addText(useSimple ? "Simple" : "IAST");
    m.font = Font.semiboldSystemFont(10); m.textColor = accent;
  }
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

  if (els.toggleScroll) {
    els.toggleScroll.addEventListener('click', () => {
      state.scrollMode = !state.scrollMode;
      renderVerse();
    });
  }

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

  if (els.cadenceSelect) {
    els.cadenceSelect.value = state.cadence;
    els.cadenceSelect.addEventListener('change', () => {
      persistBookmark(state.activeIndex, els.cadenceSelect.value);
      updateClock();
      renderVerse();
    });
  }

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

  els.returnHourlyBtn.addEventListener('click', () => {
    persistBookmark(getHourlyIndex());
    renderVerse();
    updateClock();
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

  const jumpForm = document.getElementById('jumpForm');
  const jumpInput = document.getElementById('jumpInput');
  const jumpStatus = document.getElementById('jumpStatus');
  if (jumpForm && jumpInput) {
    jumpForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const s = String(jumpInput.value || '').trim().toLowerCase();
      let idx = -1;
      const cv = s.match(/^(?:ch(?:apter)?\s*)?(\d{1,2})\s*[.:\s,v]+\s*(\d{1,2})$/);
      if (cv) {
        const c = Number(cv[1]), v = Number(cv[2]);
        idx = VERSES.findIndex((x) => x.chapter === c && x.verse === v);
      } else if (/^ch(?:apter)?\s*(\d{1,2})$/.test(s)) {
        const c = Number(s.match(/(\d{1,2})/)[1]);
        idx = VERSES.findIndex((x) => x.chapter === c);
      } else if (/^#?(\d{1,3})$/.test(s)) {
        const n = Number(s.replace('#', ''));
        if (n >= 1 && n <= VERSES.length) idx = n - 1;
      }
      if (idx < 0) {
        if (jumpStatus) jumpStatus.textContent = 'Enter chapter.verse (e.g. 2.47) or verse # (1–700).';
        return;
      }
      persistBookmark(idx);
      renderVerse();
      updateClock();
      if (jumpStatus) {
        const v = VERSES[idx];
        jumpStatus.textContent = `Bookmarked Gītā ${v.chapter}.${v.verse} (#${idx + 1}/700)`;
      }
    });
  }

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

  // === HIGH-RES CANVAS QUOTE CARD RENDERER (1080x1350 or 1080x1080) ===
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
    const canvas = document.getElementById('shareCardCanvas');
    if (!canvas) return;
    const v = VERSES[state.activeIndex];
    const isDark = state.shareCardTheme === 'dark';
    const isSquare = state.shareCardRatio === 'square';
    const W = 1080;
    const H = isSquare ? 1080 : 1350;
    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');

    // Warm parchment or deep ink gradient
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

    // Subtle ornamental inner frame
    const pad = 56;
    ctx.strokeStyle = borderCol;
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, W - pad * 2, H - pad * 2);

    // Top emblem & reference
    ctx.textAlign = 'center';
    ctx.fillStyle = accent;
    ctx.font = '500 54px "Noto Serif Devanagari", Georgia, serif';
    ctx.fillText('ॐ', W / 2, pad + 92);

    ctx.font = '600 26px Inter, -apple-system, sans-serif';
    ctx.fillText(`BHAGAVAD GĪTĀ  ·  CHAPTER ${v.chapter}, VERSE ${v.verse}`, W / 2, pad + 148);

    ctx.fillStyle = muted;
    ctx.font = '500 22px Inter, -apple-system, sans-serif';
    ctx.fillText(v.chapterName.toUpperCase(), W / 2, pad + 184);

    // Measure & adapt typography cleanly so long verses never clip
    const maxW = W - 210;
    const saLen = v.sanskrit.length;
    const saSize = isSquare
      ? (saLen > 120 ? 34 : 40)
      : (saLen > 120 ? 38 : 46);
    const trSize = isSquare
      ? (saLen > 120 ? 30 : 34)
      : (saLen > 120 ? 34 : 40);
    const enText = v.translation;
    const enSize = isSquare
      ? (enText.length > 180 ? 25 : 29)
      : (enText.length > 200 ? 28 : 33);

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
      saLines.length * saLH +
      36 +
      trLines.length * trLH +
      (enLines.length ? 54 + enLines.length * enLH : 0);

    const topArea = pad + 215;
    const bottomArea = H - pad - 110;
    let y = Math.max(topArea + 28, topArea + ((bottomArea - topArea - totalH) / 2) + saSize * 0.7);

    // Sanskrit
    ctx.fillStyle = ink;
    ctx.font = `500 ${saSize}px "Noto Serif Devanagari", Georgia, serif`;
    saLines.forEach((line) => {
      ctx.fillText(line, W / 2, y);
      y += saLH;
    });

    y += 24;

    // Transliteration
    ctx.fillStyle = ink2;
    ctx.font = `italic 500 ${trSize}px "Cormorant Garamond", Georgia, serif`;
    trLines.forEach((line) => {
      ctx.fillText(line, W / 2, y);
      y += trLH;
    });

    // Meaning
    if (enLines.length) {
      y += 14;
      ctx.fillStyle = accent;
      ctx.fillRect(W / 2 - 48, y, 96, 3);
      y += 44;

      ctx.fillStyle = ink;
      ctx.font = `400 ${enSize}px Inter, -apple-system, sans-serif`;
      enLines.forEach((line) => {
        ctx.fillText(line, W / 2, y);
        y += enLH;
      });
    }

    // Minimal footer
    ctx.fillStyle = muted;
    ctx.font = '500 22px Inter, -apple-system, sans-serif';
    ctx.fillText(`Verse ${state.activeIndex + 1} of 700  ·  jaydeepradejd.github.io/gita-hourly-widget`, W / 2, H - pad - 44);
  }

  function openShareModal() {
    const modal = document.getElementById('shareModal');
    const status = document.getElementById('shareStatus');
    if (!modal) return;
    if (status) status.textContent = '';
    const darkNow = state.theme === 'dark' || (state.theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    state.shareCardTheme = darkNow ? 'dark' : 'light';
    updateShareCardButtons();
    modal.classList.remove('hidden');
    drawShareCard();
  }

  function closeShareModal() {
    const modal = document.getElementById('shareModal');
    if (modal) modal.classList.add('hidden');
  }

  function updateShareCardButtons() {
    const lightBtn = document.getElementById('cardThemeLight');
    const darkBtn = document.getElementById('cardThemeDark');
    const portBtn = document.getElementById('cardRatioPortrait');
    const sqBtn = document.getElementById('cardRatioSquare');
    if (lightBtn) lightBtn.classList.toggle('active', state.shareCardTheme === 'light');
    if (darkBtn) darkBtn.classList.toggle('active', state.shareCardTheme === 'dark');
    if (portBtn) portBtn.classList.toggle('active', state.shareCardRatio === 'portrait');
    if (sqBtn) sqBtn.classList.toggle('active', state.shareCardRatio === 'square');
  }

  const shareVerseBtn = document.getElementById('shareVerseBtn');
  const shareModal = document.getElementById('shareModal');
  const closeShareBtn = document.getElementById('closeShareModal');
  const shareStatus = document.getElementById('shareStatus');

  if (shareVerseBtn) shareVerseBtn.addEventListener('click', openShareModal);
  if (closeShareBtn) closeShareBtn.addEventListener('click', closeShareModal);
  if (shareModal) {
    shareModal.addEventListener('click', (e) => {
      if (e.target === shareModal) closeShareModal();
    });
  }

  const cardThemeLight = document.getElementById('cardThemeLight');
  const cardThemeDark = document.getElementById('cardThemeDark');
  const cardRatioPortrait = document.getElementById('cardRatioPortrait');
  const cardRatioSquare = document.getElementById('cardRatioSquare');

  if (cardThemeLight) cardThemeLight.addEventListener('click', () => { state.shareCardTheme = 'light'; updateShareCardButtons(); drawShareCard(); });
  if (cardThemeDark) cardThemeDark.addEventListener('click', () => { state.shareCardTheme = 'dark'; updateShareCardButtons(); drawShareCard(); });
  if (cardRatioPortrait) cardRatioPortrait.addEventListener('click', () => { state.shareCardRatio = 'portrait'; updateShareCardButtons(); drawShareCard(); });
  if (cardRatioSquare) cardRatioSquare.addEventListener('click', () => { state.shareCardRatio = 'square'; updateShareCardButtons(); drawShareCard(); });

  function getCanvasBlob(canvas) {
    return new Promise((resolve) => canvas.toBlob(resolve, 'image/png', 1.0));
  }

  const shareImageBtn = document.getElementById('shareImageBtn');
  if (shareImageBtn) {
    shareImageBtn.addEventListener('click', async () => {
      const canvas = document.getElementById('shareCardCanvas');
      const v = VERSES[state.activeIndex];
      const blob = await getCanvasBlob(canvas);
      const fileName = `bhagavad-gita-${v.chapter}-${v.verse}.png`;
      const file = new File([blob], fileName, { type: 'image/png' });
      try {
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            title: `Bhagavad Gītā ${v.chapter}.${v.verse}`,
            text: `Bhagavad Gītā ${v.chapter}.${v.verse} · ${getVerseShareUrl(v)}`
          });
          if (shareStatus) shareStatus.textContent = 'Shared image card ✓';
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
      // Fallback: download PNG directly
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      a.click();
      URL.revokeObjectURL(url);
      if (shareStatus) shareStatus.textContent = `Saved ${fileName} — share from Photos!`;
    });
  }

  const downloadImageBtn = document.getElementById('downloadImageBtn');
  if (downloadImageBtn) {
    downloadImageBtn.addEventListener('click', async () => {
      const canvas = document.getElementById('shareCardCanvas');
      const v = VERSES[state.activeIndex];
      const blob = await getCanvasBlob(canvas);
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `bhagavad-gita-${v.chapter}-${v.verse}.png`;
      a.click();
      URL.revokeObjectURL(url);
      if (shareStatus) shareStatus.textContent = `Saved bhagavad-gita-${v.chapter}-${v.verse}.png ✓`;
    });
  }

  const shareTextBtn = document.getElementById('shareTextBtn');
  if (shareTextBtn) {
    shareTextBtn.addEventListener('click', async () => {
      const v = VERSES[state.activeIndex];
      const shareUrl = getVerseShareUrl(v);
      const text = getVerseShareText(v);
      try {
        if (navigator.share) {
          await navigator.share({ title: `Bhagavad Gītā ${v.chapter}.${v.verse}`, text, url: shareUrl });
          if (shareStatus) shareStatus.textContent = 'Shared ✓';
          return;
        }
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
      try {
        await navigator.clipboard.writeText(`${text}\n\n${shareUrl}`);
        if (shareStatus) shareStatus.textContent = 'Copied verse & link to clipboard ✓';
      } catch (_) {}
    });
  }

  const copyLinkBtn = document.getElementById('copyLinkBtn');
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener('click', async () => {
      const url = getVerseShareUrl(VERSES[state.activeIndex]);
      try {
        await navigator.clipboard.writeText(url);
        if (shareStatus) shareStatus.textContent = `Copied ${url}`;
      } catch (_) {
        if (shareStatus) shareStatus.textContent = url;
      }
    });
  }

  const copyInstallerBtn = document.getElementById('copyInstallerBtn');
  if (copyInstallerBtn) {
    copyInstallerBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(TINY_INSTALLER_SCRIPT);
        els.exportStatus.textContent = 'Copied tiny 1-tap installer! Open Scriptable → + → Paste → tap ▶ Run.';
      } catch (_) {
        els.exportStatus.textContent = 'Clipboard blocked — tap Download Full .js instead.';
      }
    });
  }

  const shareAppBtn = document.getElementById('shareAppBtn');
  if (shareAppBtn) {
    shareAppBtn.addEventListener('click', async () => {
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
  }

  if (els.downloadScriptBtn) {
    els.downloadScriptBtn.addEventListener('click', async () => {
      let source = null;
      try {
        const res = await fetch('./ios/GitaHourlyWidget.scriptable.js?v=704');
        if (res.ok) source = await res.text();
      } catch (_) {}
      if (!source) source = buildScriptableSource();
      const blob = new Blob([source], { type: 'application/javascript' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'GitaHourlyWidget.js';
      a.click();
      URL.revokeObjectURL(url);
      els.exportStatus.textContent = 'Downloaded GitaHourlyWidget.js (all 700 verses) — open in iOS Scriptable or AirDrop to a friend!';
    });
  }

  if (els.copyIframeBtn) {
    els.copyIframeBtn.addEventListener('click', async () => {
      const base = getBaseShareUrl();
      const snippet = `<iframe src="${base}?mode=widget&translit=${state.translitMode}&meaning=${state.showMeaning}" width="360" height="250" style="border:0;border-radius:20px;overflow:hidden;" loading="lazy" title="Bhagavad Gita Hourly Widget"></iframe>`;
      try {
        await navigator.clipboard.writeText(snippet);
        els.exportStatus.textContent = 'Copied <iframe> embed snippet to clipboard.';
      } catch (_) {
        els.exportStatus.textContent = snippet;
      }
    });
  }

  if (els.searchInput) {
    els.searchInput.addEventListener('input', () => {
      state.showAllMatches = false;
      renderLibrary();
    });
  }
  if (els.chapterSelect) {
    els.chapterSelect.addEventListener('change', () => {
      state.showAllMatches = false;
      renderLibrary();
    });
  }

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

  // Auto-open Share Quote Card modal when deep-linked with ?verse=X.Y&share=1 (e.g. from iOS Scriptable)
  if (params.get('share') === '1') {
    setTimeout(openShareModal, 120);
  }
})();
