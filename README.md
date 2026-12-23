# Bhagavad Gītā · Hourly Verse App & iPhone Widget

Displays authentic Bhagavad Gītā verses (39 curated verses spanning all 18 chapters) in Sanskrit Devanagari with English transliteration (IAST & Simple Phonetic) and meaning—updating automatically every hour on the hour.

## 1. Use as a Native iPhone Home Screen / Lock Screen Widget (No Mac or Xcode Needed)
File: [`ios/GitaHourlyWidget.scriptable.js`](ios/GitaHourlyWidget.scriptable.js)

1. Install the free **Scriptable** app on your iPhone from the App Store.
2. Create a new script (`+`), paste the contents of `ios/GitaHourlyWidget.scriptable.js`, and name it **Gita Hourly**.
3. On your iPhone Home Screen (or Lock Screen), long-press → tap **+** → search **Scriptable** → add a **Small**, **Medium**, **Large**, or **Lock Screen** widget.
4. Long-press the widget → **Edit Widget** → choose **Gita Hourly**.
   - Optional **Parameter**: enter `simple` for simple phonetic transliteration, `iast` for academic diacritics, or `simple,nomeaning` to hide the English meaning.
5. It runs 100% offline and refreshes automatically at the top of every hour.

## 2. Native iOS Xcode / SwiftUI WidgetKit Source
File: [`ios/GitaHourlyWidget.swift`](ios/GitaHourlyWidget.swift)
- Uses a `TimelineProvider` that pre-generates 24 exact hourly timeline entries (`systemSmall`, `systemMedium`, `systemLarge`, `accessoryRectangular`).

## 3. iPhone Web App (PWA) & Embeddable Web Widget
- Open `index.html` in Safari on iPhone → Share → **Add to Home Screen** for an offline-capable app.
- Embed anywhere via `?mode=widget` in an `<iframe>`, or use `<gita-verse-widget>` from `widget.js`.
