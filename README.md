# Bhagavad Gītā · Hourly Verse App & iPhone Widget (All 700 Verses)

Displays **all 700 canonical Bhagavad Gītā verses across all 18 chapters** in Sanskrit Devanagari with English transliteration (Diacritic IAST & Simple ASCII) and English translation—updating automatically every hour on the hour.

## 1. Native iPhone Home Screen & Lock Screen Widget (No Mac or Xcode Needed)
File: [`ios/GitaHourlyWidget.scriptable.js`](ios/GitaHourlyWidget.scriptable.js)

1. Install the free **Scriptable** app on your iPhone from the App Store.
2. Create a new script (`+`), paste the contents of `ios/GitaHourlyWidget.scriptable.js`, and name it **Gita Hourly**.
3. On your iPhone Home Screen (or Lock Screen), long-press → tap **+** → search **Scriptable** → add a **Small**, **Medium**, **Large**, or **Lock Screen** widget.
4. Long-press the widget → **Edit Widget** → choose **Gita Hourly**.
   - Optional **Parameter**: enter `simple` for simple phonetic transliteration, `iast` for diacritics, or `simple,nomeaning` to hide the English translation.
5. Runs **100% offline** with all 700 verses embedded and refreshes automatically at the top of every hour (~29 days before cycling).

## 2. Native iOS Xcode / SwiftUI WidgetKit Source
Files: [`ios/GitaHourlyWidget.swift`](ios/GitaHourlyWidget.swift) + [`ios/gita_verses_700.json`](ios/gita_verses_700.json)
- Add both files to your Xcode Widget Extension target (ensure `gita_verses_700.json` is in **Copy Bundle Resources**).
- Pre-generates 24 exact hourly timeline entries across `systemSmall`, `systemMedium`, `systemLarge`, and `accessoryRectangular`.

## 3. iPhone Web App (PWA) & Embeddable Web Widget
- Open `index.html` in Safari on iPhone → Share → **Add to Home Screen** for an offline-capable app with all 700 verses.
- Embed anywhere via `?mode=widget` in an `<iframe>`, or use `<gita-verse-widget>` from `widget.js`.

## Attribution
- Sanskrit text, transliteration, and chapter metadata adapted from the public-domain [`gita/gita`](https://github.com/gita/gita) dataset (The Unlicense), with English translations by Swami Sivananda.
