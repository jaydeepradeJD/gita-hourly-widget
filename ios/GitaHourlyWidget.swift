import AppIntents
import SwiftUI
import WidgetKit

// MARK: - Model

struct GitaVerse: Identifiable, Hashable, Codable {
    let chapter: Int
    let verse: Int
    let theme: String
    let sanskrit: String
    let iast: String
    let simple: String
    let meaning: String

    var id: String { "\(chapter).\(verse)" }
    var reference: String { "Gītā \(chapter).\(verse)" }
}

enum GitaLibrary {
    /// Loads all 700 canonical Bhagavad Gita verses from bundled `gita_verses_700.json`.
    /// Ensure `gita_verses_700.json` is included in your Widget Extension target's Copy Bundle Resources.
    static let verses: [GitaVerse] = {
        if let url = Bundle.main.url(forResource: "gita_verses_700", withExtension: "json"),
           let data = try? Data(contentsOf: url),
           let decoded = try? JSONDecoder().decode([GitaVerse].self, from: data),
           !decoded.isEmpty {
            return decoded
        }
        return fallbackVerses
    }()

    private static let fallbackVerses: [GitaVerse] = [
        GitaVerse(
            chapter: 2, verse: 47, theme: "Sankhya Yoga",
            sanskrit: "कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि ॥",
            iast: "karmaṇy-evādhikāras te mā phaleṣhu kadāchana\nmā karma-phala-hetur bhūr mā te saṅgo ’stvakarmaṇi",
            simple: "karmany-evadhikaras te ma phaleshu kadachana\nma karma-phala-hetur bhur ma te sango 'stvakarmani",
            meaning: "Your right is only to work, but not to its results; do not let the results of action be your motive, nor let your attachment be to inaction."
        )
    ]

    static let intervalSeconds: Double = 900.0 // 15 minutes

    static func bucket(for date: Date) -> Int {
        Int(floor(date.timeIntervalSince1970 / intervalSeconds))
    }

    static func index(for anchorIndex: Int, anchorBucket: Int, at date: Date) -> Int {
        let elapsed = max(0, bucket(for: date) - anchorBucket)
        let raw = anchorIndex + elapsed
        return ((raw % verses.count) + verses.count) % verses.count
    }
}

// MARK: - Persistent Reading Bookmark Store (Hybrid 15m Auto-Advance)

enum GitaBrowseStore {
    private static let anchorIndexKey = "gita_bookmark_anchor_index"
    private static let anchorBucketKey = "gita_bookmark_anchor_bucket"
    private static let initializedKey = "gita_bookmark_initialized"

    static func load(now: Date = Date()) -> (anchorIndex: Int, anchorBucket: Int) {
        let curBucket = GitaLibrary.bucket(for: now)
        if UserDefaults.standard.bool(forKey: initializedKey) {
            return (
                UserDefaults.standard.integer(forKey: anchorIndexKey),
                UserDefaults.standard.integer(forKey: anchorBucketKey)
            )
        }
        let startIdx = ((curBucket % GitaLibrary.verses.count) + GitaLibrary.verses.count) % GitaLibrary.verses.count
        save(anchorIndex: startIdx, anchorBucket: curBucket)
        return (startIdx, curBucket)
    }

    static func save(anchorIndex: Int, anchorBucket: Int) {
        let idx = ((anchorIndex % GitaLibrary.verses.count) + GitaLibrary.verses.count) % GitaLibrary.verses.count
        UserDefaults.standard.set(idx, forKey: anchorIndexKey)
        UserDefaults.standard.set(anchorBucket, forKey: anchorBucketKey)
        UserDefaults.standard.set(true, forKey: initializedKey)
    }

    static func step(by delta: Int, now: Date = Date()) {
        let st = load(now: now)
        let currentIdx = GitaLibrary.index(for: st.anchorIndex, anchorBucket: st.anchorBucket, at: now)
        save(anchorIndex: currentIdx + delta, anchorBucket: GitaLibrary.bucket(for: now))
    }

    static func resetToHourly(now: Date = Date()) {
        let curBucket = GitaLibrary.bucket(for: now)
        save(anchorIndex: curBucket, anchorBucket: curBucket)
    }
}

// MARK: - iOS 17+ Interactive Widget AppIntents (In-Place Prev / Next / Bookmark)

@available(iOS 17.0, *)
struct GitaStepVerseIntent: AppIntent {
    static var title: LocalizedStringResource = "Step Bhagavad Gītā Verse"

    @Parameter(title: "Delta")
    var delta: Int

