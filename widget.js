/**
 * <gita-verse-widget> — Embeddable Web Component
 * Usage:
 *   <script src="verses.js"></script>
 *   <script src="widget.js"></script>
 *   <gita-verse-widget translit="iast" meaning="true" theme="auto"></gita-verse-widget>
 */
class GitaVerseWidget extends HTMLElement {
  static get observedAttributes() {
    return ['translit', 'meaning', 'theme'];
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._timer = null;
    this._lastBucket = null;
  }

  connectedCallback() {
    this.render();
    this._timer = setInterval(() => this._tick(), 1000);
    document.addEventListener('visibilitychange', this._onVis);
  }

  disconnectedCallback() {
    if (this._timer) clearInterval(this._timer);
    document.removeEventListener('visibilitychange', this._onVis);
  }

  attributeChangedCallback() {
    this.render();
  }

  _onVis = () => {
    if (!document.hidden) this._tick();
  };

  _tick() {
    if (!window.GitaData) return;
    const now = Date.now();
    const bucket = window.GitaData.getHourBucket(now);
    if (bucket !== this._lastBucket) {
      this.render();
      return;
    }
    const cd = this.shadowRoot.getElementById('cd');
    if (cd) {
      cd.textContent = `Next in ${window.GitaData.formatCountdown(window.GitaData.getMsUntilNextHour(now))}`;
    }
  }

  render() {
    if (!window.GitaData) return;
    const { VERSES, getHourBucket, getHourlyIndex, getMsUntilNextHour, formatCountdown } = window.GitaData;
    const now = Date.now();
    this._lastBucket = getHourBucket(now);
    const v = VERSES[getHourlyIndex(now)];
    const simple = this.getAttribute('translit') === 'simple';
    const showMeaning = this.getAttribute('meaning') !== 'false';
    const theme = this.getAttribute('theme') || 'auto';
    const isDark = theme === 'dark' || (theme === 'auto' && window.matchMedia('(prefers-color-scheme: dark)').matches);

    const bg = isDark ? '#1a1613' : '#fffdf8';
    const fg = isDark ? '#f4ebe0' : '#231a13';
    const sub = isDark ? '#c9b9a6' : '#5c4b3c';
    const muted = isDark ? '#8e7e6d' : '#8a7562';
    const accent = isDark ? '#e59348' : '#b85814';
    const border = isDark ? 'rgba(244,235,224,0.12)' : 'rgba(68,45,24,0.14)';

    this.shadowRoot.innerHTML = `
      <style>
        :host { display: block; font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif; }
        .card {
          background: ${bg}; color: ${fg}; border: 1px solid ${border};
          border-radius: 20px; padding: 16px 18px; box-sizing: border-box;
        }
        .head { display: flex; justify-content: space-between; align-items: center; gap: 8px; margin-bottom: 10px; }
        .ref { font-size: 11px; font-weight: 700; letter-spacing: 0.05em; color: ${accent}; text-transform: uppercase; }
        .cd { font-size: 11px; color: ${muted}; font-variant-numeric: tabular-nums; }
        .sa { font-size: 16px; line-height: 1.65; white-space: pre-line; margin: 0 0 8px; font-weight: 500; }
        .tr { font-family: Georgia, serif; font-style: italic; font-size: 15px; line-height: 1.5; white-space: pre-line; color: ${sub}; margin: 0; }
        .en { font-size: 13px; line-height: 1.5; color: ${muted}; margin: 10px 0 0; padding-top: 10px; border-top: 1px solid ${border}; }
      </style>
      <div class="card">
        <div class="head">
          <span class="ref">Gītā ${v.chapter}.${v.verse} · ${v.theme}</span>
          <span class="cd" id="cd">Next in ${formatCountdown(getMsUntilNextHour(now))}</span>
        </div>
        <p class="sa" lang="sa">${v.sanskrit}</p>
        <p class="tr">${simple ? v.simpleTransliteration : v.transliteration}</p>
        ${showMeaning ? `<p class="en">${v.translation}</p>` : ''}
      </div>
    `;
  }
}

if (!customElements.get('gita-verse-widget')) {
  customElements.define('gita-verse-widget', GitaVerseWidget);
}
