# Bhagavad Gītā · 700-Verse iPhone Widget & Web App

Displays **all 700 canonical Bhagavad Gītā verses across all 18 chapters** in Sanskrit Devanagari with English transliteration (IAST & Simple) and English translation. Features **Persistent Bookmark + 15-Minute Hybrid Auto-Advance**, theme-matched in-place Home Screen widget buttons, jump-to-any-verse, and shareable PNG Quote Cards.

- **Live iPhone Web App & Widget Studio:** https://jaydeepradejd.github.io/gita-hourly-widget/

## 1-Tap iPhone Widget Install (For Friends — No Giant Copy-Paste!)
1. Install the free **Scriptable** app (v1.8+, iOS 17+) from the iPhone App Store.
2. Open https://jaydeepradejd.github.io/gita-hourly-widget/ → tap **Copy 1-Tap Installer** (or copy [`ios/InstallGitaWidget.js`](ios/InstallGitaWidget.js)).
3. Open **Scriptable** → tap **+** → Paste → tap **▶ Run**. It automatically downloads and installs **Gita Hourly** (all 700 verses, 100% offline).
4. Long-press your iPhone Home Screen → tap **+** → search **Scriptable** → choose **Small**, **Medium**, or **Large**.
5. Long-press the widget → **Edit Widget** → select **Gita Hourly** and set **When Interacting → Run Script**.

*(Run the installer script again anytime to pull the latest widget update!)*

## Features
- **Persistent Reading Bookmark + Auto-Advance:** Remembers your exact place (`1 → 700`) forever and auto-advances every **15 minutes** (configurable to `30m`, `1h`, `daily`, or `manual` pure bookmark via the reader or Edit Widget → Parameter).
- **Theme-Matched In-Place Buttons:** Tap **`« Ch`**, **`‹`**, **`›`**, **`Ch »`** right on your Home Screen widget without opening Scriptable.
- **Jump to Any Verse:** Tap the verse text to jump directly to any chapter/verse (e.g. `2.47` or `350`) and bookmark it to the widget.
- **Share Any Verse:** Share formatted text, direct verse deep links (`?verse=2.47`), or high-resolution **Parchment / Deep Ink PNG Quote Cards** (4:5 or 1:1) via iPhone Share Sheet.

## Native Xcode / SwiftUI WidgetKit
- [`ios/GitaHourlyWidget.swift`](ios/GitaHourlyWidget.swift) + [`ios/gita_verses_700.json`](ios/gita_verses_700.json)

## Attribution
- Sanskrit text, transliteration, and chapter metadata adapted from the public-domain [`gita/gita`](https://github.com/gita/gita) dataset (The Unlicense), with English translations by Swami Sivananda.