    init() { self.delta = 0 }
    init(delta: Int) { self.delta = delta }

    func perform() async throws -> some IntentResult {
        if delta == 0 {
            GitaBrowseStore.resetToHourly()
        } else {
            GitaBrowseStore.step(by: delta)
        }
        WidgetCenter.shared.reloadTimelines(ofKind: "GitaHourlyWidget")
        return .result()
    }
}

// MARK: - WidgetKit Timeline Provider (15-Minute Auto-Advance from Bookmark)

struct GitaEntry: TimelineEntry {
    let date: Date
    let verse: GitaVerse
    let verseNumberInBook: Int
    let isLiveHour: Bool
    let nextRefresh: Date
}

struct GitaTimelineProvider: TimelineProvider {
    func placeholder(in context: Context) -> GitaEntry {
        let now = Date()
        return GitaEntry(date: now, verse: GitaLibrary.verses[0], verseNumberInBook: 1, isLiveHour: true, nextRefresh: now.addingTimeInterval(GitaLibrary.intervalSeconds))
    }

    func getSnapshot(in context: Context, completion: @escaping (GitaEntry) -> Void) {
        let now = Date()
        let st = GitaBrowseStore.load(now: now)
        let idx = GitaLibrary.index(for: st.anchorIndex, anchorBucket: st.anchorBucket, at: now)
        completion(GitaEntry(date: now, verse: GitaLibrary.verses[idx], verseNumberInBook: idx + 1, isLiveHour: true, nextRefresh: nextBucketDate(after: now)))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<GitaEntry>) -> Void) {
        let now = Date()
        let startOfBucket = startOfCurrentBucket(for: now)
        let st = GitaBrowseStore.load(now: now)
        var entries: [GitaEntry] = []

        // Pre-populate 24 x 15-minute entries (6 hours ahead) continuing smoothly from the user's bookmark
        for step in 0..<24 {
            let entryDate = startOfBucket.addingTimeInterval(TimeInterval(step) * GitaLibrary.intervalSeconds)
            let nextDate = entryDate.addingTimeInterval(GitaLibrary.intervalSeconds)
            let displayDate = step == 0 ? now : entryDate
            let idx = GitaLibrary.index(for: st.anchorIndex, anchorBucket: st.anchorBucket, at: entryDate)
            entries.append(
                GitaEntry(
                    date: displayDate,
                    verse: GitaLibrary.verses[idx],
                    verseNumberInBook: idx + 1,
                    isLiveHour: true,
                    nextRefresh: nextDate
                )
            )
        }

        let timeline = Timeline(entries: entries, policy: .atEnd)
        completion(timeline)
    }

    private func startOfCurrentBucket(for date: Date) -> Date {
        let secs = floor(date.timeIntervalSince1970 / GitaLibrary.intervalSeconds) * GitaLibrary.intervalSeconds
        return Date(timeIntervalSince1970: secs)
    }

    private func nextBucketDate(after date: Date) -> Date {
        startOfCurrentBucket(for: date).addingTimeInterval(GitaLibrary.intervalSeconds)
    }
}

// MARK: - SwiftUI Widget View

struct GitaWidgetView: View {
    @Environment(\.widgetFamily) private var family
    @Environment(\.colorScheme) private var colorScheme
    let entry: GitaEntry

    private var accent: Color {
        colorScheme == .dark
            ? Color(red: 0.90, green: 0.58, blue: 0.28)
            : Color(red: 0.72, green: 0.35, blue: 0.08)
    }

    private var backgroundGradient: LinearGradient {
        colorScheme == .dark
            ? LinearGradient(colors: [Color(red: 0.11, green: 0.09, blue: 0.08), Color(red: 0.07, green: 0.06, blue: 0.05)], startPoint: .topLeading, endPoint: .bottomTrailing)
            : LinearGradient(colors: [Color(red: 0.99, green: 0.97, blue: 0.93), Color(red: 0.95, green: 0.91, blue: 0.83)], startPoint: .topLeading, endPoint: .bottomTrailing)
    }

