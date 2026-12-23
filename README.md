<div align="center">

# ॐ Bhagavad Gītā · 700-Verse iPhone Widget & Web App

**All 700 canonical verses across all 18 chapters — Sanskrit Devanagari, English transliteration (IAST & Simple), and English translation — right on your iPhone Home Screen.**

[![Live Web App](https://img.shields.io/badge/Live_App-GitHub_Pages-b45309?style=for-the-badge)](https://jaydeepradejd.github.io/gita-hourly-widget/)
[![Verses](https://img.shields.io/badge/Verses-700_Canonical-5c4d3f?style=for-the-badge)](#features)
[![iOS](https://img.shields.io/badge/iPhone-Scriptable_1.8%2B_%26_WidgetKit-1c1917?style=for-the-badge)](#1-tap-iphone-widget-setup)
[![Offline](https://img.shields.io/badge/Works-100%25_Offline-2f6f4e?style=for-the-badge)](#features)

<br />

**[Open Live Web App](https://jaydeepradejd.github.io/gita-hourly-widget/)** &nbsp;·&nbsp; **[Preview Verse 2.47](https://jaydeepradejd.github.io/gita-hourly-widget/?verse=2.47)** &nbsp;·&nbsp; **[1-Tap iPhone Installer](ios/InstallGitaWidget.js)**

</div>

---

## Shareable Quote Cards

Generate high-resolution **1080×1350 (4:5)** or **1080×1080 (1:1)** PNG cards in **Parchment** or **Deep Ink** themes, complete with Sanskrit Devanagari, italic IAST transliteration, and English meaning — ready for WhatsApp, iMessage, Instagram Stories, or saving to Photos.

<p align="center">
  <img src="assets/quote-cards-showcase.png" alt="Bhagavad Gita Shareable Quote Cards in Parchment and Deep Ink themes" width="100%" />
</p>

## Interactive iPhone Home Screen & Lock Screen Widgets

Tap **`‹`** **`›`** or **`« Ch`** **`Ch »`** directly on your iPhone Home Screen to move through verses **in-place without opening any app**. Supports **Small**, **Medium**, **Large**, and **Lock Screen** sizes with automatic Light & Dark Mode themes.

<p align="center">
  <img src="assets/iphone-widgets-showcase.png" alt="Interactive iPhone Home Screen and Lock Screen Bhagavad Gita widgets in Light and Dark mode" width="100%" />
</p>

## Calm iPhone Web App & Offline PWA

A distraction-free reading experience with a single clean action bar, collapsible **Display** drawer (transliteration style, auto-advance pace, English meaning toggle), instant jump (`2.47` or `350`), chapter scroll reading, saved favorites, and full offline support.

<p align="center">
  <img src="assets/webapp-preview.png" alt="Bhagavad Gita iPhone Web App in Light and Dark themes" width="100%" />
</p>

---

## Features

- **All 700 Canonical Verses (18 Chapters):** Complete Sanskrit Devanagari, IAST diacritics or plain Simple English transliteration, and Swami Sivananda's English translation — bundled **100% offline**.
- **Persistent Reading Bookmark + Auto-Advance:** Remembers your exact place (`1 → 700`) across refreshes and advances automatically every **15 minutes** (configurable to `30m`, `1h`, `daily`, or `manual` bookmark mode).
- **In-Place Home Screen Controls:** Theme-matched parchment & espresso pills (`« Ch`, `‹`, `›`, `Ch »`) update your iPhone widget directly on the Home Screen on iOS 17+ / Scriptable 1.8+.
- **Jump to Any Verse:** Tap the verse card on the widget (or `94 / 700` in the web app) to jump directly to any chapter & verse (e.g., `2.47`) or sequential index (`350`) and sync it to your bookmark.
- **Share Anywhere:** Share formatted text, direct verse deep links (`?verse=2.47`), or high-res Quote Card PNGs via the native iPhone Share Sheet.

---

## 1-Tap iPhone Widget Setup

No giant copy-paste required — works for you and any friend you share it with:

1. Install the free **[Scriptable](https://apps.apple.com/app/scriptable/id1405459188)** app (v1.8+, iOS 17+) from the iPhone App Store.
2. Open **[jaydeepradejd.github.io/gita-hourly-widget](https://jaydeepradejd.github.io/gita-hourly-widget/)** and tap **Copy 1-Tap iPhone Installer** *(or copy [`ios/InstallGitaWidget.js`](ios/InstallGitaWidget.js))*.
3. Open **Scriptable** → tap **`+`** → **Paste** → tap **`▶ Run`**. It automatically downloads and installs **Gita Hourly** with all 700 verses offline.
4. Long-press your iPhone Home Screen → tap **`+`** → search **Scriptable** → add **Small**, **Medium**, or **Large**.
5. Long-press the widget → **Edit Widget** → set **Script** to **`Gita Hourly`** and **When Interacting** to **`Run Script`**.

> **Tip:** Run the installer script again anytime to pull the latest widget updates automatically — your reading bookmark is preserved.

### Optional Widget Parameters

Long-press the widget → **Edit Widget** → **Parameter** to customize behavior (combine multiple with commas, e.g. `30m, simple`):

| Parameter | Behavior |
| :--- | :--- |
| `15m` *(default)* | Auto-advance 1 verse every 15 minutes from your bookmark |
| `30m` / `1h` / `daily` | Auto-advance every 30 minutes, 1 hour, or once per day |
| `manual` | Pure reading bookmark — only advances when you tap `‹` / `›` |
| `iast` *(default)* / `simple` | Academic IAST diacritics or plain English transliteration |
| `nomeaning` | Hide the English translation for a more compact card |
| `2.47` or `#350` | Pin a specific chapter.verse or sequential verse number |

---

## Native Xcode / SwiftUI WidgetKit

Building a standalone native iOS app? Complete SwiftUI WidgetKit source and JSON dataset are included:

- [`ios/GitaHourlyWidget.swift`](ios/GitaHourlyWidget.swift) — SwiftUI WidgetKit views (Small, Medium, Large, Lock Screen) with persistent 15-min bookmark and iOS 17 `AppIntent` controls
- [`ios/gita_verses_700.json`](ios/gita_verses_700.json) — Complete 700-verse JSON bundle

---

## Project Structure

```text
gita-hourly-widget/
├── index.html                          # Calm iPhone PWA & Widget Studio
├── styles.css                          # Warm Parchment & Deep Ink design system
├── app.js                              # Reader, smart jump, Quote Card canvas & Share Sheet
├── verses.js                           # Complete 700-verse offline dataset
├── sw.js                               # Network-first offline PWA service worker
├── widget.js                           # Embeddable website widget script
├── ios/
│   ├── InstallGitaWidget.js            # 21-line 1-tap Scriptable installer & updater
│   ├── GitaHourlyWidget.scriptable.js  # Self-contained 700-verse iOS Scriptable widget
│   ├── GitaHourlyWidget.swift          # Native SwiftUI WidgetKit implementation
│   └── gita_verses_700.json            # Native SwiftUI JSON verse bundle
└── assets/                             # README card, widget & web app showcase images
```

---

## Sources & References

- **Sanskrit Text, IAST Transliteration & Chapter Metadata:** Adapted from the open-source [`gita/gita`](https://github.com/gita/gita) dataset (Public Domain — [The Unlicense](https://github.com/gita/gita/blob/main/LICENSE)), originally compiled from IIT Kanpur’s [Gita Supersite](https://www.gitasupersite.iitk.ac.in/).
- **English Translation:** **Swami Sivananda** (*The Bhagavad Gita*, The Divine Life Society), sourced from the `gita/gita` dataset (`translation.json`).
- **Editorial Normalization:** Standardized to the canonical **700-verse** Bhagavad Gītā recension across all 18 chapters (standard 34-verse Chapter 13 numbering, with two upstream transliteration typos corrected in verses `10.33` and `11.19`).
