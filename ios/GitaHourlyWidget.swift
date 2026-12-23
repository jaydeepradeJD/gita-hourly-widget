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
    /// Make sure `gita_verses_700.json` is included in your Widget Extension target's Copy Bundle Resources.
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

    static func verse(for date: Date) -> GitaVerse {
        let hourBucket = Int(floor(date.timeIntervalSince1970 / 3600.0))
        let index = ((hourBucket % verses.count) + verses.count) % verses.count
        return verses[index]
    }
}

// MARK: - WidgetKit Timeline Provider (Exact Hourly Updates)

struct GitaEntry: TimelineEntry {
    let date: Date
    let verse: GitaVerse
    let nextRefresh: Date
}

struct GitaTimelineProvider: TimelineProvider {
    func placeholder(in context: Context) -> GitaEntry {
        let now = Date()
        return GitaEntry(date: now, verse: GitaLibrary.verses[0], nextRefresh: now.addingTimeInterval(3600))
    }

    func getSnapshot(in context: Context, completion: @escaping (GitaEntry) -> Void) {
        let now = Date()
        let nextHour = nextTopOfHour(after: now)
        completion(GitaEntry(date: now, verse: GitaLibrary.verse(for: now), nextRefresh: nextHour))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<GitaEntry>) -> Void) {
        let now = Date()
        let startOfCurrentHour = topOfHour(for: now)
        var entries: [GitaEntry] = []

        // Pre-populate 24 exact hourly entries so iOS transitions cleanly on the hour
        for offset in 0..<24 {
            let entryDate = startOfCurrentHour.addingTimeInterval(TimeInterval(offset * 3600))
            let nextDate = entryDate.addingTimeInterval(3600)
            let displayDate = offset == 0 ? now : entryDate
            entries.append(
                GitaEntry(
                    date: displayDate,
                    verse: GitaLibrary.verse(for: entryDate),
                    nextRefresh: nextDate
                )
            )
        }

        let timeline = Timeline(entries: entries, policy: .atEnd)
        completion(timeline)
    }

    private func topOfHour(for date: Date) -> Date {
        let secs = floor(date.timeIntervalSince1970 / 3600.0) * 3600.0
        return Date(timeIntervalSince1970: secs)
    }

    private func nextTopOfHour(after date: Date) -> Date {
        topOfHour(for: date).addingTimeInterval(3600)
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
                Text(entry.verse.reference.uppercased())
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
            VStack(alignment: .leading, spacing: family == .systemLarge ? 12 : 6) {
                HStack(spacing: 6) {
                    Text(entry.verse.reference.uppercased())
                        .font(.system(size: 11, weight: .bold))
                        .foregroundStyle(accent)
                    Text("· \(entry.verse.theme)")
                        .font(.system(size: 11, weight: .medium))
                        .foregroundStyle(.secondary)
                    Spacer()
                    Text("Next \(entry.nextRefresh, style: .time)")
                        .font(.system(size: 10, design: .monospaced))
                        .foregroundStyle(.secondary)
                }

                Text(entry.verse.sanskrit)
                    .font(.system(size: family == .systemLarge ? 16 : 13, weight: .medium))
                    .lineLimit(family == .systemLarge ? 4 : 2)
                    .minimumScaleFactor(0.75)

                Text(entry.verse.iast)
                    .font(.system(size: family == .systemLarge ? 14 : 11.5, design: .serif))
                    .italic()
                    .foregroundStyle(.secondary)
                    .lineLimit(family == .systemLarge ? 5 : 3)
                    .minimumScaleFactor(0.75)

                if family == .systemLarge {
                    Rectangle()
                        .fill(accent.opacity(0.6))
                        .frame(width: 40, height: 1.5)
                        .padding(.vertical, 2)
                }

                Text(entry.verse.meaning)
                    .font(.system(size: family == .systemLarge ? 13.5 : 11))
                    .foregroundStyle(family == .systemLarge ? .primary : .secondary)
                    .lineLimit(family == .systemLarge ? 5 : 2)
                    .minimumScaleFactor(0.8)

                Spacer(minLength: 0)
            }
            .padding(16)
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
        .description("Shows all 700 Bhagavad Gītā verses and English transliteration, updating automatically every hour.")
        .supportedFamilies([.systemSmall, .systemMedium, .systemLarge, .accessoryRectangular])
    }
}