    var body: some View {
        switch family {
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 1.5) {
                Text("\(entry.verse.reference.uppercased()) · \(entry.verseNumberInBook)/700")
                    .font(.system(size: 9.5, weight: .bold))
                    .foregroundStyle(.secondary)
                    .lineLimit(1)
                Text(entry.verse.sanskrit.replacingOccurrences(of: "\n", with: " "))
                    .font(.system(size: 10, weight: .medium))
                    .lineLimit(2)
                    .minimumScaleFactor(0.72)
                Text(entry.verse.iast.replacingOccurrences(of: "\n", with: " "))
                    .font(.system(size: 9.5, design: .serif))
                    .italic()
                    .foregroundStyle(.secondary)
                    .lineLimit(2)
                    .minimumScaleFactor(0.72)
            }
            .containerBackground(.clear, for: .widget)

        case .systemSmall:
            VStack(alignment: .leading, spacing: 5) {
                HStack {
                    Text(entry.verse.reference.uppercased())
                        .font(.system(size: 10, weight: .bold))
                        .foregroundStyle(accent)
                    Spacer()
                    Text(entry.nextRefresh, style: .time)
                        .font(.system(size: 9, design: .monospaced))
                        .foregroundStyle(.secondary)
                }
                Text(entry.verse.sanskrit)
                    .font(.system(size: 11, weight: .medium))
                    .lineLimit(3)
                    .minimumScaleFactor(0.75)
                Text(entry.verse.iast)
                    .font(.system(size: 10.5, design: .serif))
                    .italic()
                    .foregroundStyle(.secondary)
                    .lineLimit(4)
                    .minimumScaleFactor(0.75)
                Spacer(minLength: 0)
            }
            .padding(12)
            .containerBackground(backgroundGradient, for: .widget)

        default:
            VStack(alignment: .leading, spacing: family == .systemLarge ? 10 : 5) {
                HStack(spacing: 6) {
                    Text(entry.verse.reference.uppercased())
                        .font(.system(size: 11, weight: .bold))
                        .foregroundStyle(accent)
                    Text("· \(entry.verse.theme)")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundStyle(.secondary)
                        .lineLimit(1)
                    Spacer()
                    Text(entry.isLiveHour ? "Next \(entry.nextRefresh, style: .time)" : "Browsing")
                        .font(.system(size: 10, design: .monospaced))
                        .foregroundStyle(.secondary)
                }

                Text(entry.verse.sanskrit)
                    .font(.system(size: family == .systemLarge ? 15.5 : 12.5, weight: .medium))
                    .lineLimit(family == .systemLarge ? 4 : 2)
                    .minimumScaleFactor(0.72)

                Text(entry.verse.iast)
                    .font(.system(size: family == .systemLarge ? 13.5 : 11, design: .serif))
                    .italic()
                    .foregroundStyle(.secondary)
                    .lineLimit(family == .systemLarge ? 5 : 2)
                    .minimumScaleFactor(0.72)

                if family == .systemLarge {
                    Rectangle()
                        .fill(accent.opacity(0.6))
                        .frame(width: 40, height: 1.5)
                        .padding(.vertical, 2)
                }

                Text(entry.verse.meaning)
                    .font(.system(size: family == .systemLarge ? 13 : 10.5))
                    .foregroundStyle(family == .systemLarge ? .primary : .secondary)
                    .lineLimit(family == .systemLarge ? 5 : 2)
                    .minimumScaleFactor(0.78)

                Spacer(minLength: 0)

                if #available(iOS 17.0, *) {
                    HStack(spacing: 8) {
                        Button(intent: GitaStepVerseIntent(delta: -1)) {
                            Label("Prev", systemImage: "chevron.left")
                                .font(.system(size: 10, weight: .semibold))
                        }
                        .buttonStyle(.bordered)

                        if !entry.isLiveHour {
                            Button(intent: GitaStepVerseIntent(delta: 0)) {
                                Label("Hourly", systemImage: "arrow.counterclockwise")
                                    .font(.system(size: 10, weight: .semibold))
                            }
                            .buttonStyle(.bordered)
                        }

                        Spacer()

                        Text("\(entry.verseNumberInBook)/700")
                            .font(.system(size: 10, design: .monospaced))
                            .foregroundStyle(.secondary)

                        Button(intent: GitaStepVerseIntent(delta: 1)) {
                            Label("Next", systemImage: "chevron.right")
                                .font(.system(size: 10, weight: .semibold))
                        }
                        .buttonStyle(.bordered)
                    }
                    .tint(accent)
                }
            }
            .padding(14)
            .containerBackground(backgroundGradient, for: .widget)
        }
    }
}

// MARK: - Widget Configuration

@main
struct GitaHourlyWidget: Widget {
    let kind: String = "GitaHourlyWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: GitaTimelineProvider()) { entry in
            GitaWidgetView(entry: entry)
        }
        .configurationDisplayName("Bhagavad Gītā Hourly")
        .description("Shows all 700 Bhagavad Gītā verses and English transliteration, updating automatically every hour with interactive browsing.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryRectangular])
    }
}
